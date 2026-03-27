import React from "react";

const DashboardCard = ({ title, value, description, children }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 transition-transform hover:scale-105 hover:shadow-lg">
      <h3 className="text-lg font-medium text-gray-600">{title}</h3>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
      <div className="mt-4 text-sm text-gray-600 border-t pt-3">{children}</div>
    </div>
  );
};

export default DashboardCard;