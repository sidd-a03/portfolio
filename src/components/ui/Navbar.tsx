"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import useActive from "@/stores/useActive";
import { usePathname } from "next/navigation";
import { ChevronDown, Link as LinkIcon, Book, CreditCard } from "lucide-react";

function Navbar() {
    const activeTab = useActive((state) => state.activeTab)
    const setActiveTab = useActive((state) => state.setActiveTab)
    const pathname = usePathname();

    const [isMobile, setIsMobile] = useState(false);
    const tabs = [
        { name: "Home", url: "/" },
        { name: "About", url: "/about" },
        { name: "Projects", url: "/projects" }
    ];

    const moreItems = [
        { name: "Links", desc: "All my links are here", icon: <LinkIcon className="w-5 h-5 text-gray-400" />, url: "/links" },
        { name: "Guest Book", desc: "A peek into my digital...", icon: <Book className="w-5 h-5 text-gray-400" />, url: "/guestbook" }
    ];

    useEffect(() => {
        if (pathname === "/") {
            setActiveTab("Home");
        } else if (pathname.startsWith("/about")) {
            setActiveTab("About");
        } else if (pathname.startsWith("/projects")) {
            setActiveTab("Projects");
        } else if (pathname.startsWith("/links")) {
            setActiveTab("More");
        } else if (pathname.startsWith("/guestbook")) {
            setActiveTab("More");
        }
    }, [pathname, setActiveTab]);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        handleResize();
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const getLeftPosition = (tabName: string) => {
        // Adjust the positioning of the lamp according to your content
        if (isMobile) {
            // Mobile view
            switch (tabName) {
                case "Home":
                    return "calc(0% + 16px)";
                case "About":
                    return "calc(23% + 2px)";
                case "Projects":
                    return "calc(22% + 2px)";
            }
        } else {
            // Desktop view
            switch (tabName) {
                case "Home":
                    return "calc(0% + 44px)";
                case "About":
                    return "calc(30% + 2px)";
                case "Projects":
                    return "calc(32% + 2px)";
            }
        }
    };

    return (
        <div className="fixed bottom-0 sm:top-0 left-1/2 transform -translate-x-1/2 z-[100] mb-6 sm:pt-5 pointer-events-none">

            <div
                className={`flex items-center gap-3 bg-white/5 border border-gray-500/20 backdrop-blur-lg py-1 px-1 rounded-full shadow-lg shadow-black pointer-events-auto`}
            >
                {tabs.map((tab) => (
                    <Link
                        key={tab.name}
                        href={tab.url}
                        onClick={() => setActiveTab(tab.name)}
                        className={`relative cursor-pointer text-sm text-white px-6 py-2 rounded-full ${
                            activeTab === tab.name ? "bg-zinc-500" : ""
                        }`}
                        style={{
                            backdropFilter: "blur(10px)",
                            backgroundColor:
                                activeTab === tab.name
                                    ? "rgba(255, 255, 255, 0.2)"
                                    : "transparent",
                        }}
                    >
                        <span className="font-outfit hidden md:inline">{tab.name}</span>
                        {activeTab === tab.name && (
                            <motion.div
                                layoutId="lamp"
                                className="absolute left-1/2 transform -translate-x-1/2 -top-2 w-8 h-1 bg-white rounded-t-md"
                                initial={false}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                }}
                                style={{ left: getLeftPosition(tab.name) }}
                            >
                                {/* Lamp elements */}
                                <motion.div className="absolute w-10 h-12 bg-white rounded-full blur shadow-lg opacity-10 -top-3" />
                                <motion.div className="absolute w-12 h-12 bg-white rounded-full blur shadow-lg opacity-20 -top-3 -left-1" />
                                <motion.div className="absolute w-8 h-8 bg-white rounded-full blur shadow-lg opacity-10 -top-2" />
                                <motion.div className="absolute w-6 h-6 bg-white rounded-full blur shadow-lg opacity-10 -top-1" />
                            </motion.div>
                        )}
                    </Link>
                ))}

                <div className="relative group">
                    <button className={`bg-white/5 relative cursor-pointer text-sm font-medium text-white px-4 md:px-6 py-2 rounded-full flex items-center gap-1 transition-colors ${activeTab === 'More' ? "bg-zinc-500" : ''}`}
                    style={{
                            backdropFilter: "blur(10px)",
                            backgroundColor:
                                activeTab === 'More'
                                    ? "rgba(255, 255, 255, 0.2)"
                                    : "transparent",
                        }}
                    >
                        <span 
                        className="font-outfit">
                            More
                        </span>
                        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
                        {activeTab === 'More' && (
                            <motion.div
                                layoutId="lamp"
                                className="absolute left-1/2 transform -translate-x-1/2 -top-2 w-8 h-1 bg-white rounded-t-md"
                                initial={false}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                }}
                                style={{ left: getLeftPosition('More') }}
                            >
                                {/* Lamp elements */}
                                <motion.div className="absolute w-10 h-12 bg-white rounded-full blur shadow-lg opacity-10 -top-3" />
                                <motion.div className="absolute w-12 h-12 bg-white rounded-full blur shadow-lg opacity-20 -top-3 -left-1" />
                                <motion.div className="absolute w-8 h-8 bg-white rounded-full blur shadow-lg opacity-10 -top-2" />
                                <motion.div className="absolute w-6 h-6 bg-white rounded-full blur shadow-lg opacity-10 -top-1" />
                            </motion.div>
                        )}
                    </button>
                    
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+0.5rem)] sm:bottom-auto sm:top-[calc(100%+0.5rem)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 origin-bottom sm:origin-top scale-95 group-hover:scale-100 font-outfit">
                        <div className="bg-[#121212] backdrop-blur-xl border border-white/10 rounded-2xl p-2 w-[280px] flex flex-col gap-1 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                            {moreItems.map(item => (
                                <Link
                                onClick={() => setActiveTab("More")}
                                href={item.url} key={item.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-colors">
                                    <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-white">
                                        {item.icon}
                                    </div>
                                    <div className="text-left">
                                        <p className="text-white text-sm font-medium mb-0.5">{item.name}</p>
                                        <p className="text-gray-400 text-xs">{item.desc}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Navbar;
