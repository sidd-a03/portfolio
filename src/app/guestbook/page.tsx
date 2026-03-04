import SpotlightCards from '@/components/kokonutui/spotlight-cards'
import MessageCard from '@/components/MessageCard'
import { AuroraText } from '@/components/ui/aurora-text'
import { InteractiveGridPattern } from '@/components/ui/interactive-grid-pattern'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { cn } from '@/lib/utils'
import { headers } from 'next/headers'

const GuestBook = async () => {

  const session = await auth.api.getSession({
    headers: await headers()
  })

  const currentUser = session?.user || null;

  const posts = await prisma.post.findMany({
    take: 12,
    orderBy: {
      createdAt: "desc"
    },
    include: {
      user: {
        select: {
          name: true,
          image: true,
          role: true,
        }
      }
    }
  });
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

        <div className='px-8 md:px-14'>
          <div className="z-10 flex w-full justify-center px-0.5 md:px-6 pb-24 relative">
            <div className="w-full max-w-md">
              <MessageCard />
            </div>
          </div>
          <SpotlightCards posts={posts} currentUser={currentUser} />
        </div>
    </div>
  )
}

export default GuestBook