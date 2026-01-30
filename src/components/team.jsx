import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Added for navigation
import team2 from "../assets/shubh.png";
import team3 from "../assets/vaibhav.png";
import team4 from "../assets/sneha.png";
import team5 from "../assets/parsh.png";

const Team = () => {
    const businessData = {
        name: "DRISHTIKON STUDIO",
        description: [
            "Drishtikon transforms visions into impactful brand identities through strategic design thinking and innovative visual solutions.",
            "Our 2-year journey has established us as a trusted partner for businesses seeking to elevate their market presence through thoughtful design.",
            "We blend creativity with business acumen to deliver designs that not only look beautiful but also drive measurable results.",
            "From startups to established enterprises, we craft unique visual languages that resonate with target audiences across all touchpoints."
        ],
        achievements: [
            "A'Design Award Winner - Brand Identity (2023)",
            "Featured in Communication Arts Design Annual",
            "Recognized by Behance as Top Branding Agency",
            "Adobe Creative Excellence Award Winner"
        ]
    };

    const teamMembers = [
        {
            name: "Prashant Jadhav",
            role: "2D Visulizer & Graphic Designer",
            image: team5,
            bio: "Specializing in visual identity systems with 5+ years experience"
        },
        {
            name: "Vinay Bangal",
            role: "Graphic Designer",
            image: team3,
            bio: "Creating responsive digital experiences that convert"
        },
        {
            name: "Shubham Chavan",
            role: "Web Designer",
            image: team2,
            bio: "User-focused designs with background in psychology"
        },
        {
            name: "Sneha Jadhav",
            role: "UX/UI Specialist",
            image: team4,
            bio: "Bringing brands to life through animation"
        }
    ];

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const statVariants = {
        hover: {
            scale: 1.05,
            boxShadow: "0 10px 25px -5px rgba(249, 115, 22, 0.3)",
            transition: { duration: 0.3 }
        }
    };

    return (
        <div id="team" className="bg-darkbg">
            {/* Back Button for Mobile */}
            {/* <div className="lg:hidden fixed top-4 left-4 z-50">
                <Link to="/" className="bg-gray-800/80 text-white px-4 py-2 rounded-lg flex items-center gap-2 backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Back
                </Link>
            </div> */}

            <div className="pt-16 lg:pt-24 pb-16">
                <div className="container mx-auto px-4 sm:px-6">
                    {/* Business Card with Animation */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                        className="bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-10 lg:mb-14 border border-gray-700"
                    >
                        <motion.div
                            className="w-full p-5 sm:p-6 md:p-8 bg-gradient-to-br from-gray-900 to-gray-800"
                            variants={containerVariants}
                        >
                            <motion.h2
                                className="text-2xl sm:text-3xl font-bold text-white mb-2"
                                variants={itemVariants}
                            >
                                {businessData.name}
                            </motion.h2>
                            <motion.p
                                className="text-orange-400 text-base sm:text-lg mb-4 sm:mb-6"
                                variants={itemVariants}
                            >
                                Creative Design Studio
                            </motion.p>

                            <motion.div className="space-y-3 sm:space-y-4" variants={containerVariants}>
                                {businessData.description.map((para, index) => (
                                    <motion.p
                                        key={index}
                                        className="text-gray-300 text-sm sm:text-base md:text-lg"
                                        variants={itemVariants}
                                    >
                                        {para}
                                    </motion.p>
                                ))}
                            </motion.div>

                            {/* <motion.div
                                className="mt-6 sm:mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
                                variants={containerVariants}
                            >
                                {[
                                    { value: "8+", label: "Years Experience" },
                                    { value: "200+", label: "Clients Worldwide" },
                                    { value: "15+", label: "Industry Awards" },
                                    { value: "100%", label: "Client Satisfaction" }
                                ].map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        className="bg-gray-800/50 p-3 sm:p-4 rounded-lg border border-gray-700"
                                        variants={statVariants}
                                        whileHover="hover"
                                    >
                                        <p className="text-orange-400 text-xl sm:text-2xl font-bold">{stat.value}</p>
                                        <p className="text-gray-300 text-xs sm:text-sm">{stat.label}</p>
                                    </motion.div> */}
                            {/* ))}
                            </motion.div> */}

                            <motion.div className="mt-4 sm:mt-6" variants={itemVariants}>
                                <h4 className="text-orange-400 text-sm sm:text-base font-semibold mb-2">Industry Recognition:</h4>
                                <ul className="list-disc list-inside text-gray-300 space-y-1 text-xs sm:text-sm">
                                    {businessData.achievements.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Team Members Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-xl sm:text-2xl font-bold text-white text-center mb-6 sm:mb-10">
                            Meet Our <span className="text-orange-500">Creative Team</span>
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                            {teamMembers.map((member, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-gray-800 rounded-lg overflow-hidden shadow-md border border-gray-700 flex flex-col hover:shadow-orange-500/20 transition-shadow"
                                >
                                    <div className="w-full aspect-square overflow-hidden pt-4 sm:pt-6">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className="p-3 sm:p-4 bg-gray-900/50 flex-grow">
                                        <h3 className="text-base sm:text-lg font-semibold text-white text-center">{member.name}</h3>
                                        <p className="text-orange-400 text-xs sm:text-sm text-center mb-1 sm:mb-2">{member.role}</p>
                                        <p className="text-gray-300 text-[10px] xs:text-xs text-center italic">{member.bio}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Team;