"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { House, Info, BriefcaseBusinessIcon } from "lucide-react";
import useActive from "@/stores/useActive";
import { usePathname } from "next/navigation";

function Navbar() {
    const activeTab = useActive((state) => state.activeTab)
    const setActiveTab = useActive((state) => state.setActiveTab)
    const pathname = usePathname();

    const [isMobile, setIsMobile] = useState(false);
    const tabs = [
        { name: "Home", url: "/", icon: <House /> },
        { name: "About", url: "/about", icon: <Info /> },
        { name: "Projects", url: "/projects", icon: <BriefcaseBusinessIcon /> }
    ];

    useEffect(() => {
        if (pathname === "/") {
            setActiveTab("Home");
        } else if (pathname.startsWith("/about")) {
            setActiveTab("About");
        } else if (pathname.startsWith("/projects")) {
            setActiveTab("Projects");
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
                        <span className="hidden md:inline">{tab.name}</span>
                        <span className="md:hidden">{tab.icon}</span>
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
            </div>
        </div>
    );
}
export default Navbar;
