import type { SimpleIcon } from "simple-icons";

interface TechBadgeProps {
  icon: SimpleIcon;
}

export default function TechBadge({ icon }: TechBadgeProps) {
  return (
    <div className="group flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 cursor-default">               
        <svg
            viewBox="0 0 24 24"
            className="w-3 h-3 md:w-4 md:h-4 transition-transform duration-300 group-hover:scale-110"
            fill={`#${icon.hex}`}
            dangerouslySetInnerHTML={{ __html: icon.svg }}
        />

        <span className="text-xs md:text-sm text-zinc-300">
            {icon.title}
        </span>
    </div>
  );
}
