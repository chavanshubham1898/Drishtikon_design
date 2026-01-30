import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Team from "./components/team";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Services from "./components/Services";

import logo from "../src/assets/favicon-grapics.svg"

// Import your project components
import Grow from "./components/projects/Grow";
import SocialMedia from "./components/projects/SocialMedia";
import Urus from "./components/projects/Urus";
import Astra from "./components/projects/Astra";
import Cafe from "./components/projects/Cafe";
import Quil from "./components/projects/Quil";
import { Helmet } from "react-helmet-async";

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

const HomePage = () => {
  return (
    <>
      <Helmet>
        <link rel="icon" href={logo} alt="drishtikon" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <title>Drishtinkon | Logo & Graphics Design Services in Mumbai.</title>
        <meta
          property="og:title"
          content="Drishtikon | Logo & Graphics Design Services in Mumbai." />
        <meta
          property="og:description"
          content="Drishtikon Designs: Specialists in graphics, logos, websites, Android apps & 2D visuals. Creative solutions for your business success." />
        <meta property="og:image" content={logo} alt="drishtikon" />
        <meta property="og:url" content="https://drishtikondesigns.com/" />
        <meta property="og:site_name" content="Drishtikon" />
        <meta property="og:type" content="website" />
      </Helmet>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Team />
      <Contact />
    </>
  );
};

const App = () => {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 600,
      once: false,
      easing: 'ease',
    });
  }, []);

  return (
    <div className="bg-white text-gray-800">
      <Routes>
        <Route path="/" element={
          <MainLayout>
            <HomePage />
          </MainLayout>
        } />

        <Route path="/team" element={
          <MainLayout>
            <Team />
          </MainLayout>
        } />

        {/* Project routes */}
        <Route path="/projects/house-of-x" element={
          <MainLayout>
            <Astra />
          </MainLayout>
        } />

        <Route path="/projects/quil-golf" element={
          <MainLayout>
            <Quil />
          </MainLayout>
        } />

        <Route path="/projects/grow" element={
          <MainLayout>
            <Grow />
          </MainLayout>
        } />

        <Route path="/projects/social-media" element={
          <MainLayout>
            <SocialMedia />
          </MainLayout>
        } />

        <Route path="/projects/vintage-cafe" element={
          <MainLayout>
            <Cafe />
          </MainLayout>
        } />

        <Route path="/projects/urus" element={
          <MainLayout>
            <Urus />
          </MainLayout>
        } />
      </Routes>
    </div>
  );
};

export default App;
