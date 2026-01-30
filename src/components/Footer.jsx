import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaArrowUp } from "react-icons/fa";

const Footer = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const openWhatsApp = () => {
        window.open(`https://wa.me/919324764811`, '_blank');
    };

    const openShubhamInsta = () => {
        window.open(`https://www.instagram.com/shubya_0922/`, '_blank');
    };

    return (
        <footer className="bg-darkbg text-white pt-16 pb-20 relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Logo and About */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-bold mb-4">
                            <span className="text-white">Drishti</span>
                            <span className="text-orange-500">kon</span>
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Transforming ideas into visually stunning realities through innovative design solutions.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <FaFacebook className="text-xl" />
                            </a>
                            <a
                                href="https://www.instagram.com/hellodrishtikon/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-orange-500 transition-colors"
                            >
                                <FaInstagram className="text-xl" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <FaTwitter className="text-xl" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                                <FaLinkedin className="text-xl" />
                            </a>
                        </div>
                        <motion.button
                            onClick={openShubhamInsta}
                            whileHover={{ scale: 1.05 }}
                            className="mt-4 text-gray-400 text-sm hover:text-orange-400 transition-colors flex items-center"
                        >
                            Designed by <span className="text-orange-400 font-medium ml-1">Shubham</span>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 ml-1 text-orange-400">
                                <path fillRule="evenodd" d="M15.75 2.25H21a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0V4.81L8.03 17.03a.75.75 0 01-1.06-1.06L19.19 3.75h-3.44a.75.75 0 010-1.5zm-10.5 4.5a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V10.5a.75.75 0 011.5 0v8.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V8.25a3 3 0 013-3h8.25a.75.75 0 010 1.5H5.25z" clipRule="evenodd" />
                            </svg>
                        </motion.button>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <button
                                    onClick={() => scrollToSection('home')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Home
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('about')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    About us
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Services
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('portfolio')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Portfolio
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('contact')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors"
                                >
                                    Contact us
                                </button>
                            </li>
                        </ul>
                    </motion.div>

                    {/* Services */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-semibold mb-4">Our Services</h4>
                        <ul className="space-y-3">
                            <li>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors text-left w-full"
                                >
                                    Logo Designs
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors text-left w-full"
                                >
                                    Branding & Identity
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors text-left w-full"
                                >
                                    Social Media Creatives
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors text-left w-full"
                                >
                                    Poster, Flyers & Print Designs
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="text-gray-400 hover:text-orange-500 transition-colors text-left w-full"
                                >
                                    Website Graphics
                                </button>
                            </li>

                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <FaMapMarkerAlt className="text-orange-500 mt-1 mr-3" />
                                <span className="text-gray-400">Pantnagar, Ghatkoper (E), Mumbai-400075</span>
                            </li>
                            <li className="flex items-center">
                                <FaPhoneAlt className="text-orange-500 mr-3" />
                                <span className="text-gray-400">+91 9324764811</span>
                            </li>
                            <li className="flex items-center">
                                <FaEnvelope className="text-orange-500 mr-3" />
                                <span className="text-gray-400">team.drishtikon@gmail.com</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>

                {/* Divider */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="border-t border-gray-800 my-8"
                ></motion.div>

                {/* Copyright - Centered */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center text-gray-500 text-sm"
                >
                    <p>© {new Date().getFullYear()} DrishtiKon. All rights reserved.</p>
                </motion.div>

                {/* WhatsApp Button - Footer Left */}
                <motion.button
                    onClick={openWhatsApp}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute left-6 bottom-6 bg-green-500 text-white p-3 rounded-full shadow-lg z-10"
                    aria-label="Chat on WhatsApp"
                >
                    <FaWhatsapp className="text-xl" />
                </motion.button>

                {/* Back to Top Button - Footer Right */}
                <motion.button
                    onClick={() => scrollToSection('home')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute right-6 bottom-6 bg-orange-500 text-white p-3 rounded-full shadow-lg z-10"
                    aria-label="Back to top"
                >
                    <FaArrowUp className="text-xl" />
                </motion.button>
            </div>
        </footer>
    );
};

export default Footer;