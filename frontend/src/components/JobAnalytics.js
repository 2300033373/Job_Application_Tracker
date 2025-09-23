import { Pie } from "react-chartjs-2";

export default function JobAnalytics({ jobs }) {
  const statusCounts = jobs.reduce((acc, job) => {
    acc[job.status] = (acc[job.status] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: ["#3b82f6", "#f59e0b", "#10b981", "#ef4444"],
      },
    ],
  };

  return <Pie data={data} />;
}