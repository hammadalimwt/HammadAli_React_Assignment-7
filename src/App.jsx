import React from "react";
import DashboardLayout from "./components/DashboardLayout";
import DashboardCard from "./components/DashboardCard";

const App = () => {
  const cardsData = [
    {
      title: "Total Users",
      value: "1,204",
      description: "Active users this month",
      children: "↑ 12% from last month",
    },
    {
      title: "Total Projects",
      value: "24",
      description: "Completed projects",
      children: "4 in progress",
    },
    {
      title: "Revenue",
      value: "$3,200",
      description: "Total revenue",
      children: "Last 30 days revenue",
    },
    {
      title: "Active Sessions",
      value: "45",
      description: "Current active users",
      children: "Peak 62 yesterday",
    },
  ];

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardsData.map((card, index) => (
          <DashboardCard
            key={index}
            title={card.title}
            value={card.value}
            description={card.description}
          >
            {card.children}
          </DashboardCard>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default App;