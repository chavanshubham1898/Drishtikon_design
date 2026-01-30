import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

// Replace with your actual image file
import aboutImage from '../assets/dri_logo.png';

const About = () => {
    // Mobile version text
    const mobileText = [
        "Where innovation meets",
        "artistry!",
        "Our design agency is dedicated to crafting",
        "",
        "bespoke, unforgettable visual experiences for",
        "",
        "brands that dare to stand out."

    ];

    // Desktop version text
    const desktopText = [
        "Where  innovation  meets  artistry!",
        "",
        "Our design agency is dedicated to crafting",
        "",
        "bespoke, unforgettable visual experiences for",
        "",
        "brands that dare to stand out."
    ];

    const [visibleWords, setVisibleWords] = useState([]);
    const [animationComplete, setAnimationComplete] = useState(false);
    const sectionRef = useRef(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Start animations when section is in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    startAnimations();
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const startAnimations = () => {
        setVisibleWords([]);
        setAnimationComplete(false);

        const lines = isMobile ? mobileText : desktopText;
        const allWords = lines.flatMap(line =>
            line.split(/(\s+)/).filter(word => word.trim().length > 0)
        );

        let currentIndex = 0;
        const wordInterval = setInterval(() => {
            if (currentIndex < allWords.length) {
                setVisibleWords(prev => [...prev, currentIndex]);
                currentIndex++;
            } else {
                clearInterval(wordInterval);
                setAnimationComplete(true);
            }
        }, 100);

        return () => clearInterval(wordInterval);
    };

    // Word flash animation variants
    const wordVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: [0.3, 1, 0.7, 1],
            transition: {
                duration: 0.8,
                repeat: 3,
                repeatDelay: 0.3
            }
        },
        steady: { opacity: 1 }
    };

    return (
        <div id="about" className="py-8 md:py-12 bg-darkbg min-h-screen flex items-center" ref={sectionRef}>
            <div className="container mx-auto px-4 md:px-6">
                {/* Text Section with reduced bottom margin */}
                <div className="mb-6 md:mb-8">
                    {/* Mobile version with left border line */}
                    <div className="md:hidden">
                        <div className="text-2xl font-medium text-white relative pl-6">
                            {/* Left border line */}
                            <div className="absolute left-0 top-0 h-full w-1 bg-white"></div>

                            {mobileText.map((line, lineIndex) => (
                                <div
                                    key={`m-${lineIndex}`}
                                    className={line ? "mb-1 leading-tight" : "mb-2"}
                                >
                                    {line.split(/(\s+)/).filter(word => word.trim().length > 0).map((word, wordIndex) => {
                                        const globalIndex = mobileText.slice(0, lineIndex)
                                            .flatMap(l => l.split(/(\s+)/)).length + wordIndex;
                                        return (
                                            <React.Fragment key={`m-${lineIndex}-${wordIndex}`}>
                                                <motion.span
                                                    variants={wordVariants}
                                                    initial="hidden"
                                                    animate={
                                                        animationComplete
                                                            ? "steady"
                                                            : visibleWords.includes(globalIndex)
                                                                ? "visible"
                                                                : "hidden"
                                                    }
                                                    className="inline-block"
                                                >
                                                    {word}
                                                </motion.span>
                                                {' '}
                                            </React.Fragment>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop version (hidden on mobile) */}
                    <div className="hidden md:block text-center">
                        <div className="text-5xl lg:text-6xl font-medium text-white leading-tight">
                            {desktopText.map((paragraph, paraIndex) => (
                                <div key={`d-${paraIndex}`} className="mb-4 last:mb-0">
                                    {paragraph.split(/(\s+)/).filter(word => word.trim().length > 0).map((word, wordIndex) => {
                                        const globalIndex = desktopText.slice(0, paraIndex)
                                            .flatMap(p => p.split(/(\s+)/)).length + wordIndex;
                                        return (
                                            <motion.span
                                                key={`d-${paraIndex}-${wordIndex}`}
                                                variants={wordVariants}
                                                initial="hidden"
                                                animate={
                                                    animationComplete
                                                        ? "steady"
                                                        : visibleWords.includes(globalIndex)
                                                            ? "visible"
                                                            : "hidden"
                                                }
                                                className="inline-block mr-2"
                                            >
                                                {word}
                                            </motion.span>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Image Section - For both mobile and desktop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-7xl mx-auto rounded-lg overflow-hidden"
                >
                    <img
                        src={aboutImage}
                        alt="About our design agency"
                        className="w-full h-full object-cover"
                        style={{
                            aspectRatio: isMobile ? '1/1' : '16/9'
                        }}
                    />
                </motion.div>
            </div>
        </div>
    );
};

export default About;