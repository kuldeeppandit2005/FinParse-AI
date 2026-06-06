import { useContext, useEffect, useState } from "react";
import StatisticsTable from "../ui/StatisticsTable";
import StatisticsPieChart from "../ui/StatisticsPieChart";
import { AppContext } from "../context/AppContext";

export default function Step5Statistics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { setCurrentStep } = useContext(AppContext);

  useEffect(() => {
    setCurrentStep(5);
  }, [setCurrentStep]);

  useEffect(() => {
    fetch("http://localhost:8000/statistics")
      .then((res) => res.json())
      .then((data) => {
        setStats(data.statistics);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="p-6">
        <h3 className="text-gray-600">Loading Statistics...</h3>
      </div>
    );

  if (error)
    return (
      <div className="p-6">
        <h3 className="text-red-600">Error: {error}</h3>
      </div>
    );

  if (!stats)
    return (
      <div className="p-6">
        <h3>No statistics found.</h3>
      </div>
    );

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-xl font-semibold">Statistics</h2>
      <StatisticsTable stats={stats} />

      <h2 className="text-xl font-semibold mt-6">Spending Breakdown</h2>
      <StatisticsPieChart stats={stats} />
    </div>
  );
}
