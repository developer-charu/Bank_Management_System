import React from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { useAuthContext } from "../context/AuthContext";

ChartJS.register(ArcElement, Tooltip, Legend);

const AccDistribution = () => {

  const { accountData, linkedAccounts } = useAuthContext()

  const savingsCount = accountData?.filter(acc => acc.accountType === "SAVINGS").length;

  const currentCount = accountData?.filter(acc => acc.accountType === "CURRENT").length;

  const linkedCount = linkedAccounts?.length;

    const data = {
    labels: ["Savings", "Current", "Linked"],
    datasets: [
      {
        data: [savingsCount, currentCount, linkedCount],
        backgroundColor: [
         "#FFB900", "#1F4167", "#94a3b8" 
        ],
        borderWidth: 0,
        cutout: "70%" 
      }
    ]
  };

  const options = {
    plugins: {
      legend: {
        position: "bottom"
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            let total = context.dataset.data.reduce((a, b) => a + b, 0);
            let value = context.raw;
            let percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: ${value} (${percentage}%)`;
            }
        }
      }
    }
  };

    return (
         <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-sm mx-auto">

      <h2 className="text-lg font-semibold text-center mb-4">
        Account Distribution
      </h2>

      <div className="w-full flex justify-center items-center">
        <div className="w-[250px] h-[250px]">
        <Doughnut data={data} options={options} />
        </div>
        </div>

    </div>
    );
};

export default AccDistribution;