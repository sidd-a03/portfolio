import CardFlip from '@/components/kokonutui/card-flip'
import { AuroraText } from '@/components/ui/aurora-text'
import { InteractiveGridPattern } from '@/components/ui/interactive-grid-pattern'
import { linkItems } from '@/constants'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const Links = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background">
      <InteractiveGridPattern
        className={cn(
          "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]"
        )}
        width={20}
        height={20}
        squares={[100, 100]}
        squaresClassName="hover:fill-zinc-500/10"
      />

      <div className="z-10 flex w-full flex-col items-center justify-center pt-32 pb-16 px-6">
        <span className="mb-4 text-sm font-medium tracking-[0.2em] text-muted-foreground">
          ls -la ~/links
        </span>
        <h1 className="mb-8 font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl text-center">
          export const
          <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            {" "}
            <AuroraText>Links</AuroraText>{" "}
          </span>
        </h1>
      </div>

      <div className="z-10 flex w-full max-w-6xl mx-auto flex-col md:flex-row items-center md:items-start justify-center gap-16 md:gap-38 px-6 pb-20">
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <CardFlip
            title="Achinta Siddhanta"
            subtitle="a nice developer <3"
            description="Full-Stack developer"
            features={[
              "Next.js",
              "TypeScript",
              "Express.js",
              "MongoDB",
              "PostgreSQL",
              "Git",
              "GitHub",
            ]}
          />
        </div>

        <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 content-start gap-4">
          {linkItems.map((link, idx) => (
            <Link
              key={idx}
              href={link.url}
              target={link.title === "Guest Book" ? "" : "_blank"}
              className="group flex w-full items-center gap-4 rounded-3xl border border-white/5 bg-zinc-900/60 p-4 transition-all duration-300 hover:bg-zinc-800/80 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black/50 border border-white/5 transition-transform duration-300 group-hover:scale-110">
                <link.icon className="h-6 w-6 text-zinc-400 group-hover:text-white transition-colors" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="font-outfit text-lg font-semibold text-zinc-300 group-hover:text-white transition-colors truncate">
                  {link.title}
                </span>
                <span className="text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors truncate">
                  @{link.url.split("/").pop()}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Links