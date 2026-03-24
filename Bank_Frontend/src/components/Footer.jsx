import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-500 py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          <div className="md:col-span-5 flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3">
              <img 
                className="w-10 h-10 md:w-12 md:h-12 object-contain" 
                src={assets.banklogo} 
                alt="Logo" 
              />
              <h1 className="font-bold text-xl md:text-2xl text-[#1F4167] tracking-tight">
                FINBANK
              </h1>
            </div>
            <p className="mt-4 text-sm text-gray-400 max-w-xs text-center md:text-left">
              Your trusted partner in modern digital banking and financial management.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-center md:items-start">
            <h4 className="text-lg font-bold text-[#FFB900] mb-5">Quick Links</h4>
            <ul className="space-y-3 text-center md:text-left">
              <li><a href="/dashboard" className="hover:text-[#1F4167] transition-colors text-[#9A9797] font-semibold">Dashboard</a></li>
              <li><a href="/accounts" className="hover:text-[#1F4167] transition-colors text-[#9A9797] font-semibold">Accounts</a></li>
              <li><a href="/transactions" className="hover:text-[#1F4167] transition-colors text-[#9A9797]  font-semibold">Transactions</a></li>
              <li><a href="/contact" className="hover:text-[#1F4167] transition-colors text-[#9A9797]  font-semibold">Contact Us</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-start lg:pl-8">
            <h4 className="text-lg font-bold text-[#FFB900] mb-5">Contact</h4>
            <div className="space-y-3 text-center md:text-left text-sm sm:text-base">
              <p><span className="font-medium text-[#9A9797]">Email:</span> support@bankms.com</p>
              <p><span className="font-medium text-[#9A9797]">Phone:</span> +1 234 567 890</p>
              <p className="max-w-[200px]"><span className="font-medium text-[#9A9797]">Address:</span> 123 Finance St, Money City, USA</p>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-100 mt-12 pt-8 text-center text-gray-400 text-xs sm:text-sm">
          &copy; {new Date().getFullYear()} FINBANK Management System. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;