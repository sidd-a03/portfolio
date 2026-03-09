import { programmingLanguages } from "@/constants";
import { getLeetCodeStats } from "@/lib/leetcode";
import { Flame, Target } from "lucide-react";
import { siLeetcode } from "simple-icons";

const Icon = ({ className }: { className?: string }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill={`#${siLeetcode.hex}`}
    dangerouslySetInnerHTML={{ __html: siLeetcode.svg }}
  ></svg>
);

const radius = 46;
const circumference = 2 * Math.PI * radius;

export const LeetCodeSolved = async () => {
  const {
    totalSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    totalEasy,
    totalMedium,
    totalHard,
  } = await getLeetCodeStats();

  const totalQuestions = totalEasy + totalMedium + totalHard;

  const easyLength = (easySolved / totalQuestions) * circumference;
  const mediumLength = (mediumSolved / totalQuestions) * circumference;
  const hardLength = (hardSolved / totalQuestions) * circumference;

  const easyOffset = 0;
  const mediumOffset = -easyLength;
  const hardOffset = -(easyLength + mediumLength);

  return (
    <>
      <div className="absolute top-0 right-0 origin-top-right rounded-bl-xl border-l border-b border-white/10 bg-white/5 transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_0%,#000_100%)] group-hover:scale-105">
        <Icon className="hidden md:block w-32 h-32 opacity-10" />
      </div>
      <div className="flex flex-col w-full h-full justify-between opacity-60 transition-all duration-300 ease-out hover:opacity-100 p-8">
        <div className="flex items-center gap-3">
          <Icon className="h-8 w-8 md:h-10 md:w-10" />
          <span className="text-xl md:text-2xl font-bold">@sidd_a03</span>
        </div>
        <div className="mt-6 relative w-full flex-grow flex flex-col justify-center items-center overflow-hidden">
          <div className="w-full max-w-3xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-48 px-4 md:px-0 z-10">
            {/* Pie Chart */}
            <div className="relative flex items-center justify-center w-32 h-32">
              {/* Rotate -90deg so the circle starts at 12 o'clock
               */}
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                viewBox="0 0 100 100"
              >
                {/* Background Track */}
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#282c34"
                  strokeWidth="6"
                />

                {/* Easy (Green) */}
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#00b8a3"
                  strokeWidth="6"
                  strokeDasharray={`${easyLength} ${circumference}`}
                  strokeDashoffset={easyOffset}
                  className="transition-all duration-1000 ease-out"
                />

                {/* Medium (Yellow) */}
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#ffc01e"
                  strokeWidth="6"
                  strokeDasharray={`${mediumLength} ${circumference}`}
                  strokeDashoffset={mediumOffset}
                  className="transition-all duration-1000 ease-out"
                />

                {/* Hard (Red) */}
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#ff375f"
                  strokeWidth="6"
                  strokeDasharray={`${hardLength} ${circumference}`}
                  strokeDashoffset={hardOffset}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              {/* Center Text Area */}
              <div className="flex flex-col items-center justify-center z-10">
                <span className="text-3xl font-bold text-white">
                  {totalSolved}
                </span>
                <span className="text-xs text-gray-400">Solved</span>
              </div>
            </div>

            {/* Difficulty Breakdown Bars */}
            <div className="w-full md:w-2/3 max-w-md space-y-5">
              {/* Easy */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-sm font-medium text-gray-300">
                    Easy
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-white">
                      {easySolved}
                    </span>
                    <span className="text-xs text-gray-500">/ {totalEasy}</span>
                  </div>
                </div>
                <div className="w-full bg-[#282c34] rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-[#00b8a3] h-2.5 rounded-full"
                    style={{ width: `${(easySolved / totalEasy) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Medium */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-sm font-medium text-gray-300">
                    Medium
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-white">
                      {mediumSolved}
                    </span>
                    <span className="text-xs text-gray-500">
                      / {totalMedium}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-[#282c34] rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-[#ffc01e] h-2.5 rounded-full"
                    style={{ width: `${(mediumSolved / totalMedium) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Hard */}
              <div>
                <div className="flex justify-between items-end mb-1">
                  <span className="text-sm font-medium text-gray-300">
                    Hard
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-bold text-white">
                      {hardSolved}
                    </span>
                    <span className="text-xs text-gray-500">/ {totalHard}</span>
                  </div>
                </div>
                <div className="w-full bg-[#282c34] rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-[#ff375f] h-2.5 rounded-full"
                    style={{ width: `${(hardSolved / totalHard) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const LeetCodeLanguage = async () => {
  const { languageName, totalSolved: problemsSolved } = await getLeetCodeStats();

  if (!languageName) return null;

  const langIcon = programmingLanguages[languageName];

  if (!langIcon) return null;

  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 transition-all duration-300 hover:bg-white/5 group overflow-hidden">
      
      <span className="text-sm font-medium text-neutral-400 mb-2 z-10">
        Top Language
      </span>

      <div className="flex items-baseline gap-2 z-10">
        <span
          className="text-3xl font-bold tracking-tight"
          style={{ color: `#${langIcon.hex}` }}
        >
          {languageName}
        </span>
      </div>

      <p className="mt-1 text-xs text-neutral-500 z-10">
        {problemsSolved} problems solved
      </p>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-16 w-16 opacity-20 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-12 group-hover:opacity-40"
          style={{ 
            fill: `#${langIcon.hex}`,
            filter: `drop-shadow(0 0 15px #${langIcon.hex}80)` 
          }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>{langIcon.title}</title>
          <path d={langIcon.path} />
        </svg>
      </div>
      
    </div>
  );
};

export const LeetCodeActiveDays = async () => {
  const { totalActiveDays, streak } = await getLeetCodeStats();

  if (!totalActiveDays) return null;

  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 transition-all duration-300 hover:bg-white/5 group overflow-hidden">
      
      {/* Top Label */}
      <span className="text-sm font-medium text-neutral-400 mb-2 z-10">
        Consistency
      </span>

      {/* Main Stat */}
      <div className="flex items-baseline gap-2 z-10">
        <span className="text-3xl font-bold tracking-tight text-[#ff8a00]">
          {streak}
        </span>
        <span className="text-sm font-medium text-[#ff8a00]/80">
          Day Streak
        </span>
      </div>

      {/* Subtext */}
      <p className="mt-1 text-xs text-neutral-500 z-10">
        {totalActiveDays} total active days
      </p>

      {/* Background Flame Icon */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
        <Flame
          strokeWidth={1.5}
          className="h-16 w-16 text-[#ff8a00] opacity-20 transition-all duration-300 group-hover:scale-110 group-hover:opacity-40 drop-shadow-[0_0_15px_rgba(255,138,0,0.5)]"
        />
      </div>
      
    </div>
  );
};

export const LeetCodeAccRate = async () => {
    const { accRateFixed, acceptedSubmissions, totalSubmissions } = await getLeetCodeStats();

  return (
    <div className="absolute inset-0 flex flex-col justify-center px-8 transition-all duration-300 hover:bg-white/5 group overflow-hidden">
      
      {/* Top Label */}
      <span className="text-sm font-medium text-neutral-400 mb-2 z-10">
        Acceptance Rate
      </span>

      {/* Main Stat */}
      <div className="flex items-baseline gap-1 z-10">
        <span className="text-3xl font-bold tracking-tight text-[#00b8a3]">
          {accRateFixed}%
        </span>
      </div>

      {/* Subtext (Matches the "7 total active days" from the other card) */}
      <p className="mt-1 text-xs text-neutral-500 z-10">
        {acceptedSubmissions} / {totalSubmissions} submissions
      </p>

      {/* Background Target Icon */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
        <Target
          strokeWidth={1.5}
          className="h-16 w-16 text-[#00b8a3] opacity-20 transition-all duration-300 group-hover:scale-110 group-hover:opacity-40 drop-shadow-[0_0_15px_rgba(0,184,163,0.5)]"
        />
      </div>
      
    </div>
  );
}