import { AuroraText } from '@/components/ui/aurora-text'
import { InteractiveGridPattern } from '@/components/ui/interactive-grid-pattern'
import { cn } from '@/lib/utils'

export default function Loading() {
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
          POST /guestbook
        </span>
        <h1 className="mb-8 font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl text-center">
          git commit -m
          <span className="bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent">
            {" "}
            <AuroraText>&quot;visited&quot;</AuroraText>{" "}
          </span>
        </h1>
      </div>

      <div className="px-8 md:px-14">
        {/* MessageCard Skeleton */}
        <div className="z-10 flex w-full justify-center px-6 pb-24 relative">
          <div className="w-full max-w-md">
            <div className="flex flex-col items-center justify-center p-6 border border-zinc-200/60 dark:border-white/10 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900/50 dark:to-black/50 backdrop-blur-sm rounded-3xl shadow-xl min-h-[160px]">
              <div className="flex items-center justify-center w-full h-full min-h-[100px]">
                <div className="animate-pulse bg-zinc-200 dark:bg-zinc-800/50 h-8 w-32 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* SpotlightCards Skeleton */}
        <div className="relative w-full overflow-hidden rounded-2xl px-4 sm:px-8 md:px-16 pt-6 pb-10 bg-background/70">
          <div className="relative mb-8 flex flex-col gap-1.5 opacity-50">
            <div className="h-3 w-32 bg-indigo-600/30 dark:bg-indigo-400/30 animate-pulse rounded"></div>
          </div>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="relative flex flex-col gap-5 overflow-hidden rounded-2xl border p-6 border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-900/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none animate-pulse"
              >
                <div className="relative z-10 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-800"></div>
                    <div className="h-5 w-24 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
                  </div>
                  <div className="mt-2 space-y-2">
                    <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded"></div>
                    <div className="h-4 w-[60%] bg-zinc-200 dark:bg-zinc-800 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
