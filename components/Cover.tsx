import Image from "next/image";
import type { Project } from "@/content";

// Book spines: [width, height %, lean in degrees]. Stands in until a project has a screenshot.
const spines = [[7, 70, 0], [5, 58, 0], [8, 80, 0], [5, 64, 0], [6, 74, 0], [4, 54, 0], [7, 68, 7]];

// Every project gets the same frame: its screenshot on a quiet panel.
export default function Cover({ project, sizes, preload, alt = "" }: { project: Project; sizes: string; preload?: boolean; alt?: string }) {
  return (
    <div className="absolute inset-0" style={{ background: project.tint }}>
      {project.cover ? (
        <div data-shot className="absolute inset-x-[8%] top-[11%] aspect-[16/10] overflow-hidden rounded-lg shadow-[0_18px_50px_-18px_rgb(0_0_0/0.35)] md:rounded-xl">
          <Image src={project.cover} alt={alt} fill preload={preload} sizes={sizes} className="object-cover object-top" />
        </div>
      ) : (
        <>
          <p className="absolute top-5 left-6 text-soft">Screenshots coming soon</p>
          <div className="absolute inset-x-[14%] bottom-[14%] flex h-[62%] items-end justify-center gap-[0.8%] border-b-2 border-[#6d655a]">
            {spines.map(([w, h, r]) => (
              <div
                key={h}
                className="origin-bottom-left rounded-t-[3px] bg-[#6d655a]"
                style={{ width: `${w}%`, height: `${h}%`, transform: r ? `translateX(16%) rotate(${r}deg)` : undefined }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
