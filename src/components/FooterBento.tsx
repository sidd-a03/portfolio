import { Suspense } from 'react';
import { BentoCard, BentoGrid } from './ui/bento-grid'
import ShinyText from './shiny-text/Loading';
import NotificationCenter from './kokonutui/liquid-glass-card';
import LocationCard from './LocationCard';
import GuestbookCard from './GuestbookCard';


const features = [
  {
    className: "group col-span-3 lg:col-span-1 p-6 md:p-8 dark bg-[#121212] overflow-hidden rounded-2xl border border-white/10 [box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] relative",
    background: (
      <>
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-rose-500/20 blur-[80px] transition-all duration-700 group-hover:bg-rose-400/30" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <div className="flex relative z-10 h-full w-full items-center justify-center">
          <LocationCard />
        </div>
      </>
    ),
  },

  {
    className: "group col-span-3 lg:col-span-1 p-4 md:p-8 dark bg-[#121212] overflow-hidden rounded-2xl border border-white/10 [box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] relative",
    background: (
      <>
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-blue-500/20 blur-[80px] transition-all duration-700 group-hover:bg-blue-400/30" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-purple-500/10 blur-[80px] transition-all duration-700 group-hover:bg-purple-400/20" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <div className="flex relative z-10 h-full w-full items-center justify-center">
          <GuestbookCard title="Open Guestbook" />
        </div>
      </>
    ),
  },

  {
    className: "group col-span-3 lg:col-span-1 p-4 md:p-8 dark bg-[#121212] overflow-hidden rounded-2xl border border-white/10 [box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] relative",
    background: (
      <>
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-[80px] transition-all duration-700 group-hover:bg-emerald-400/30" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-pink-500/10 blur-[80px] transition-all duration-700 group-hover:bg-pink-400/20" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <div className="flex relative z-10 h-full w-full items-center justify-center">
          <NotificationCenter />
        </div>
      </>
    ),
  }
];

const FooterBento = () => {
  return (
    <div className="mt-8 flex flex-col items-center">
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
             <BentoGrid className='mb-6'> 
            {features.map((feature, idx) => (
                <BentoCard key={idx} {...feature} />
            ))}
        </BentoGrid> 
          </Suspense>
    </div>
  )
}

export default FooterBento