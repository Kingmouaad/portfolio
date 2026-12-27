import Image from "next/image";
import { me } from "@/content";

export default function Portrait() {
  return <Image className="aspect-[4/5] w-full rounded-[2rem] object-cover grayscale" src={me.photo} alt={`Portrait of ${me.fullName}`} width={640} height={800} />;
}
