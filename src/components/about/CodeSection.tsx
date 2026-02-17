
import { Suspense } from 'react'
import { FaGithub } from 'react-icons/fa6'
import { AuroraText } from '../ui/aurora-text'
import { BentoCard, BentoGrid } from '../ui/bento-grid'
import { FolderKanban } from 'lucide-react'
import GithubContribution from '../GithubContribution'

const features = [
  {
    className: "col-span-3 lg:col-span-2",
    background: (
      <>  
        <div className="flex flex-col w-full items-start justify-start opacity-60 transition-all duration-300 ease-out hover:opacity-100 gap-4 px-8 pt-10">
            <div className="flex items-center gap-3 mb-4">
                <FaGithub className="h-8 w-8 md:h-10 md:w-10" />
                <span className="text-xl md:text-2xl font-bold">@sidd-a03</span>
            </div>
            <Suspense fallback={<div className="h-full w-full bg-muted/20 animate-pulse rounded-md" />}>
                <GithubContribution />
            </Suspense>
        </div>
        <div className="absolute top-0 right-0 origin-top-right rounded-bl-xl border-l border-b border-white/10 bg-white/5 p-4 transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_0%,#000_100%)] group-hover:scale-105">        
        </div>
      </>
    ),
  },
  {
    Icon: FolderKanban,
    name: "Projects",
    description: "Explore my full portfolio of projects.",
    href: "/projects",
    cta: "View Projects",
    className: "col-span-3 lg:col-span-1",
    background: (
      <>
        <div className="absolute right-0 top-0 h-[300px] w-[600px] bg-gradient-to-tr from-purple-500/20 to-blue-500/20 opacity-30 blur-[80px]" />
      </>
    ),
  },
]

const CodeSection = () => {
  return (
    <div className="mt-20 flex flex-col items-center">
        <span className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">GitHub</span>
        <h1 className="mb-8 text-center font-instrument font-light text-xl font-bold leading-tight tracking-tight md:text-[60px]">
            Code & <AuroraText>Contributions</AuroraText> 
        </h1>
        <BentoGrid>
            {features.map((feature, idx) => (
                <BentoCard key={idx} {...feature} />
            ))}
        </BentoGrid>
    </div>
  )
}

export default CodeSection