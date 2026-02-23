import { BellIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { BentoCard, BentoGrid } from "./ui/bento-grid"
import { Marquee } from "./ui/marquee"
import { AnimatedSpan, TypingAnimation, TerminalComponent } from "./ui/terminal"
import { AnimatedNotificationList } from "./Notification"
import { Globe } from "./ui/globe"
import { files, row1, row2, row3 } from "@/constants"
import TechStackCard from "./TechStackCard"
import GradientText from "./gradient-text/GradientText"
import { CopyButton } from "./ui/copy-button"


const features = [
  {
    className: "col-span-3 lg:col-span-1 pt-4",
    background: (
      <div className="flex flex-col items-center justify-center py-5 sm:py-8">
        <div className="mb-6 flex justify-center text-xl font-bold text-foreground sm:text-2xl md:text-3xl">
          <GradientText
            colors={["#f9a8d4", "#d8b4fe", "#818cf8"]}
            animationSpeed={3}
            showBorder={false}
            className="font-instrument font-light text-4xl"
          >
            My Tech Stack
          </GradientText>
        </div>

        <div className="w-full max-w-4xl px-4">
          <Marquee className="mb-4 [--duration:40s]" pauseOnHover>
            {row1.map((icon) => (
              <div key={icon.title} className="mx-0.5">
                <TechStackCard icon={icon} />
              </div>
            ))}
          </Marquee>

          <Marquee reverse className="mb-4 [--duration:40s]" pauseOnHover>
            {row2.map((icon) => (
              <div key={icon.title} className="mx-0.5">
                <TechStackCard icon={icon} />
              </div>
            ))}
          </Marquee>

          <Marquee className="[--duration:40s]" pauseOnHover>
            {row3.map((icon) => (
              <div key={icon.title} className="mx-0.5">
                <TechStackCard icon={icon} />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    ),
  },
  {
    className: "col-span-3 lg:col-span-1 px-4 py-10",
    background: (
        <TerminalComponent className="">
            <TypingAnimation delay={0}>$ cd projects</TypingAnimation>
            <AnimatedSpan delay={800} className="text-blue-500">
                portfolio
            </AnimatedSpan>
            <TypingAnimation delay={1600}>$ cd portfolio</TypingAnimation>
            <TypingAnimation delay={2400}>$ pwd</TypingAnimation>
            <AnimatedSpan delay={3200} className="text-green-500">
                /home/sidd-a03/projects/portfolio
            </AnimatedSpan>
            <TypingAnimation delay={2400}>$ npm run dev</TypingAnimation>
            <AnimatedSpan delay={3200} className="text-pink-500">
                ▲ Next.js 16.1.1
            </AnimatedSpan>
            <AnimatedSpan delay={3200} className="text-blue-500">
                Local: http://localhost:3000
            </AnimatedSpan>
        </TerminalComponent>
    )
  },
  {
    Icon: BellIcon,
    name: "Notifications",
    description: "Get notified when something happens.",
    className: "col-span-3 lg:row-span-2 lg:col-span-1 pt-10",
    background: (
      <AnimatedNotificationList />
    ),
  },
  {
    className: "col-span-3 lg:col-span-1 lg:row-span-2",
    background: (
        <Globe />
    )
  },
  {
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="relative flex flex-col items-center justify-center h-full w-full gap-5 p-6 text-center overflow-hidden group rounded-3xl">
    
        <div className="absolute inset-0 pointer-events-none opacity-30 transition-opacity duration-500 group-hover:opacity-60"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 80%)'
          }}
        />

        <div className="z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mt-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[11px] font-medium text-zinc-300 uppercase tracking-wider">
            Available for work
          </span>
        </div>

        <div className="z-10 flex flex-col items-center justify-center gap-1 mt-1 mb-2">
          <h2 className="font-instrument text-3xl md:text-4xl text-white tracking-tight">
            Let&apos;s Work
          </h2>
          <h2 className="font-instrument font-light italic text-2xl md:text-3xl text-white/60">
            Together.
          </h2>
        </div>

        <div className="z-10">
          <CopyButton
            content="achintasiddhanta0304@gmail.com"
            initialText="Copy my email"
            copiedText="Copied!"
            variant="outline"
            className="rounded-full cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 text-sm md:text-base px-6 py-2.5 border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:text-white"
          />
        </div>
      </div>
    )
  },
  {
    href: "/projects",
    cta: "Projects",
    className: "col-span-3 lg:col-span-2",
    background: (
      <Marquee
        pauseOnHover
        className="absolute top-10 [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] [--duration:20s]"
      >
        {files.map((f, idx) => (
          <figure
            key={idx}
            className={cn(
              "relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4",
              "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
              "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
              "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none"
            )}
          >
            <div className="flex flex-row items-center gap-2">
              <div className="flex flex-col">
                <figcaption className="text-sm font-medium dark:text-white">
                  {f.name}
                </figcaption>
              </div>
            </div>
            <blockquote className="mt-2 text-xs">{f.body}</blockquote>
          </figure>
        ))}
      </Marquee>
    ),
  },
    
]

export function Bento() {
  return (
    <BentoGrid>
      {features.map((feature, idx) => (
        <BentoCard key={idx} {...feature} />
      ))}
    </BentoGrid>
  )
}
