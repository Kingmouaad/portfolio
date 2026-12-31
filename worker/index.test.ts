// npm test
import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.ts";
import www from "./www.ts";

const good = { name: "Sara", email: "sara@example.com", need: "Website", message: "I need a site for my bakery." };

async function post(fields: Record<string, string>, { origin = "https://x.test", allowed = true, broken = false } = {}) {
  const sent: { to: string; replyTo: string; subject: string; text: string }[] = [];
  const body = new URLSearchParams(fields).toString();
  const res = await worker.fetch(
    new Request("https://x.test/api/contact", { method: "POST", body, headers: { origin, "content-length": String(body.length), "content-type": "application/x-www-form-urlencoded" } }),
    { INBOX: "me@x.test", LIMIT: { limit: async () => ({ success: allowed }) }, EMAIL: { send: async (m) => { if (broken) throw new Error("down"); sent.push(m); } } },
  );
  return { status: res.status, text: await res.text(), sent };
}

test("a good message is sent, and Reply goes to the visitor", async () => {
  const r = await post(good);
  assert.equal(r.status, 200);
  assert.equal(r.sent.length, 1);
  assert.deepEqual([r.sent[0].to, r.sent[0].replyTo, r.sent[0].subject], ["me@x.test", "sara@example.com", "Website: Sara"]);
  assert.match(r.sent[0].text, /bakery/);
});
test("bad fields are named and nothing is sent", async () => {
  for (const [field, value] of [["name", " "], ["email", "sara"], ["email", "a@b.co, c@d.co"], ["email", "a@b.co\nBcc: c@d.co"], ["message", "hi"], ["message", "x".repeat(5001)]]) {
    const r = await post({ ...good, [field]: value });
    assert.deepEqual([r.status, r.text, r.sent.length], [400, field, 0], `${field}: ${value.slice(0, 20)}`);
  }
});
test("a line break in the name cannot reach the subject", async () => {
  assert.equal((await post({ ...good, name: "Sara\r\nBcc: x@y.z" })).sent[0].subject, "Website: Sara Bcc: x@y.z");
});
test("robots, other sites and floods send nothing", async () => {
  assert.deepEqual([(await post({ ...good, website: "spam" })).status, (await post({ ...good, website: "spam" })).sent.length], [200, 0]);
  assert.equal((await post(good, { origin: "https://evil.test" })).status, 403);
  assert.equal((await post(good, { allowed: false })).status, 429);
  assert.equal((await post({ ...good, message: "x".repeat(50_000) })).status, 413);
});
test("if the email fails, the visitor is told", async () => assert.equal((await post(good, { broken: true })).status, 502));
test("www keeps the page and the query, and cannot be sent to another site", () => {
  const to = (u: string) => www.fetch(new Request(u)).headers.get("location");
  assert.equal(to("https://www.benmaltimouaad.com/work/plate?a=1"), "https://benmaltimouaad.com/work/plate?a=1");
  assert.equal(new URL(to("https://www.benmaltimouaad.com//evil.test/x")!).host, "benmaltimouaad.com");
});
