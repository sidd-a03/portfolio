import { cn } from "@/lib/utils"
import Image from "next/image"


interface AvatarCirclesProps {
  className?: string
  numPeople?: number
  avatarUrls: string[];
}

export const AvatarCircles = ({
  numPeople,
  className,
  avatarUrls,
}: AvatarCirclesProps) => {
  return (
    <div className={cn("z-10 flex -space-x-4 rtl:space-x-reverse", className)}>
      {avatarUrls.map((url, index) => (
        <div
          key={index}
        >
          <Image
            key={index}
            className="h-9 w-9 rounded-full border-2 border-[#121212] dark:border-gray-800"
            src={url}
            width={38}
            height={38}
            alt={`Avatar ${index + 1}`}
          />
        </div>
      ))}
      {(numPeople ?? 0) > 0 && (
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#121212] bg-black text-center text-xs font-medium text-white hover:bg-gray-600 dark:border-gray-800 dark:bg-zinc-800 dark:text-zinc-400"
        >
          +{numPeople}
        </div>
      )}
    </div>
  )
}
