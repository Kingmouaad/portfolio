import Image from "next/image";

// The full tile, background included, so it sits on paper and on any project colour. The title is always next to it.
export default function Logo({ slug, className }: { slug: string; className: string }) {
  return <Image src={`/logos/${slug}.svg`} alt="" width={512} height={512} className={`logo ${className}`} />;
}
