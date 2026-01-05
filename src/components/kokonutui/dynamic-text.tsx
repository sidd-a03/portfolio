"use client";

/**
 * @author: @dorianbaffier
 * @description: Dynamic Text
 * @version: 1.0.0
 * @date: 2025-06-26
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface Greeting {
  text: string;
  language: string;
}

const greetings: Greeting[] = [
    { text: "Welcome", language: "English" },
    { text: "Bienvenue", language: "French" },
    { text: "স্বাগতম", language: "Bengali" },      // Added here
    { text: "Willkommen", language: "German" },
    { text: "ようこそ", language: "Japanese" },
    { text: "환영합니다", language: "Korean" },
    { text: "Benvenuti", language: "Italian" },
    { text: "Welcome", language: "English" },     // Final landing
];

const DynamicText = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoaderVisible, setIsLoaderVisible] = useState(true);

    useEffect(() => {
        // 1. Cycle through greetings
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                if (prevIndex >= greetings.length - 1) {
                    clearInterval(interval);
                    setTimeout(() => setIsLoaderVisible(false), 500);
                    return prevIndex;
                }
                return prevIndex + 1;
            });
        }, 350);

        return () => clearInterval(interval);
    }, []);

    return (
        <AnimatePresence>
            {isLoaderVisible && (
                <motion.div
                    key="loader-container"
                    initial={{ opacity: 1 }}
                    exit={{ y: "-100vh" }} // This "lifts" the curtain
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950 text-white"
                >
                    <div className="relative flex h-16 w-60 items-center justify-center overflow-visible">
                        <AnimatePresence mode="popLayout">
                            <motion.div
                                key={currentIndex}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="flex items-center gap-3 font-medium text-3xl tracking-tight"
                            >
                                {/* The KokonutUI Dot */}
                                <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                                {greetings[currentIndex].text}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default DynamicText;
