import React from "react";
import { assets } from "../assets/assets";

const OurServices = () => {

  const services = [
    {
      title: "Secure Money Transfers",
      desc: "Quick fund transfers. Send and receive money instantly with advanced security and verification systems.",
      image: assets.security
    },
    {
      title: "Account Management",
      desc: "View balances, track account activity, and control your finances with a simple dashboard.",
      image: assets.account
    },
    {
      title: "Easy Bill Payments",
      desc: "Mobile recharge, scheduled payments. Pay bills quickly without leaving your dashboard.",
      image: assets.billpay
    }
  ];

  return (
    <section className="w-full lg:h-screen py-14 sm:py-16 lg:py-20 bg-[#1F4167] px-6 sm:px-10 lg:px-20">

      <h2 className="text-2xl sm:text-3xl lg:text-4xl text-center font-bold text-[#FFB900]">
        OUR SERVICES
      </h2>

      <h3 className="text-md sm:text-md text-center font-normal text-[#E3D5D5] mt-2 max-w-2xl mx-auto">
        Manage your finances easily with secure, fast, and intelligent banking tools designed for modern users.
      </h3>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

        {services.map((s, i) => (
         <div key={i} className={`shadow-xl p-8 sm:p-10 rounded-2xl text-center hover:scale-105 transition duration-300 flex flex-col justify-center items-center 
            min-h-[350px] lg:min-h-[400px] ${i === 1 ? "bg-white text-[#1F4167]" : "bg-[#27507E] "}`}>

            <img src={s.image} alt={s.title} className="w-24 sm:w-32 mb-8 object-contain" />

            <h3 className={`text-xl sm:text-2xl font-bold ${i === 1 ? "text-[#1F4167]" : "text-[#FFB900]"}`}>
                {s.title}
            </h3>

            <p className={`mt-4 text-base sm:text-lg leading-relaxed ${i === 1 ? "text-[#9A9797]" : "text-[#E3D5D5]"}`}>
                {s.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default OurServices;