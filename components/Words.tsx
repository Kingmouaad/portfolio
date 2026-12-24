// One span per word, so the opening animation can fly each word to its new place.
export default function Words({ text }: { text: string }) {
  return text.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<span data-word className="inline-block">{w}</span></span>);
}
