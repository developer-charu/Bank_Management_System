import React from "react";
import Footer from "../components/Footer";
import { assets } from "../assets/assets";
import { FaUserShield, FaClock, FaThumbsUp, FaRocket, FaEye, FaHeart } from "react-icons/fa";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white pt-[8vh]">
      {/* Introduction Section */}
      <section className="w-full px-6 sm:px-10 lg:px-20 py-16 lg:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Text Section */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-block px-4 py-1.5 mb-4 text-sm font-bold tracking-wider text-[#1F4167] uppercase bg-amber-100 rounded-full">
              Who We Are
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1F4167] leading-tight mb-6">
              About <span className="text-[#FFB900]">Us</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-semibold text-slate-700 leading-relaxed mb-6">
              Simplifying Digital Banking for Everyone
            </h2>

            <p className="text-[#64748b] text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We provide a modern bank management platform that helps users manage their finances efficiently and securely. 
              <br /><br />
              Our system allows customers to take full control of their financial life, monitor real-time transactions, 
              and analyze spending habits through a simple, intuitive dashboard designed for the modern world.
            </p>
          </div>

          {/* Image Section */}
          <div className="flex-1 w-full max-w-2xl">
            <div className="relative">
              {/* Decorative background shape */}
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-[#FFB900] rounded-2xl -z-10 hidden lg:block"></div>
              <img
                src={assets.about}
                alt="Digital Banking Interface"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-[#1F4167] py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center text-white group">
            <div className="mb-4 p-4 bg-white/10 rounded-full group-hover:bg-[#FFB900] transition-colors duration-300">
              <FaThumbsUp className="text-3xl" />
            </div>
            <p className="text-2xl font-bold">Best Services</p>
            <p className="text-blue-200 text-sm mt-1">Premium banking solutions</p>
          </div>
          
          <div className="flex flex-col items-center text-center text-white group">
            <div className="mb-4 p-4 bg-white/10 rounded-full group-hover:bg-[#FFB900] transition-colors duration-300">
              <FaUserShield className="text-3xl" />
            </div>
            <p className="text-2xl font-bold">User Friendly</p>
            <p className="text-blue-200 text-sm mt-1">Design built for you</p>
          </div>
          
          <div className="flex flex-col items-center text-center text-white group">
            <div className="mb-4 p-4 bg-white/10 rounded-full group-hover:bg-[#FFB900] transition-colors duration-300">
              <FaClock className="text-3xl" />
            </div>
            <p className="text-2xl font-bold">24/7 Access</p>
            <p className="text-blue-200 text-sm mt-1">Available anytime, anywhere</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full px-6 sm:px-10 lg:px-20 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F4167]">Our Foundation</h2>
            <div className="h-1.5 w-20 bg-[#FFB900] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {/* Card 1 */}
            <div className="bg-white p-10 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 hover:border-[#FFB900] hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center text-[#FFB900] mb-6">
                <FaRocket size={28} />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#1F4167]">Our Mission</h2>
              <p className="text-slate-500 leading-relaxed">
                To empower individuals and businesses by providing accessible, cutting-edge banking services and expert financial guidance.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 hover:border-[#FFB900] hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-[#1F4167] mb-6">
                <FaEye size={28} />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#1F4167]">Our Vision</h2>
              <p className="text-slate-500 leading-relaxed">
                To be the most trusted global financial partner, fostering sustainable growth and total security for every customer we serve.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-10 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 hover:border-[#FFB900] hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mb-6">
                <FaHeart size={28} />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[#1F4167]">Our Values</h2>
              <p className="text-slate-500 leading-relaxed">
                Integrity, bold innovation, and a relentless focus on customer-centric service are the core pillars of our bank.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;