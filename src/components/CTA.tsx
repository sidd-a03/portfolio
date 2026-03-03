import { myEmail } from "@/constants";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative w-full py-24 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
        <div className="w-[40rem] h-[10rem] bg-gradient-to-r from-blue-500 to-purple-500 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <h2 className="font-outfit font-bold text-4xl md:text-6xl tracking-tight text-white mb-6">
          Have an idea? <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Let&apos;s build it.
          </span>
        </h2>
        
        <p className="font-outfit font-medium text-gray-400 text-lg md:text-xl max-w-2xl mb-10">
          I am always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
        </p>

        <Link 
          href={`mailto:${myEmail}`} 
          className="group relative inline-flex items-center justify-center px-8 py-3 font-semibold text-white transition-all duration-300 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:scale-105 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
        >
          <span className="font-outfit font-light">Say Hello</span>
          <svg 
            className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}