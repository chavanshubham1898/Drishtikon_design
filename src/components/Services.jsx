import React from "react";
import { motion } from "framer-motion";

const Services = () => {
    const services = [
        {
            id: 1,
            title: "Logo Design",
            description: "Unique and memorable logos that capture your brand's essence.",
            icon: "🖋️",
            features: [
                "Custom concepts",
                "Brand mark",
                "Typography",
                "Multiple formats"
            ]
        },
        {
            id: 2,
            title: "Brand Identity",
            description: "Complete visual identity systems for your brand.",
            icon: "🎨",
            features: [
                "Brand guidelines",
                "Color palette",
                "Typography",
                "Visual language"
            ]
        },
        {
            id: 3,
            title: "Social Media",
            description: "Eye-catching graphics for all social platforms.",
            icon: "📱",
            features: [
                "Post designs",
                "Story templates",
                "Banner graphics",
                "Platform formats"
            ]
        },
        {
            id: 4,
            title: "Print Design",
            description: "High-impact print materials that grab attention.",
            icon: "📰",
            features: [
                "Promotional flyers",
                "Brochures",
                "Print-ready files"
            ]
        },
        {
            id: 5,
            title: "Web Graphics",
            description: "Stunning web elements for better conversions.",
            icon: "💻",
            features: [
                "UI/UX design",
                "Banner graphics",
                "Icon sets",
                "Illustrations"
            ]
        },
        {
            id: 6,
            title: "Packaging",
            description: "Product packaging customers love to engage with.",
            icon: "📦",
            features: [
                "Product packaging",
                "Label design",
                "3D mockups"
            ]
        },
    ];

    return (
        <div id="services" className="py-16 bg-darkbg min-h-screen">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Two Column Layout */}
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Left Column - Heading */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="lg:w-1/3 lg:sticky lg:top-28 lg:h-fit"
                    >
                        <div className="mb-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                Our <span className="text-orange-500">Services</span>
                            </h2>
                            <p className="text-lg text-gray-300">
                                Comprehensive design solutions to elevate your brand across all mediums
                            </p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="hidden lg:block"
                        >
                            <div className="p-6 bg-darkbg rounded-xl border border-gray-700">
                                <h3 className="text-xl font-bold text-white mb-3">Why Choose Us?</h3>
                                <ul className="space-y-3">
                                    {[
                                        "✓ 10+ years industry experience",
                                        "✓ Award-winning designs",
                                        "✓ Fast turnaround times",
                                        "✓ Client-focused approach"
                                    ].map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-orange-500 mr-2">•</span>
                                            <span className="text-gray-300">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Services Grid */}
                    <div className="lg:w-2/3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {services.map((service, index) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    whileHover={{
                                        y: -5,
                                        boxShadow: "0 20px 25px -5px rgba(249, 115, 22, 0.3), 0 10px 10px -5px rgba(249, 115, 22, 0.1)"
                                    }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.1
                                    }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="relative group bg-darkbg
                                     rounded-lg overflow-hidden
                                            border border-gray-700 hover:border-orange-500
                                            transition-all duration-200 h-full"
                                >
                                    {/* Card Content */}
                                    <div className="p-5 relative z-10 h-full flex flex-col">
                                        <div className="text-3xl mb-3">{service.icon}</div>
                                        <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                                        <p className="text-sm text-gray-300 mb-4">{service.description}</p>

                                        <ul className="space-y-1.5 mt-auto">
                                            {service.features.map((feature, index) => (
                                                <motion.li
                                                    key={index}
                                                    className="flex items-start"
                                                    whileHover={{ x: 3 }}
                                                    transition={{ type: "spring", stiffness: 400 }}
                                                >
                                                    <svg className="w-4 h-4 text-gray-200 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    <span className="text-xs text-gray-300">{feature}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;