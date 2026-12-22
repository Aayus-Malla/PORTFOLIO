"use client";

import Navbar from "./Navbar";
import HomePage from "./HomePage";
import Work from "./Work";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Skills from "./Skills";
import Education from "./Education";

export default function MainFrame() {
  return (
    <>
      <Navbar />

      <div id="home" className="scroll-mt-20">
        <HomePage />
      </div>

      <div id="work" className="scroll-mt-20">
        <Work />
      </div>

      <div id="about" className="scroll-mt-20">
        <About />
      </div>

      <Skills />

      <Education />

      <div id="contact" className="scroll-mt-20">
        <Contact />
      </div>

      <Footer />
    </>
  );
}