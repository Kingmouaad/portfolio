import HalftoneReveal from "./HalftoneReveal";
import { me } from "@/content";

// A halftone print of the photo; the real one shows under the cursor. The <img> below the canvas is the fallback without WebGL2.
export default function Portrait() {
  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] grayscale">
      <img className="absolute inset-0 size-full object-cover" src={me.photo} alt={`Portrait of ${me.fullName}`} />
      {/* from reactbits.dev/animations/halftone-reveal */}
      <HalftoneReveal className="absolute! inset-0" src={me.photo} cellSize={3.5} brightness={0.14} contrast={1.2} revealRadius={130} />
    </figure>
  );
}
