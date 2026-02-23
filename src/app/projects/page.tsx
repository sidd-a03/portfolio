"use client"

import ProjectsCard from '@/components/ProjectsCard'
import { AuroraText } from '@/components/ui/aurora-text'
import { InteractiveGridPattern } from '@/components/ui/interactive-grid-pattern'
import { projects } from '@/constants'
import { cn } from '@/lib/utils'

const Projects = () => {
    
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
                    ls -la ./projects
                </span>
                <h1 className="mb-8 font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl text-center">
                    Deployed &
                    <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
                        {" "}
                        <AuroraText>In Progress</AuroraText>{" "}
                    </span>
                </h1>
            </div>
    
            <section id="projects" className="px-8 md:px-14">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {projects.map((project) => (
                <ProjectsCard
                    key={project.id}
                    project={project}
                />
                ))}
            </div>
            </section>
        </div>
    )
}
export default Projects
