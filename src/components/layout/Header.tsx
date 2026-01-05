import { Command } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50">
            <div className="grid grid-cols-[auto_1fr_auto] items-center px-6 pt-6">

                <Link href="/" className="text-white font-semibold text-lg select-none">
                    <Image src="/assets/images/portfolio_logo.png" alt={"Logo"} width={50} height={50} />
                </Link>

                <div className="flex justify-center">
                    <Navbar />
                </div>

                <button
                    className="text-white/70 hover:text-white transition"
                    aria-label="Command Menu"
                >
                    <Command size={20} />
                </button>

            </div>
        </header>
    );
}
