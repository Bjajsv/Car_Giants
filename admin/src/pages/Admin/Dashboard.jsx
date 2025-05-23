import { useEffect, useState, useContext } from "react";
import CountUp from "react-countup";
import axios from "axios";
import { AdminContext } from '../../context/AdminContext';

const Dashboard = () => {
  const [data, setData] = useState({
    todayInspections: 0,
    totalInspections: 0,
    totalQuotationValue: 0,
    totalClients: 0,
  });
  const { aToken, backendUrl } = useContext(AdminContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [inspectionsToday, allInspections, quotations, clients] = await Promise.all([
          axios.get(`${backendUrl}/api/admin/get-today-inspections`),
          axios.get(`${backendUrl}/api/admin/get-inspections`),
          axios.get(`${backendUrl}/api/admin/get-quotations`),
          axios.get(`${backendUrl}/api/admin/get-clients`),
        ]);

        const totalQuotationValue = quotations.data.quotations.reduce(
          (sum, q) => sum + (q.total || 0),
          0
        );

        setData({
          todayInspections: inspectionsToday.data.length,
          totalInspections: allInspections.data.inspections.length,
          totalQuotationValue,
          totalClients: clients.data.clients.length,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      }
    };

    fetchData();
  }, []);

  const cards = [
    {
      title: "Today's Inspections",
      value: data.todayInspections,
      bg: "bg-white",
    },
    {
      title: "Total Inspections",
      value: data.totalInspections,
      bg: "bg-white",
    },
    {
      title: "Total Quotation Value",
      value: `KES ${data.totalQuotationValue.toLocaleString()}`,
      raw: data.totalQuotationValue,
      bg: "bg-white",
    },
    {
      title: "Total Clients",
      value: data.totalClients,
      bg: "bg-white",
    },
  ];

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`rounded-2xl shadow-md p-6 border ${card.bg} flex flex-col justify-center items-start`}
        >
          <h4 className="text-sm text-gray-500 mb-2">{card.title}</h4>
          <div className="text-2xl font-bold text-gray-800">
            <CountUp
              end={card.raw !== undefined ? card.raw : card.value}
              duration={1.5}
              separator=","
              prefix={card.title === "Total Quotation Value" ? "KES " : ""}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
