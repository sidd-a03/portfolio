import { linkItems } from "@/constants"
import Carousel from "../carousel/Carousel"
import Link from "next/link"
import { AuroraText } from "../ui/aurora-text"
import { InteractiveGridPattern } from "../ui/interactive-grid-pattern"
import { cn } from "@/lib/utils"

const AboutSection = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-background md:flex-row">
            <InteractiveGridPattern
                className={cn(
                    "[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]"
                )}
                width={20}
                height={20}
                squares={[100, 100]}
                squaresClassName="hover:fill-zinc-500/10"
            />
            
            <div className="z-10 max-sm:mt-10 flex w-full flex-col items-start justify-center p-10 md:w-1/2 md:p-20">
                <span className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">More About Me</span>
                <h1 className="mb-8 font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl">
                    I&apos;m Achinta, an
                    <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent"> <AuroraText>Engineer</AuroraText> </span>
                </h1>
                <p className="max-w-2xl font-outfit text-lg leading-relaxed text-muted-foreground md:text-xl">
                    I&apos;m Achinta Siddhanta, a 3rd-year Electrical Engineering student. While my academic background is in circuits and systems, my true passion lies in building scalable software.
                    I started with the basics of the MERN stack, but my curiosity didn&apos;t stop there. I&apos;ve since expanded into Next.js, TypeScript, and DevOps (Docker/Kubernetes). I don&apos;t just write code; I build products—like ShowTime (a movie booking app) and my own custom-designed portfolio.
                    When I&apos;m not debugging a race condition or configuring my Zsh setup, I&apos;m organizing hackathons like IOTRICITY or grinding DSA problems. I believe in shipping often—my GitHub graph is my proof of work.
                </p>
                <div className="mt-8 flex gap-4 text-muted-foreground">
                    <div className="flex gap-6">
                        {linkItems.filter(item => item.title !== "Bluesky" && item.title !== "Guest Book").map(item => (
                        <Link key={item.title} href={item.url} target="_blank" rel="noopener noreferrer" className="text-zinc-400 transition-colors hover:text-white">
                            <item.icon className="h-5 w-5" />
                        </Link>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex h-[500px] w-full items-center justify-center md:h-screen md:w-1/2">
                <Carousel
                    baseWidth={350}
                    autoplay={true}
                    autoplayDelay={3000}
                    pauseOnHover={true}
                    loop={true}
                    round={false}
                />
            </div>
    </div>
  )
}

export default AboutSection