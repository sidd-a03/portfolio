import { ActivityCalendar } from 'react-activity-calendar'
import axios from 'axios'
import { cache } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { programmingLanguages } from '@/constants';
import { GitCommit } from 'lucide-react';

export const getContributionGraph = cache(async () => {
  try {
    const response = await axios.get('https://github-contributions-api.jogruber.de/v4/sidd-a03?y=last');
    return response.data;
  } catch (error) {
    console.log(error);
    return {
      contributions: [],
      total: {}
    };
  }  
})

export const getTotalRepo = cache(async () => {
  try {
    const response = await axios.get( "https://api.github.com/user/repos?visibility=all&affiliation=owner&per_page=100", {
      headers: {
        "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
        "Accept": "application/vnd.github+json",
        'X-GitHub-Api-Version': '2022-11-28'
      }
    })
    const totalCount = response.data.length;
    return totalCount;
  } catch (error) {
    console.log(error);
    return 0;
  }
})

export const getLanguage = cache(async () => {
  try {
    const response = await axios.get( "https://api.github.com/user/repos?visibility=all&affiliation=owner&per_page=100", {
      headers: {
        "Authorization": `Bearer ${process.env.GITHUB_TOKEN}`,
        "Accept": "application/vnd.github+json",
        'X-GitHub-Api-Version': '2022-11-28'
      }
    })
    const repos = response.data;
    const languages = new Map<string, number>();

    repos.forEach((repo: any) => {
      if (repo.language) {
        languages.set(repo.language, (languages.get(repo.language) || 0) + 1)
      }
    });
    
    return languages;

  } catch (error) {
    console.log(error);
    return new Map<string, number>();
  }
}) 

export const getCommits = cache(async () => {
  try {
    const response = await axios.get('https://github-contributions-api.jogruber.de/v4/sidd-a03');
    return response.data;
  } catch (error) {
    console.log(error);
    return {
      contributions: [],
      total: {}
    };
  }
})

export const GithubContribution = async () => {

  const { contributions: contri } = await getContributionGraph();

  return (
    <>
      <div className="absolute top-0 right-0 origin-top-right rounded-bl-xl border-l border-b border-white/10 bg-white/5 transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_0%,#000_100%)] group-hover:scale-105">
        <FaGithub className="hidden md:block text-9xl text-white/5" />
      </div>
      <div className="flex flex-col w-full h-full justify-between opacity-60 transition-all duration-300 ease-out hover:opacity-100 p-8">
        <div className="flex items-center gap-3">
          <FaGithub className="h-8 w-8 md:h-10 md:w-10" />
          <span className="text-xl md:text-2xl font-bold">@sidd-a03</span>
        </div>
        <div className="mt-6 relative w-full flex-grow flex flex-col justify-end overflow-hidden">
          <div className="overflow-x-auto overflow-y-hidden pb-2 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent flex justify-start md:justify-center">
            <ActivityCalendar
              data={contri}
              colorScheme="dark"
              theme={{
                dark: [
                  '#161B22',
                  '#3730A3',
                  '#5A65CC',
                  '#8A9AFF',
                  '#DCE0FF',
                ],
                light: [
                  '#161B22',
                  '#3730A3',
                  '#5A65CC',
                  '#8A9AFF',
                  '#DCE0FF', 
                ],
              }}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export const GithubRepos = async () => {
  const totalRepo = await getTotalRepo();
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 transition-all duration-300 hover:bg-white/5 group">
        <div className="flex items-center gap-2 text-neutral-400 mb-1">
          <span className="text-sm font-medium">Repositories</span>
          <div className="absolute right-6 top-6 h-2 w-2 rounded-full bg-pink-500/40 group-hover:scale-150 transition-transform" />
          <div className="absolute right-12 top-10 h-1.5 w-1.5 rounded-full bg-pink-500/30" />
          <div className="absolute right-8 top-14 h-3 w-3 rounded-full bg-pink-500/20" />
        </div>
        <span className="text-4xl font-bold text-pink-500">{totalRepo}</span>
    </div>
  )
}

export const GithubLanguage = async () => {
  const languages = await getLanguage();

  const sorted = [...languages.entries()].sort((a, b) => b[1] - a[1])

  if (sorted.length === 0) return null;

  const topLanguage = sorted[0][0];

  const langIcon = programmingLanguages[topLanguage];

  if (!langIcon) return null;

  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 transition-all duration-300 hover:bg-white/5 group">
      <div className="flex items-center gap-2 text-neutral-400 mb-1">
        <span className="text-sm font-medium">Top Language</span>
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="absolute right-6 top-1/2 -translate-y-1/2 w-16 h-16 rotate-12 group-hover:rotate-0 transition-all opacity-20"
          style={{ fill: `#${langIcon.hex}` }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>{langIcon.title}</title>
          <path d={langIcon.path} />
        </svg>
      </div>
      <span className={`text-4xl font-bold`} style={{ color: `#${langIcon.hex}` }}> {topLanguage} </span>
    </div>
  )
}

export const GithubCommits = async () => {

  const res = await getCommits();
  const total = res.total;

  const totalCommits = Object.values(total as Record<string, number>).reduce((sum, value) => sum + value, 0);

  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 transition-all duration-300 hover:bg-white/5 group">
      <div className="flex items-center gap-2 text-neutral-400 mb-1">
        <span className="text-sm font-medium">Total Commits</span>
        <GitCommit className="absolute right-6 top-1/2 -translate-y-1/2 w-16 h-16 rotate-12 group-hover:rotate-0 transition-all opacity-20 text-teal-400" />
      </div>
      <span className="text-4xl font-bold text-teal-400">{totalCommits}</span>
    </div>
  )
}