import type { Project } from "@/lib/content";

/** A real screenshot when `image` is set, otherwise a studio concept render. */
const art: Record<Project["id"], string> = {
  tile: "/art/tile.webp", trail: "/art/trail.webp", guardx: "/art/guardx.webp", uble: "/art/uble.webp", eventro: "/art/eventro.webp",
};

export default function Cover({ project }: { project: Project }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
      <img src={project.image || art[project.id]} alt={project.image ? `Screenshot of ${project.name}` : `Concept render for ${project.name}`} className="cover-img absolute inset-0 h-full w-full object-cover" />
      {!project.image && <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/55 px-2 py-0.5 text-xs text-white/85 sm:bottom-3 sm:left-3 sm:text-xs">Concept render</span>}
    </div>
  );
}
