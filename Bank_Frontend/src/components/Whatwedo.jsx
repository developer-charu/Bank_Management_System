import React from "react";
import { assets } from "../assets/assets";

const Whatwedo = () => {
    return (
       <section className="w-full min-h-screen px-6 sm:px-10 lg:px-20 py-10 lg:py-16 ">
      
            <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row lg:mt-8 items-center gap-10">
      
              
              <div className="flex-1 text-center lg:text-left">
      
                <h1 className="text-3xl sm:text-3xl lg:text-4xl font-bold text-[#1F4167] leading-tight">
                  What We Do?
                </h1>
                
                <h2 className="text-xl sm:text-xl md:text-xl lg:text-2xl font-bold text-[#FFB900] leading-tight mt-4">
                    Simplifying Digital Banking for Everyone
                </h2>
      
                <p className="mt-4 text-[#9A9797] text-sm sm:text-md md:text-md lg:text-lg max-w-md mx-auto lg:mx-0"> 
                  We provide a modern bank management platform that helps users manage their finances efficiently and securely. 
                    <br /><br />Our system allows customers to control their bank accounts, monitor transactions, transfer funds,
                    and analyze their financial activities through a simple and intuitive dashboard.
                </p>
      
              </div>
      
              <div className="flex-1 flex justify-center">
      
                <img
                  src={assets.main}
                  alt="Bank Management"
                  className="lg:max-w-4xl md:max-w-3xl lg-min-h-screen sm:max-w-md  object-contain"
                />
      
              </div>
      
            </div>
      
          </section>
  )
};

export default Whatwedo;
