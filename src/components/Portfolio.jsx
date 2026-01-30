import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Images
import houseOfXImage from "../assets/FOR WEBSITE/Brand Identity/AstraTech/portfolio-6.jpg";
import quilGolfImage from "../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-17.webp";
import growImage from "../assets/FOR WEBSITE/Brand Identity/Grow/portfolio-10.jpg";
import socialMediaImage from "../assets/FOR WEBSITE/Social Media/portfolio-67.jpg";
import vintageCafeImage from "../assets/FOR WEBSITE/Branding/Vintage Cafe/portfolio-32.jpg";
import urusImage from "../assets/FOR WEBSITE/Branding/URUS/portfolio-28.jpg";

const Portfolio = () => {
    const navigate = useNavigate();
    const [hoveredCard, setHoveredCard] = useState(null);

    const projects = [
        {
            id: 1,
            title: "Astra",
            tags: ["Logo Design", "Brand Strategy"],
            description: "A one-stop solution for creators and celebrities to create and empower best-in-class brands of the future. They are on a mission to build a house of brands that cater to the future generation, i.e. GenZ.",
            team: ["Roj Shamani"],
            logo: houseOfXImage,
            images: [houseOfXImage],
            slug: "house-of-x"
        },
        {
            id: 2,
            title: "Quil Golf",
            tags: ["Visual Identity", "Branding"],
            description: "Premium golf apparel brand with a focus on performance and luxury aesthetics. Designed for professional golfers who demand both style and functionality.",
            team: ["Roj Shamani"],
            logo: quilGolfImage,
            images: [quilGolfImage],
            slug: "quil-golf"
        },
        {
            id: 3,
            title: "Grow",
            tags: ["Brand Identity", "Packaging"],
            description: "Organic skincare line focused on sustainable and natural ingredients. Our design captures the essence of nature while maintaining modern appeal.",
            team: ["Roj Shamani"],
            logo: growImage,
            images: [growImage],
            slug: "grow"
        },
        {
            id: 4,
            title: "Social Media Post",
            tags: ["Digital Marketing", "Content Creation"],
            description: "Engaging social media strategy for a lifestyle brand targeting millennials. Our visuals create instant connection and brand recognition.",
            team: ["Roj Shamani"],
            logo: socialMediaImage,
            images: [socialMediaImage],
            slug: "social-media"
        },
        {
            id: 5,
            title: "Vintage Cafe",
            tags: ["Brand Identity", "Interior Design"],
            description: "Retro-themed cafe with a modern twist in the heart of the city. Our design blends nostalgia with contemporary coffee culture.",
            team: ["Roj Shamani"],
            logo: vintageCafeImage,
            images: [vintageCafeImage],
            slug: "vintage-cafe",
            mobileImageClass: "object-contain"
        },
        {
            id: 6,
            title: "URUS",
            tags: ["Luxury Branding", "Automotive"],
            description: "High-performance automotive brand identity and marketing materials. We created a visual language that communicates power and prestige.",
            team: ["Roj Shamani"],
            logo: urusImage,
            images: [urusImage],
            slug: "urus",
            mobileImageClass: "object-contain"
        },
    ];

    const openProjectPage = (slug) => {
        navigate(`/projects/${slug}`);
    };

    return (
        <div id="projects" className="py-12 md:py-20 bg-darkbg overflow-x-hidden">
            <div className="container mx-auto px-4 sm:px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 md:mb-4">
                        Our <span className="text-orange-500">Projects</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto px-2">
                        Explore our collection of creative work that brings ideas to life
                    </p>
                </motion.div>

                {/* Projects */}
                <div className="flex flex-col gap-10 sm:gap-14 md:gap-20 max-w-5xl mx-auto">
                    {projects.map((project, index) => {
                        const ref = useRef(null);
                        const inView = useInView(ref, { once: true, margin: "-50px" });

                        return (
                            <motion.div
                                key={project.id}
                                ref={ref}
                                initial={{ opacity: 0, x: 100 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.15,
                                    ease: [0.2, 0.6, 0.3, 0.9]
                                }}
                                whileHover={{
                                    boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.1)",
                                    y: -5
                                }}
                                onMouseEnter={() => setHoveredCard(project.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                                className="bg-black rounded-lg md:rounded-xl overflow-hidden border border-gray-700 md:border-gray-800 relative"
                            >
                                {/* Hover Glow */}
                                <AnimatePresence>
                                    {hoveredCard === project.id && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute inset-0 pointer-events-none"
                                            style={{
                                                boxShadow: "0 0 40px rgba(255, 255, 255, 0.08)",
                                                borderRadius: "inherit"
                                            }}
                                        />
                                    )}
                                </AnimatePresence>

                                {/* Mobile image */}
                                <div className="md:hidden w-full">
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={project.images[0]}
                                            alt={project.title}
                                            className={`w-full h-full ${project.mobileImageClass || "object-cover"}`}
                                            onClick={() => openProjectPage(project.slug)}
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-4 sm:p-5 md:p-6">
                                    <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                                        {/* Text */}
                                        <div className="md:w-2/3">
                                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">
                                                {project.title}
                                            </h2>
                                            <div className="flex flex-wrap gap-2 mb-3 md:mb-4">
                                                {project.tags.map(tag => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-1 text-xs sm:text-sm bg-gray-800 text-white rounded-md"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 md:mb-0">
                                                {project.description}
                                            </p>
                                        </div>

                                        {/* Button */}
                                        <div className="md:w-1/3 flex items-center justify-center md:justify-end">
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => openProjectPage(project.slug)}
                                                className="w-full md:w-auto px-4 py-2 sm:px-5 sm:py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-sm sm:text-base font-medium transition-colors"
                                            >
                                                View Project
                                            </motion.button>
                                        </div>
                                    </div>

                                    {/* Desktop Image */}
                                    <div className="hidden md:block mt-4 md:mt-6">
                                        <div className="relative aspect-video overflow-hidden rounded-md">
                                            <motion.img
                                                src={project.images[0]}
                                                alt={`Featured - ${project.title}`}
                                                className="w-full h-full object-cover"
                                                whileHover={{ scale: 1.03 }}
                                                transition={{ duration: 0.3 }}
                                                onClick={() => openProjectPage(project.slug)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Portfolio;