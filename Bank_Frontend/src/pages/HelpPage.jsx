import React, { useState } from "react";
import { FaSearch, FaChevronDown, FaRegEnvelope, FaPhoneAlt, FaUserPlus, FaShieldAlt, FaQuestionCircle, FaArrowRight } from "react-icons/fa";
import { IoWalletOutline } from "react-icons/io5";
import Footer from "../components/Footer";

const HelpPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How can I create an account?",
      answer: "Navigate to the 'Sign Up' page via the button in the navbar. You'll need to provide your full name, a valid email address, and a secure password. Once verified, your account is ready to use instantly."
    },
    {
      question: "How do I reset my password?",
      answer: "On the Sign In page, click 'Forgot Password'. Enter your registered email, and we'll send you a secure link to create a new password. For security, these links expire after 30 minutes."
    },
    {
      question: "Are my transactions secure?",
      answer: "Absolutely. We use industry-standard 256-bit SSL encryption and multi-factor authentication (MFA) to ensure that your financial data and personal information remain protected at all times."
    },
    {
      question: "Who can I contact for support?",
      answer: "Our dedicated support team is available 24/7. You can reach us via the contact cards below, or start a live chat within your user dashboard."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-[8vh]">
      {/* Hero Section */}
      <div className="bg-[#1F4167] py-16 md:py-20 px-4 text-center text-white relative overflow-hidden">
        {/* Subtle decorative circle */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#FFB900] rounded-full opacity-5"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Support Center</h1>
          <p className="text-gray-300 text-lg mb-8">
            How can we help you manage your FINBANK account today?
          </p>
          
          <div className="max-w-xl mx-auto relative bg-white rounded-lg">
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search for answers..." 
              className="w-full py-4 pl-14 pr-6 rounded-xl hover:bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FFB900] shadow-xl border-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto py-16 px-4">
        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: <FaUserPlus size={28} />, title: "Account Opening", desc: "Steps to verify your identity and get started." },
            { icon: <FaShieldAlt size={28} />, title: "Privacy & Security", desc: "Keep your funds safe with two-factor authentication." },
            { icon: <IoWalletOutline size={28} />, title: "Cards & Payments", desc: "Managing your digital wallet and card transactions." },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:border-[#FFB900] transition-all group">
              <div className="text-[#FFB900] mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1F4167] mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{item.desc}</p>
              <button className="flex items-center text-sm font-semibold text-[#1F4167] hover:underline">
                View Articles <FaArrowRight className="ml-2 text-xs" />
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <div className="flex items-center gap-3 justify-center mb-10">
            <FaQuestionCircle className="text-[#FFB900]" size={24} />
            <h2 className="text-3xl font-bold text-[#1F4167]">Common Questions</h2>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button 
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className={`font-semibold ${openIndex === index ? 'text-[#FFB900]' : 'text-[#1F4167]'}`}>
                    {faq.question}
                  </span>
                  <FaChevronDown 
                    className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#FFB900]' : 'text-gray-400'}`} 
                    size={14} 
                  />
                </button>
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    openIndex === index ? 'max-h-40 p-5 pt-0 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-600 border-t pt-4 text-[15px]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Banner */}
        <div className="bg-[#1F4167] rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between text-white border-r-8 border-[#FFB900]">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Need direct support?</h2>
            <p className="text-gray-300">Our team is available to help you with any issues.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a href="mailto:support@bankms.com" className="flex items-center justify-center gap-3 bg-[#FFB900] text-[#1F4167] px-8 py-3 rounded-lg font-bold hover:bg-amber-400 transition-colors active:scale-95">
              <FaRegEnvelope size={18} /> Email Support
            </a>
            <a href="tel:+1234567890" className="flex items-center justify-center gap-3 bg-white/10 border border-white/20 px-8 py-3 rounded-lg font-bold hover:bg-white/20 transition-colors active:scale-95">
              <FaPhoneAlt size={16} /> +1 234 567 890
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpPage;