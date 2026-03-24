import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import OurServices from "../components/OurServices";
import Whatwedo from "../components/Whatwedo";
import Whychooseus from "../components/Whychooseus";

const HomePage = () => {
  return (
    <div className="min-h-screen w-full bg-gray-50">
        <Hero/>
        <OurServices/>
        <Whatwedo />
        <Whychooseus/>
        <Footer/>
      
    </div>
  );
};

export default HomePage;