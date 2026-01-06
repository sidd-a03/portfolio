"use client"

import Navbar from "@/components/ui/Navbar";
import Link from "next/link";
import Image from "next/image";
import { CommandKey } from "@/components/CommandKey";
import GlassSurface from "../GlassSurface";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-100 pointer-events-none">
            <div className="grid grid-cols-[auto_1fr_auto] items-center px-6 pt-6">
                        
                <Link href="/" className="text-white font-semibold text-lg select-none pointer-events-auto">
                    <Image src="/assets/images/portfolio_logo.png" alt={"Logo"} width={50} height={50} />
                </Link>

                <div className="hidden md:block justify-center pointer-events-auto">
                    <Navbar />
                </div>

                <div className="pointer-events-auto col-start-3 justify-end"> 
                    <CommandKey />
                </div>
            </div>
        </header>   
    );
}
