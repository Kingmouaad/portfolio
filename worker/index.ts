// The only code that runs on a server: it takes the contact form and emails it to me.
// Everything else on the site is a file, so Cloudflare sends it without calling this (see run_worker_first in wrangler.jsonc).
type Env = {
  EMAIL: { send(m: { to: string; from: { email: string; name: string }; replyTo: string; subject: string; text: string }): Promise<unknown> };
  LIMIT: { limit(o: { key: string }): Promise<{ success: boolean }> };
  INBOX: string; // a secret, because this repository is public: npx wrangler secret put INBOX
};

const say = (status: number, text: string) => new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== "/api/contact") return say(404, "Not found");
    if (request.method !== "POST") return say(405, "Send the form with POST");
    // Browsers always say which site a form comes from. Other sites may not post here.
    if (request.headers.get("origin") !== url.origin) return say(403, "Wrong origin");
    if (!(Number(request.headers.get("content-length")) <= 40_000)) return say(413, "Too long");

    const { success } = await env.LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "unknown" });
    if (!success) return say(429, "Too many messages. Try again in a minute.");

    const form = await request.formData().catch(() => null);
    if (!form) return say(400, "This is not a form");
    const read = (name: string) => String(form.get(name) ?? "").trim();
    const line = (name: string) => read(name).replace(/\s+/g, " "); // no line breaks, so nobody can add email headers

    // People never see this field. A robot fills it in, and is told that all went well.
    if (read("website")) return say(200, "Sent");

    const [name, email, need, message] = [line("name"), read("email"), line("need"), read("message")];
    if (!name || name.length > 100) return say(400, "name");
    if (email.length > 200 || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email)) return say(400, "email");
    if (message.length < 10 || message.length > 5000) return say(400, "message");
    if (need.length > 100) return say(400, "need");

    try {
      await env.EMAIL.send({
        to: env.INBOX,
        from: { email: "form@benmaltimouaad.com", name: "Portfolio form" },
        replyTo: email, // so "Reply" in Gmail answers the visitor
        subject: `${need || "Message"}: ${name}`,
        text: `${message}\n\n--\nName: ${name}\nEmail: ${email}\nNeeds: ${need || "not said"}\nCountry: ${request.headers.get("cf-ipcountry") ?? "unknown"}\nPage: ${line("page").slice(0, 200)}`,
      });
    } catch (e) {
      console.error("contact form", e);
      return say(502, "Not sent");
    }
    return say(200, "Sent");
  },
};
