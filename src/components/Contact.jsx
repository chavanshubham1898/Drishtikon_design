import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaInstagram,
    FaFacebook,
    FaTimes,
} from "react-icons/fa";

const Contact = () => {
    const [result, setResult] = useState("");
    const formRef = useRef();

    const onSubmit = (event) => {
        event.preventDefault();
        setResult("Sending....");

        emailjs.sendForm(
            "service_ulkpeiy",
            "template_18aks1g",
            formRef.current,
            "bynwQJOPZX2TDPIH5"
        ).then(
            () => {
                setResult("Message Sent Successfully!");
                setTimeout(() => {
                    setResult("");
                    formRef.current.reset();
                }, 2000);
            },
            (error) => {
                console.error(error.text);
                setResult("Error sending message. Please try again.");
            }
        );
    };

    return (
        <div id="contact" className="py-20 bg-darkbg relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Get in <span className="text-orange-500">touch</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        We'd love to hear from you! Reach out through any of these channels.
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Side - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 bg-black  p-8 md:p-10 rounded-2xl shadow-lg"
                    >
                        <h3 className="text-2xl font-bold text-white mb-8">Contact <span className="text-orange-500">Information</span></h3>

                        <div className="flex items-start mb-8">
                            <div className="bg-white bg-opacity-30 p-3 rounded-full mr-4">
                                <FaMapMarkerAlt className="text-orange-500 text-xl" />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Our studio</h4>
                                <p className="text-gray-300">
                                    Pantnagar, Ghatkopar (E),<br />
                                    Mumbai-400075
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start mb-8">
                            <div className="bg-white bg-opacity-30 p-3 rounded-full mr-4">
                                <FaPhoneAlt className="text-orange-500 text-xl" />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Call us</h4>
                                <p className="text-gray-300">+91 9324764811</p>
                            </div>
                        </div>

                        <div className="flex items-start mb-8">
                            <div className="bg-white bg-opacity-30 p-3 rounded-full mr-4">
                                <FaEnvelope className="text-orange-500 text-xl" />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Email us</h4>
                                <p className="text-gray-300">team.drishtikon@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="bg-white bg-opacity-30 p-3 rounded-full mr-4">
                                <FaInstagram className="text-orange-500 text-xl" />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Follow us</h4>
                                <a
                                    href="https://www.instagram.com/hellodrishtikon/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-orange-500 transition-colors"
                                >
                                    @hellodrishtikon
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 bg-black p-8 md:p-10 rounded-2xl shadow-lg"
                    >
                        <h3 className="text-2xl font-bold text-white mb-8">Send us a message</h3>

                        <form ref={formRef} onSubmit={onSubmit} className="text-gray-300">
                            <div className="mb-4 text-left">
                                <label htmlFor="name" className="block text-gray-300 font-medium mb-2">
                                    Name <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-white"
                                    placeholder="Enter Your Name"
                                    required
                                />
                            </div>

                            <div className="mb-4 text-left">
                                <label htmlFor="email" className="block text-gray-300 font-medium mb-2">
                                    Email <span className="text-orange-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-white"
                                    placeholder="Enter Your Email"
                                    required
                                />
                            </div>

                            <div className="mb-4 text-left">
                                <label htmlFor="phone" className="block text-gray-300 font-medium mb-2">
                                    Phone number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-white"
                                    placeholder="Enter Your Phone Number"
                                />
                            </div>

                            <div className="mb-6 text-left">
                                <label htmlFor="message" className="block text-gray-300 font-medium mb-2">
                                    Message <span className="text-orange-500">*</span>
                                </label>
                                <textarea
                                    name="message"
                                    rows="4"
                                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-white"
                                    placeholder="Your Message"
                                    required
                                ></textarea>
                            </div>

                            {result && (
                                <div className={`p-3 mb-4 rounded-lg text-center ${result.includes("Successfully")
                                    ? "bg-green-900 text-green-300"
                                    : "bg-red-900 text-red-300"
                                    }`}>
                                    {result}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                                disabled={result === "Sending...."}
                            >
                                {result === "Sending...." ? "Sending..." : "Send message"}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;