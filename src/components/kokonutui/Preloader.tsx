"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const greetings = [
    { text: "Hello", language: "English" },
    { text: "নমস্কার", language: "Bengali" },
    { text: "こんにちは", language: "Japanese" },
    { text: "Bonjour", language: "French" },
    { text: "Hola", language: "Spanish" },
    { text: "안녕하세요", language: "Korean" }
];

const PreLoader = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLoaderVisible, setIsLoaderVisible] = useState(true);
    const [shouldAnimate, setShouldAnimate] = useState(true);

    useEffect(() => {
        // Check if preloader has already been shown in this session
        const hasSeenPreloader = sessionStorage.getItem("hasSeenPreloader");
        
        if (hasSeenPreloader) {
            setShouldAnimate(false);
            setIsLoaderVisible(false);
            return;
        }

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                if (prevIndex >= greetings.length - 1) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsLoaderVisible(false);
                        sessionStorage.setItem("hasSeenPreloader", "true");
                    }, 500);
                    return prevIndex;
                }
                return prevIndex + 1;
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    if (!shouldAnimate) return null;

    return (
        <AnimatePresence mode="wait">
            {isLoaderVisible && (
                <motion.div
                    key="loader-container"
                    initial={{ y: 0 }}
                    exit={{ y: "-100vh" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950 text-white"
                >

                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }} // Fades text out faster than the slide
                        className="relative flex h-16 w-60 items-center justify-center overflow-visible"
                    >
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
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PreLoader;