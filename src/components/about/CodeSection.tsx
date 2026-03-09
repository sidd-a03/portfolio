import { BentoCard, BentoGrid } from '../ui/bento-grid'

import { AuroraText } from '../ui/aurora-text';
import { GithubContribution, GithubLanguage, GithubRepos, GithubCommits } from '../GithubContribution';
import { Suspense } from 'react';
import ShinyText from '../shiny-text/Loading';
import { LeetCodeAccRate, LeetCodeActiveDays, LeetCodeLanguage, LeetCodeSolved } from '../leetcode/LeetCode';

const GitHubStats = [
  {
    className: "col-span-3 row-span-2 lg:col-span-3 lg:row-span-3",
    background: (
      <GithubContribution />
    ),
  },

  {
    className: "hidden lg:flex col-span-1 lg:col-span-1 lg:row-span-1",
    background: (
      <GithubRepos />
    ),
  },

  {
    className: "hidden lg:flex col-span-1 lg:col-span-1 lg:row-span-1",
    background: (
      <GithubLanguage />
    ),
  },

  {
    className: "hidden lg:flex col-span-1 lg:col-span-1 lg:row-span-1",
    background: (
      <GithubCommits />
    ),
  },
];

const LeetCodeStats = [
  {
    className: "col-span-3 row-span-2 lg:col-span-3 lg:row-span-3",
    background: (
      <LeetCodeSolved />
    ),
  },
  {
    className: "hidden lg:flex col-span-1 lg:col-span-1 lg:row-span-1",
    background: (
      <LeetCodeLanguage />
    ),
  },
  {
    className: "hidden lg:flex col-span-1 lg:col-span-1 lg:row-span-1",
    background: (
      <LeetCodeActiveDays />
    ),
  },
  {
    className: "hidden lg:flex col-span-1 lg:col-span-1 lg:row-span-1",
    background: (
      <LeetCodeAccRate />
    ),
  },
];

const CodeSection = () => {
  return (
    <div className="mt-20 flex flex-col items-center">
        <span className="mb-4 text-center text-sm font-medium tracking-[0.2em] text-muted-foreground">git log --stat</span>
        <h1 className="mb-8 text-center font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Code, Push & <AuroraText>Repeat</AuroraText> 
        </h1>
        <Suspense
            fallback={
                <ShinyText
                text="✨Loading..."
                speed={2}
                delay={0}
                color="#b5b5b5"
                shineColor="#ffffff"
                spread={120}
                direction="left"
                yoyo={false}
                pauseOnHover={false}
                disabled={false}
                className='text-2xl'
                />
            }
          >
             <BentoGrid className="lg:grid-rows-3 auto-rows-[9rem] lg:grid-cols-4"> 
            {GitHubStats.map((feature, idx) => (
                <BentoCard key={idx} {...feature} />
            ))}
            </BentoGrid> 

            <span className="mt-12 mb-12 text-center text-sm font-medium tracking-[0.2em] text-muted-foreground">leetcode --stat</span>

            <BentoGrid className="lg:grid-rows-3 auto-rows-[9rem] lg:grid-cols-4"> 
            {LeetCodeStats.map((feature, idx) => (
                <BentoCard key={idx} {...feature} />
            ))}
            </BentoGrid>

          </Suspense>
    </div>
  )
}

export default CodeSection