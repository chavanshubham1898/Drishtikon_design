import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaTimes, FaArrowUp, FaArrowLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import featuredImage from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-17.webp';
import galleryImage1 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-18.webp';
import galleryImage2 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-19.webp';
import galleryImage3 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-20.webp';
import galleryImage4 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-21.webp';
import galleryImage5 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-23.webp';
import galleryImage6 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-24.webp';
import galleryImage7 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-25.webp';
import galleryImage8 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-26.webp';
import galleryImage9 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-26.webp';
import galleryImage10 from '../../assets/FOR WEBSITE/Brand Identity/Quil Golf/portfolio-22.webp';

const Quil = () => {
    const navigate = useNavigate();
    const [currentImageIndex, setCurrentImageIndex] = useState(null);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [direction, setDirection] = useState(0);
    const projectDetailsRef = useRef(null);

    const galleryImages = [galleryImage1, galleryImage2, galleryImage3, galleryImage4, galleryImage5, galleryImage6, galleryImage7, galleryImage8, galleryImage9, galleryImage10];

    // Responsive masonry layout configuration
    const masonryLayout = [
        {
            images: [
                { img: galleryImage1, className: 'md:h-[600px] h-auto w-full' },
                { img: galleryImage2, className: 'md:h-[600px] h-auto w-full' }
            ],
            containerClass: 'md:grid-cols-2'
        },
        {
            images: [
                { img: galleryImage3, className: 'md:h-[800px] h-auto w-full' }
            ],
            containerClass: 'md:grid-cols-1'
        },
        {
            images: [
                { img: galleryImage4, className: 'md:h-[500px] h-auto' },
                { img: galleryImage5, className: 'md:h-[500px] h-auto' }
            ],
            containerClass: 'md:grid-cols-2'
        },
        {
            images: [
                { img: galleryImage6, className: 'md:h-[800px] h-auto w-full' }
            ],
            containerClass: 'md:grid-cols-1'
        },
        {
            images: [
                { img: galleryImage7, className: 'md:h-[600px] h-auto' },
                { img: galleryImage8, className: 'md:h-[600px] h-auto' },
                // { img: galleryImage9, className: 'md:h-[400px] h-auto' }
            ],
            containerClass: 'md:grid-cols-2'
        }
    ];

    // Handle scroll for back to top button
    const handleScroll = () => {
        if (window.scrollY > 500) {
            setShowBackToTop(true);
        } else {
            setShowBackToTop(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const goBackToProjects = () => {
        navigate('/#projects');
    };

    const openImage = (index) => {
        setCurrentImageIndex(index);
    };

    const navigateImages = (navDirection) => {
        setDirection(navDirection === 'next' ? 1 : -1);
        setCurrentImageIndex(prev => {
            if (navDirection === 'next') {
                return prev === galleryImages.length - 1 ? 0 : prev + 1;
            } else {
                return prev === 0 ? galleryImages.length - 1 : prev - 1;
            }
        });
    };

    useEffect(() => {
        scrollToTop();
    }, []);

    return (
        <div className="min-h-screen bg-darkbg text-white">
            {/* Featured Image Section */}
            <div className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden">
                <img
                    src={featuredImage}
                    alt="Quil Golf Featured"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-7xl font-bold text-center px-4 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-600"
                    >
                        
                    </motion.h1>
                </div>
            </div>

            {/* Gallery Section */}
            <div className="container mx-auto px-4 py-16 max-w-6xl">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    Brand Identity <span className="text-orange-500">Gallery</span>
                </motion.h2>

                {/* Mobile View - Single Column */}
                <div className="md:hidden flex flex-col gap-6">
                    {galleryImages.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="overflow-hidden rounded-xl shadow-lg cursor-pointer"
                            onClick={() => openImage(index)}
                        >
                            <img
                                src={img}
                                alt={`Quil Golf Gallery ${index + 1}`}
                                className="w-full h-auto object-cover"
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Desktop View - Masonry Layout */}
                <div className="hidden md:block space-y-6">
                    {masonryLayout.map((row, rowIndex) => (
                        <div
                            key={rowIndex}
                            className={`grid ${row.containerClass} gap-6`}
                        >
                            {row.images.map((image, imgIndex) => {
                                const globalIndex = masonryLayout.slice(0, rowIndex)
                                    .reduce((acc, curr) => acc + curr.images.length, 0) + imgIndex;
                                return (
                                    <motion.div
                                        key={imgIndex}
                                        initial={{ opacity: 0, y: 50 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: rowIndex * 0.2 + imgIndex * 0.1 }}
                                        viewport={{ once: true }}
                                        className={`${image.className} overflow-hidden rounded-xl shadow-lg cursor-pointer`}
                                        onClick={() => openImage(globalIndex)}
                                    >
                                        <img
                                            src={image.img}
                                            alt={`Quil Golf Gallery ${globalIndex + 1}`}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                        />
                                    </motion.div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Project Details */}
                <div ref={projectDetailsRef} className="mt-16 max-w-4xl mx-auto relative">
                    <motion.h3
                        className="text-2xl font-bold mb-6"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Brand Identity <span className="text-orange-500">Details</span>
                    </motion.h3>
                    <motion.p
                        className="text-gray-300 text-lg leading-relaxed"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Quil Golf is a premium golf apparel brand combining performance technology with luxury aesthetics.
                        Our brand identity captures the precision of golf with elegant design elements that appeal to
                        professional players who demand both style and functionality on the course.
                    </motion.p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <span className="px-4 py-2 bg-gray-800 text-white rounded-xl text-sm font-medium">
                            Visual Identity
                        </span>
                        <span className="px-4 py-2 bg-gray-800 text-white rounded-xl text-sm font-medium">
                            Brand Strategy
                        </span>
                        <span className="px-4 py-2 bg-gray-800 text-white rounded-xl text-sm font-medium">
                            Luxury Branding
                        </span>
                    </div>

                    {/* Back to Projects Button */}
                    <div className="mt-16 text-center">
                        <motion.button
                            onClick={goBackToProjects}
                            className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-lg font-medium flex items-center gap-2 mx-auto"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaArrowLeft />
                            Back to Projects
                        </motion.button>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            {/* {showBackToTop && (
                <motion.button
                    onClick={scrollToTop}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed right-8 bottom-8 bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-full shadow-lg hover:from-orange-600 hover:to-orange-700 transition-colors z-40"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <FaArrowUp className="text-xl" />
                </motion.button>
            )} */}

            {/* Full Screen Image Viewer */}
            <AnimatePresence custom={direction}>
                {currentImageIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-4 right-4 text-white p-2 z-50 hover:text-orange-400 transition-colors"
                            onClick={() => setCurrentImageIndex(null)}
                        >
                            <FaTimes className="h-8 w-8" />
                        </button>

                        {/* Navigation Arrows */}
                        <button
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-3 bg-black/50 rounded-full hover:bg-orange-500 transition-colors z-50"
                            onClick={() => navigateImages('prev')}
                        >
                            <FaChevronLeft className="h-8 w-8" />
                        </button>

                        <button
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-3 bg-black/50 rounded-full hover:bg-orange-500 transition-colors z-50"
                            onClick={() => navigateImages('next')}
                        >
                            <FaChevronRight className="h-8 w-8" />
                        </button>

                        {/* Current Image with Slide Animation */}
                        <motion.div
                            key={currentImageIndex}
                            custom={direction}
                            initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="relative w-full h-full max-w-6xl max-h-[90vh]"
                        >
                            <img
                                src={galleryImages[currentImageIndex]}
                                alt={`Quil Golf Gallery ${currentImageIndex + 1}`}
                                className="w-full h-full object-contain rounded-lg"
                            />
                        </motion.div>

                        {/* Image Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                            {currentImageIndex + 1} / {galleryImages.length}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Quil;