import React from "react";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <section className="w-full min-h-screen px-6 sm:px-10 lg:px-20 py-10 lg:py-16 ">

      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row lg:mt-8 items-center gap-10">


        <div className="flex-1 text-center lg:text-left">

          <h1 className="text-3xl sm:text-3xl lg:text-4xl font-bold text-[#1F4167] leading-tight">
            MODERN BANK MANAGEMENT
            <br />
            MADE SIMPLE
          </h1>

          <p className="mt-4 text-[#9A9797] text-sm sm:text-base lg:text-lg max-w-md mx-auto lg:mx-0"> 
            Manage accounts, track transactions, analyze spending and transfer
            money securely with our smart banking system.
          </p>
        
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

            <button className="bg-[#1F4167] text-white font-semibold px-6 py-3 rounded-lg hover:bg-amber-400 transition">
              Open Account
            </button>

            <button className="border border-[#1F4167] text-[#1F4167] font-semibold px-6 py-3 rounded-lg hover:bg-amber-400 hover:text-white hover:border-transparent transition">
              View More
            </button>

          </div>

        </div>
        
        <div className="flex-1 flex justify-center">

          <img
            src={assets.hero}
            alt="Bank Management"
            className="w-full  max-w-xs sm:max-w-md lg:max-w-lg object-contain"
          />

        </div>

      </div>

    </section>
  );
};

export default Hero;