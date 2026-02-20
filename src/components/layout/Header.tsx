import Navbar from "@/components/ui/Navbar";
import Link from "next/link";
import Image from "next/image";
import { CommandKey } from "@/components/CommandKey";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-100 pointer-events-none">
            <div className="flex justify-center md:grid md:grid-cols-[auto_1fr_auto] items-center px-6 pt-5">
                        
                <Link href="/" className="hidden md:block text-white font-semibold text-lg select-none pointer-events-auto">
                    <Image src="/assets/images/portfolio_logo.png" alt={"Logo"} width={50} height={50} />
                </Link>

                <div className="hidden md:block justify-center pointer-events-auto">
                    <Navbar />
                </div>

                <div className="pointer-events-auto md:col-start-3 md:justify-end"> 
                    <CommandKey />
                </div>
            </div>
        </header>   
    );
}
