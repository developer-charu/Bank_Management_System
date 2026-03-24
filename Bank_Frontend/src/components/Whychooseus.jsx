import React from "react";

const Whychooseus = () => {
  const keypoints = [
    {
      title: "Real-Time Transactions",
      desc: ["Instant money transfers", "Real-time balance updates", "Accurate financial records"],
    },
    
    {
        title: "Smart Financial Insights",
        desc: ["Spending analysis","Income vs expense charts","Monthly financial reports"
      ],
    },
    {
      title: "Easy-to-Use Dashboard",
      desc: ["Quick navigation","Simple account management","Mobile-friendly design"],
    },
    {
      title: "Multi-Account Management",
      desc: ["Savings & business accounts","Multiple bank account linking","Unified transaction history."],
    },
  ];

  return (
    <section className="w-full min-h-screen bg-[#1F4167] py-16 sm:py-24 px-6 sm:px-10 lg:px-20">
      
      <h2 className="text-2xl sm:text-4xl lg:text-5xl text-center font-bold text-[#FFB900] mb-16">
        WHY CHOOSE US?
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-12">
        {keypoints.map((k, i) => (
          <div 
            key={i} 
            className="bg-[#27507E] shadow-2xl p-10 sm:p-14 rounded-3xl hover:scale-[1.02] transition duration-300 flex flex-col justify-start items-start min-h-[250px]"
          >
            
            <h3 className="text-2xl sm:text-xl font-bold text-[#FFB900] mb-6">
              {k.title}
            </h3>

            <div className="text-lg sm:text-xl text-[#E3D5D5] w-full">
              {Array.isArray(k.desc) ? (
                <ul className="list-disc list-inside space-y-3">
                  {k.desc.map((item, index) => (
                    <li key={index} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="leading-relaxed">{k.desc}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Whychooseus;