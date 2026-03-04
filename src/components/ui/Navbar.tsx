"use client";
import { useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import useActive from "@/stores/useActive";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Link as LinkIcon,
  Book,
  House,
  User,
  FolderKanban,
} from "lucide-react";

function Navbar() {
  const activeTab = useActive((state) => state.activeTab);
  const setActiveTab = useActive((state) => state.setActiveTab);
  const pathname = usePathname();
  const router = useRouter();

  const tabs = [
    { name: "Home", url: "/", icon: House },
    { name: "About", url: "/about", icon: User },
    { name: "Projects", url: "/projects", icon: FolderKanban },
  ];

  const moreItems = [
    {
      name: "Links",
      desc: "All my links are here",
      icon: <LinkIcon className="w-5 h-5 text-gray-400" />,
      url: "/links",
    },
    {
      name: "Guest Book",
      desc: "A peek into my digital...",
      icon: <Book className="w-5 h-5 text-gray-400" />,
      url: "/guestbook",
    },
  ];

  // Refs for measuring tab positions
  const navRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<string, HTMLAnchorElement | HTMLButtonElement>>(
    new Map(),
  );

  // Shared spring config for both lamp and pill
  const springConfig = { stiffness: 400, damping: 28, mass: 0.8 };

  // Lamp position (x center)
  const lampX = useMotionValue(0);
  const lampXSpring = useSpring(lampX, springConfig);

  // Background pill position and size
  const pillX = useMotionValue(0);
  const pillWidth = useMotionValue(0);
  const pillXSpring = useSpring(pillX, springConfig);
  const pillWidthSpring = useSpring(pillWidth, springConfig);

  // Track if we've done initial positioning (skip animation on mount)
  const hasInitialized = useRef(false);

  // Sync activeTab with pathname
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

  // Move both lamp and pill to a specific tab
  const moveTo = useCallback(
    (tabName: string) => {
      const nav = navRef.current;
      const tabEl = tabRefs.current.get(tabName);
      if (!nav || !tabEl) return;

      const navRect = nav.getBoundingClientRect();
      const tabRect = tabEl.getBoundingClientRect();
      const centerX = tabRect.left - navRect.left + tabRect.width / 2;
      const leftX = tabRect.left - navRect.left;

      if (!hasInitialized.current) {
        // Jump immediately on first render (no animation)
        lampX.jump(centerX);
        pillX.jump(leftX);
        pillWidth.jump(tabRect.width);
        hasInitialized.current = true;
      } else {
        lampX.set(centerX);
        pillX.set(leftX);
        pillWidth.set(tabRect.width);
      }
    },
    [lampX, pillX, pillWidth],
  );

  // Passive sync for back/forward nav
  useEffect(() => {
    moveTo(activeTab);
  }, [activeTab, moveTo]);

  useEffect(() => {
    const handleResize = () => moveTo(activeTab);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeTab, moveTo]);

  // Store ref helper
  const setTabRef = useCallback(
    (name: string, el: HTMLAnchorElement | HTMLButtonElement | null) => {
      if (el) {
        tabRefs.current.set(name, el);
      }
    },
    [],
  );

  // Click handler: set state + move both lamp & pill in the same frame
  // Uses a slight delay before routing to prevent Next.js from blocking the animation
  const handleTabClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, tabName: string, url: string) => {
      if (activeTab === tabName) return; // No need to animate or delay if already here

      e.preventDefault(); // Stop instant navigation

      setActiveTab(tabName);
      moveTo(tabName);

      // Give the spring animation 150ms to play smoothly before the main thread
      // gets blocked by Next.js's heavy route transition rendering.
      setTimeout(() => {
        router.push(url);
      }, 150);
    },
    [activeTab, setActiveTab, moveTo, router],
  );

  return (
    <div className="fixed bottom-0 sm:top-0 left-1/2 transform -translate-x-1/2 z-[100] mb-6 sm:pt-5 pointer-events-none">
      <div
        ref={navRef}
        className="relative flex items-center gap-3 bg-white/5 border border-gray-500/20 backdrop-blur-lg py-1 px-1 rounded-full shadow-lg shadow-black pointer-events-auto"
      >
        {/* Tubelight lamp — slides via spring */}
        <motion.div
          className="absolute left-0 -top-2 w-8 h-1 bg-white rounded-t-md pointer-events-none z-10"
          style={{
            x: lampXSpring,
            translateX: "-50%",
            boxShadow:
              "0 -4px 12px 4px rgba(255,255,255,0.15), 0 -8px 24px 8px rgba(255,255,255,0.08), 0 -2px 6px 2px rgba(255,255,255,0.2)",
          }}
        />

        {/* Background pill — slides & resizes via same spring */}
        <motion.div
          className="absolute left-0 top-1 h-[calc(100%-8px)] rounded-full pointer-events-none z-0"
          style={{
            x: pillXSpring,
            width: pillWidthSpring,
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(10px)",
          }}
        />

        {tabs.map((tab) => (
          <Link
            key={tab.name}
            href={tab.url}
            ref={(el) => setTabRef(tab.name, el)}
            onClick={(e) => handleTabClick(e, tab.name, tab.url)}
            className="relative z-[1] cursor-pointer text-sm text-white px-6 py-2 rounded-full flex items-center justify-center"
          >
            <tab.icon className="w-4 h-4 md:hidden" />
            <span className="font-outfit hidden md:inline">{tab.name}</span>
          </Link>
        ))}

        <div className="relative group z-[1]">
          <button
            ref={(el) => setTabRef("More", el)}
            className="relative cursor-pointer text-sm font-medium text-white px-4 md:px-6 py-2 rounded-full flex items-center gap-1 transition-colors"
          >
            <span className="font-outfit">More</span>
            <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-180" />
          </button>

          <div className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+0.5rem)] sm:bottom-auto sm:top-[calc(100%+0.5rem)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 origin-bottom sm:origin-top scale-95 group-hover:scale-100 font-outfit">
            <div className="bg-[#121212] backdrop-blur-xl border border-white/10 rounded-2xl p-2 w-[280px] flex flex-col gap-1 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
              {moreItems.map((item) => (
                <Link
                  onClick={(e) => handleTabClick(e, "More", item.url)}
                  href={item.url}
                  key={item.name}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-white">
                    {item.icon}
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-medium mb-0.5">
                      {item.name}
                    </p>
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
