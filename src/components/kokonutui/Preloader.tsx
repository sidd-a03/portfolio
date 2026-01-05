"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// This variable lives OUTSIDE the component.
// It resets to false on refresh (F5), but stays true during Navbar navigation.
let hasPlayedVisible = false;

const greetings = [
    { text: "Welcome", language: "English" },
    { text: "স্বাগতম", language: "Bengali" },
    { text: "Bienvenue", language: "French" },
    { text: "Willkommen", language: "German" },
    { text: "ようこそ", language: "Japanese" },
    { text: "환영합니다", language: "Korean" },
];

const Preloader = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoaderVisible, setIsLoaderVisible] = useState(false);

    useEffect(() => {
        if (!hasPlayedVisible) {
            setIsLoaderVisible(true);
            document.body.style.overflow = "hidden";

            const interval = setInterval(() => {
                setCurrentIndex((prevIndex) => {
                    if (prevIndex >= greetings.length - 1) {
                        clearInterval(interval);
                        setTimeout(() => {
                            setIsLoaderVisible(false);
                            hasPlayedVisible = true; // Mark as played
                            document.body.style.overflow = "unset";
                        }, 500);
                        return prevIndex;
                    }
                    return prevIndex + 1;
                });
            }, 250);

            return () => clearInterval(interval);
        }
    }, []);

    if (hasPlayedVisible) return null;

    return (
        <AnimatePresence>
            {isLoaderVisible && (
                <motion.div
                    key="loader-container"
                    initial={{ opacity: 1 }}
                    exit={{ y: "-100vh" }}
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

export default Preloader;