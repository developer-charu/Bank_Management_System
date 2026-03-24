import React from "react";
import { useAuthContext } from "../../context/AuthContext";
import { assets } from "../../assets/assets";

const TotalUserCard = () => {
  const { adminUser } = useAuthContext();

  return (
    <div className=" flex items-center justify-between">

      {/* Left Content */}
      <div>
        <h2 className="text-sm sm:text-base font-medium text-gray-500">
          Total Users
        </h2>

        <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-2">
          {adminUser?.user?.length || "Loading"}
        </p>
      </div>

      {/* Right Image */}
      <div className="flex-shrink-0">
        <img
          src={assets.user}
          alt="user"
          className="w-12 sm:w-16 md:w-20 object-contain"
        />
      </div>

    </div>
  );
};

export default TotalUserCard;