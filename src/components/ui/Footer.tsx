"use client"

import Link from "next/link"
import Logo from "../Logo"
import { linkItems } from "@/constants"
import useActive from "@/stores/useActive"

const Footer = () => {
  
  const setActive = useActive((state) => state.setActiveTab);  
    
  return (
    <div className='font-outfit bg-transparent overflow-hidden w-full'>
    <footer className="bg-background w-screen text-neutral-200 pt-8 lg:pt-12 px-4 sm:px-8 md:px-16 lg:px-28 border-t border-white/10 backdrop-blur-sm relative left-[50%] right-[50%] -ml-[50vw] -mr-[50vw]">
        <div className="w-full flex flex-col lg:flex-row items-start justify-between gap-8 md:gap-12">
            
            <div className="max-w-md space-y-6">
                <Link href="/" className="block text-white">
                    <Logo height={32} width={32} />
                </Link>
                <p className="text-sm/6 text-neutral-400">
                    I am Achinta Siddhanta, a Full-Stack Developer transforming complex problems into elegant, production-ready web experiences. Always exploring new technologies to build faster and smarter.
                </p>
                <div className="flex gap-5 md:gap-6 order-1 md:order-2">

                    {linkItems.filter(item => item.title !== "Guest Book" && item.title !== "Bluesky").map(item => {
                        const Icon = item.icon;
                        return (
                            <Link key={item.title} href={item.url} className="text-neutral-500 hover:text-white transition-colors duration-200">
                                <Icon className="h-5 w-5" />
                            </Link>
                    )})}
                </div>
            </div>

            <div className="flex items-start justify-start sm:justify-end gap-16 md:gap-24 w-full sm:w-auto">
                <div>
                    <h2 className="font-semibold mb-5 text-gray-800">GENERAL</h2>
                    <ul className="text-sm space-y-2">
                        <li><Link onClick={() => setActive("Home")} href="/">Home</Link></li>
                        <li><Link onClick={() => setActive("About")} href="/about">About</Link></li>
                        <li><Link onClick={() => setActive("Projects")} href="/projects">Projects</Link></li>
                    </ul>
                </div>
                <div>
                    <h2 className="font-semibold mb-5 text-gray-800">GET IN TOUCH</h2>
                    <div className="text-sm md:text-md space-y-2">
                        <p>achintasiddhanta0304@gmail.com</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="w-full mt-12 pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 pb-8">
            <p className="text-neutral-500 text-sm">© {new Date().getFullYear()} Achinta Siddhanta</p>
            <p className='text-sm text-neutral-500'>All rights reserved.</p>
        </div>
    </footer>
    </div>
  )
}

export default Footer