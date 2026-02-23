import { Activity, useState } from "react";
import { Project } from "@/types";
import { FaGithub } from "react-icons/fa6";
import { Link2 } from "lucide-react";
import { Safari } from "./ui/safari";
import Link from "next/link";
import TechBadge from "./TechStackCard";

const ProjectsCard = ({ project }: { project: Project }) => {
    const [hoveredProject, setHoveredProject] = useState<number | null>(null);
    return (
        <div 
        key={project.id}
        className="group relative flex flex-col rounded-3xl bg-[#121212] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-500 overflow-hidden"
        onMouseEnter={() => setHoveredProject(project.id)}
        onMouseLeave={() => setHoveredProject(null)}
        >

            <div className="p-4 pb-0">
                <div className="relative w-full rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/10 transform group-hover:scale-[1.02] transition-all duration-500">
                {project.videoUrl ? (
                    <Safari url={project.liveUrl} videoSrc={project.videoUrl} />
                ) : (
                    <Safari url={project.liveUrl} imageSrc={project.imageUrl} />
                )}
                </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white">
                        {project.title}
                    </h3>
                    <div className="flex gap-3">
                        <Activity mode={project.githubUrl ? "visible" : "hidden"}>
                            <Link href={project.githubUrl || "#"} className="text-gray-500 hover:text-white transition-colors">
                            <FaGithub className="w-5 h-5" />
                        </Link>
                        </Activity>
                        <Link href={project.liveUrl} className="text-gray-500 hover:text-white transition-colors">
                            <Link2 className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
                
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                    {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {project.tags.map(tag => (
                        <TechBadge key={tag.title} icon={tag} />
                    ))}
                </div>
            </div>
        </div>
    )
}
export default ProjectsCard