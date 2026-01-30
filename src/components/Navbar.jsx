import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import lightLogo from '../assets/light-logo-gra.svg';
import darkLogo from '../assets/lo_dri.png';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentSection, setCurrentSection] = useState('home');
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [nearFooter, setNearFooter] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        const handleScroll = () => {
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            setScrolled(scrollY > 100);
            setNearFooter(scrollY + windowHeight > documentHeight - 200);

            if (location.pathname === '/') {
                const sections = ['home', 'services', 'projects', 'team', 'contact'];
                const scrollPosition = scrollY + windowHeight / 2;

                for (const section of sections) {
                    const element = document.getElementById(section);
                    if (element) {
                        const offsetTop = element.offsetTop;
                        const offsetHeight = element.offsetHeight;

                        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                            setCurrentSection(section);
                            break;
                        }
                    }
                }
            }
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("scroll", handleScroll);
        };
    }, [location.pathname]);

    const handleNavigation = (id) => {
        if (location.pathname !== '/') {
            window.location.href = `/#${id}`;
        } else {
            const element = document.getElementById(id);
            if (element) {
                window.scrollTo({
                    top: element.offsetTop,
                    behavior: "smooth"
                });
            }
        }
        setMobileMenuOpen(false);
    };

    const handleTeamNavigation = () => {
        if (location.pathname === '/team') {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            window.location.href = '/team';
        }
        setMobileMenuOpen(false);
    };

    // For mobile view
    if (isMobile) {
        return (
            <>
                {/* Mobile View - Always visible */}
                <nav className={`fixed ${scrolled && !nearFooter ? 'bottom-3 left-1/2 transform -translate-x-1/2 bg-white shadow-lg py-1.5 px-4 rounded-full' : 'top-0 left-0 right-0 bg-transparent py-3'} z-50`}>
                    <div className="container mx-auto px-3">
                        <div className="flex justify-between items-center">
                            {!scrolled || nearFooter ? (
                                <>
                                    <button
                                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                        className="p-1.5 rounded-md focus:outline-none text-white"
                                    >
                                        {mobileMenuOpen ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                            </svg>
                                        )}
                                    </button>

                                    <Link to="/" className="ml-auto">
                                        <img src={darkLogo} alt="Logo" className="h-9" />
                                    </Link>
                                </>
                            ) : (
                                <div className="flex items-center space-x-2.5">
                                    <CompactNavButton
                                        active={currentSection === 'services' || location.pathname.includes('services')}
                                        onClick={() => handleNavigation('services')}
                                    >
                                        Services
                                    </CompactNavButton>
                                    <CompactNavButton
                                        active={currentSection === 'projects' || location.pathname.includes('projects')}
                                        onClick={() => handleNavigation('projects')}
                                    >
                                        Projects
                                    </CompactNavButton>
                                    <CompactNavButton
                                        active={location.pathname === '/team'}
                                        onClick={handleTeamNavigation}
                                    >
                                        Team
                                    </CompactNavButton>
                                    <CompactNavButton
                                        active={currentSection === 'contact'}
                                        onClick={() => handleNavigation('contact')}
                                    >
                                        Contact
                                    </CompactNavButton>
                                </div>
                            )}
                        </div>

                        {mobileMenuOpen && (scrolled || nearFooter) && (
                            <div className="absolute top-full left-0 right-0 mt-1.5 space-y-1.5 bg-gray-900 bg-opacity-95 rounded-lg p-2.5">
                                <MobileNavButton
                                    active={currentSection === 'projects' || location.pathname.includes('projects')}
                                    isTop={true}
                                    onClick={() => handleNavigation('projects')}
                                >
                                    Projects
                                </MobileNavButton>
                                <MobileNavButton
                                    active={currentSection === 'services' || location.pathname.includes('services')}
                                    isTop={true}
                                    onClick={() => handleNavigation('services')}
                                >
                                    Services
                                </MobileNavButton>
                                <MobileNavButton
                                    active={location.pathname === '/team'}
                                    isTop={true}
                                    onClick={handleTeamNavigation}
                                >
                                    Team
                                </MobileNavButton>
                                <MobileNavButton
                                    active={currentSection === 'contact'}
                                    isTop={true}
                                    onClick={() => handleNavigation('contact')}
                                >
                                    Contact
                                </MobileNavButton>
                            </div>
                        )}
                    </div>
                </nav>
            </>
        );
    }

    // Desktop View
    return (
        <>
            {/* Top Navbar (shown at top of page when not scrolled or near footer) */}
            {(!scrolled || nearFooter) && (
                <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent py-5">
                    <div className="container mx-auto px-6">
                        <div className="flex justify-between items-center">
                            <div className="md:hidden">
                                <button
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="p-2 rounded-md focus:outline-none text-white"
                                >
                                    {mobileMenuOpen ? (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    ) : (
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                        </svg>
                                    )}
                                </button>
                            </div>

                            <div className="hidden md:flex items-center justify-center w-full">
                                <div className="flex items-center space-x-10">
                                    <div className="flex space-x-7">
                                        <NavButton
                                            active={currentSection === 'projects' || location.pathname.includes('projects')}
                                            isTop={true}
                                            onClick={() => handleNavigation('projects')}
                                        >
                                            Projects
                                        </NavButton>
                                        <NavButton
                                            active={currentSection === 'services' || location.pathname.includes('services')}
                                            isTop={true}
                                            onClick={() => handleNavigation('services')}
                                        >
                                            Services
                                        </NavButton>
                                    </div>

                                    <div className="mx-4">
                                        <Link to="/">
                                            <img src={darkLogo} alt="Logo" className="h-11" />
                                        </Link>
                                    </div>

                                    <div className="flex space-x-7">
                                        <NavButton
                                            active={location.pathname === '/team'}
                                            isTop={true}
                                            onClick={handleTeamNavigation}
                                        >
                                            Team
                                        </NavButton>
                                        <NavButton
                                            active={currentSection === 'contact'}
                                            isTop={true}
                                            onClick={() => handleNavigation('contact')}
                                        >
                                            Contact
                                        </NavButton>
                                    </div>
                                </div>
                            </div>

                            {mobileMenuOpen && (
                                <div className="md:hidden absolute top-full left-0 right-0 mt-2 space-y-2 bg-gray-900 bg-opacity-95 rounded-lg p-4">
                                    <MobileNavButton
                                        active={currentSection === 'projects' || location.pathname.includes('projects')}
                                        isTop={true}
                                        onClick={() => handleNavigation('projects')}
                                    >
                                        Projects
                                    </MobileNavButton>
                                    <MobileNavButton
                                        active={currentSection === 'services' || location.pathname.includes('services')}
                                        isTop={true}
                                        onClick={() => handleNavigation('services')}
                                    >
                                        Services
                                    </MobileNavButton>
                                    <MobileNavButton
                                        active={location.pathname === '/team'}
                                        isTop={true}
                                        onClick={handleTeamNavigation}
                                    >
                                        Team
                                    </MobileNavButton>
                                    <MobileNavButton
                                        active={currentSection === 'contact'}
                                        isTop={true}
                                        onClick={() => handleNavigation('contact')}
                                    >
                                        Contact
                                    </MobileNavButton>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>
            )}

            {/* Floating Bottom Navbar (appears on scroll when not near footer) */}
            {scrolled && !nearFooter && (
                <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 bg-white shadow-lg py-2 px-6 rounded-full">
                    <div className="flex justify-center items-center">
                        <div className="hidden md:flex items-center space-x-5">
                            <CompactNavButton
                                active={currentSection === 'services' || location.pathname.includes('services')}
                                onClick={() => handleNavigation('services')}
                            >
                                Services
                            </CompactNavButton>
                            <CompactNavButton
                                active={currentSection === 'projects' || location.pathname.includes('projects')}
                                onClick={() => handleNavigation('projects')}
                            >
                                Projects
                            </CompactNavButton>
                            <CompactNavButton
                                active={location.pathname === '/team'}
                                onClick={handleTeamNavigation}
                            >
                                Team
                            </CompactNavButton>
                            <CompactNavButton
                                active={currentSection === 'contact'}
                                onClick={() => handleNavigation('contact')}
                            >
                                Contact
                            </CompactNavButton>
                        </div>

                        <div className="md:hidden">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="p-2 rounded-md focus:outline-none text-gray-800"
                            >
                                {mobileMenuOpen ? (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {mobileMenuOpen && (
                        <div className="md:hidden absolute bottom-full left-0 right-0 mb-2 space-y-2 bg-white rounded-lg p-4 shadow-lg">
                            <MobileCompactNavButton
                                active={currentSection === 'services' || location.pathname.includes('services')}
                                onClick={() => handleNavigation('services')}
                            >
                                Services
                            </MobileCompactNavButton>
                            <MobileCompactNavButton
                                active={currentSection === 'projects' || location.pathname.includes('projects')}
                                onClick={() => handleNavigation('projects')}
                            >
                                Projects
                            </MobileCompactNavButton>
                            <MobileCompactNavButton
                                active={location.pathname === '/team'}
                                onClick={handleTeamNavigation}
                            >
                                Team
                            </MobileCompactNavButton>
                            <MobileCompactNavButton
                                active={currentSection === 'contact'}
                                onClick={() => handleNavigation('contact')}
                            >
                                Contact
                            </MobileCompactNavButton>
                        </div>
                    )}
                </nav>
            )}
        </>
    );
};

// Updated button components with proper active states
const NavButton = ({ children, active, isTop, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`relative py-2 px-1 transition-colors duration-300 text-lg font-medium ${isTop ? "text-white hover:text-orange-300" : "text-gray-800 hover:text-orange-500"
                } ${active ? (isTop ? "text-orange-300" : "text-orange-500") : ""}`}
        >
            {children}
            <span className={`absolute left-0 bottom-0 w-0 h-1 transition-all duration-300 group-hover:w-full ${active ? "w-full" : ""
                } ${isTop ? "bg-orange-300" : "bg-orange-500"}`}></span>
        </button>
    );
};

const CompactNavButton = ({ children, active, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`relative py-1 px-2.5 transition-colors duration-300 text-xs font-medium ${active ? "text-orange-600" : "text-gray-700 hover:text-orange-500"
                }`}
        >
            {children}
            {active && (
                <span className="absolute left-1/2 bottom-0 w-3 h-0.5 bg-orange-600 rounded-full transform -translate-x-1/2"></span>
            )}
        </button>
    );
};

const MobileNavButton = ({ children, active, isTop, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left py-2 px-3 rounded-md transition-colors duration-300 text-sm font-medium ${isTop
                ? `text-white hover:bg-orange-900/30 ${active ? "text-orange-300" : ""}`
                : `text-gray-800 hover:bg-gray-100 ${active ? "text-orange-600" : ""}`
                }`}
        >
            {children}
        </button>
    );
};

const MobileCompactNavButton = ({ children, active, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left py-1.5 px-3 rounded-md transition-colors duration-300 text-xs font-medium ${active ? "text-orange-600 bg-orange-50" : "text-gray-700 hover:bg-gray-100"
                }`}
        >
            {children}
        </button>
    );
};

export default Navbar;