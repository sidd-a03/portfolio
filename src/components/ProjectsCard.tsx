import { Activity, useState } from "react";
import { Project } from "@/types";
import { FaGithub } from "react-icons/fa6";
import { Link2 } from "lucide-react";
import { Safari, SAFARI_WIDTH, SAFARI_HEIGHT } from "./ui/safari";
import Link from "next/link";
import TechBadge from "./TechStackCard";
import { Android } from "./ui/android";

const WebCard = ({ videoUrl = undefined, imageUrl = undefined, liveUrl}: { videoUrl: string | undefined, imageUrl: string | undefined, liveUrl: string }) => {
  return (
      videoUrl ? (
        <Safari url={liveUrl} videoSrc={videoUrl} />
      ) : (
        <Safari url={liveUrl} imageSrc={imageUrl} />
      )
  )
}

// Same box as the Safari frame so web and mobile cards line up in the grid
const MobileCard = ({ videoUrl = undefined, imageUrl = undefined }: { videoUrl: string | undefined, imageUrl: string | undefined }) => {
  return (
    <div className="relative w-full" style={{ aspectRatio: `${SAFARI_WIDTH}/${SAFARI_HEIGHT}` }}>
      <div className="absolute inset-0 flex justify-center py-3">
        {videoUrl ? (
          <Android videoSrc={videoUrl} className="h-full w-auto" />
        ) : (
          <Android src={imageUrl} className="h-full w-auto" />
        )}
      </div>
    </div>
  )
}

const ProjectsCard = ({ project }: { project: Project }) => {
  const [_, setHoveredProject] = useState<number | null>(null);
  const [showMore, setShowMore] = useState(false);
  const [showMoreTags, setShowMoreTags] = useState(false);
  const isLocalhost = project.liveUrl?.includes("localhost");
  const TAG_LIMIT = 4;
  const visibleTags = showMoreTags
    ? project.tags
    : project.tags.slice(0, TAG_LIMIT);
  const hasMoreTags = project.tags.length > TAG_LIMIT;

  return (
    <div
      key={project.id}
      className="group relative flex flex-col rounded-3xl bg-[#121212] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-500 overflow-hidden"
      onMouseEnter={() => setHoveredProject(project.id)}
      onMouseLeave={() => setHoveredProject(null)}
    >
      <div className="p-4 pb-0">
        <div className="relative w-full rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/10 transform group-hover:scale-[1.02] transition-all duration-500">
          {project.isMobile ? 
            <MobileCard videoUrl={project.videoUrl} imageUrl={project.imageUrl}  />
            : <WebCard videoUrl={project.videoUrl} imageUrl={project.imageUrl} liveUrl={project.liveUrl} />
          }
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <Activity mode={project.inProgress ? "visible" : "hidden"}>
          <div className="mb-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Work in Progress
            </div>
          </div>
        </Activity>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-bold text-white">{project.title}</h3>
          <div className="flex gap-3">
            <Activity mode={project.githubUrl ? "visible" : "hidden"}>
              <Link
                href={project.githubUrl || "#"}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <FaGithub className="w-5 h-5" />
              </Link>
            </Activity>

            <Activity mode={isLocalhost ? "hidden" : "visible"}>
              <Link
                href={project.liveUrl || "#"}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Link2 className="w-5 h-5" />
              </Link>
            </Activity>
          </div>
        </div>

        <p
          className={`text-gray-400 mb-1 flex-grow leading-relaxed sm:line-clamp-none ${showMore ? "" : "line-clamp-3 sm:mb-6"}`}
        >
          {project.description}
        </p>
        <button
          className="sm:hidden text-xs text-white/40 hover:text-white/70 transition-colors mb-6 text-left"
          onClick={() => setShowMore((v) => !v)}
        >
          {showMore ? "Show less ↑" : "Show more ↓"}
        </button>

        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {/* On mobile: show limited tags; on sm+: show all */}
          <div className="flex flex-wrap gap-2 sm:hidden">
            {visibleTags.map((tag) => (
              <TechBadge key={tag.title} icon={tag} />
            ))}
          </div>
          <div className="hidden sm:flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechBadge key={tag.title} icon={tag} />
            ))}
          </div>
          {hasMoreTags && (
            <button
              className="sm:hidden w-full text-xs text-white/40 hover:text-white/70 transition-colors mt-1 text-left"
              onClick={() => setShowMoreTags((v) => !v)}
            >
              {showMoreTags
                ? "Show less ↑"
                : `+${project.tags.length - TAG_LIMIT} more ↓`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
export default ProjectsCard;
