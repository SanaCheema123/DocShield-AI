import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import styles from "./DashboardChart.module.css";

export default function DashboardChart({ data }) {

  const chartData = [
    { name: "Verified", value: data.verified },
    { name: "Medium", value: data.medium_risk },
    { name: "High", value: data.high_risk },
  ];

  return (

    <div className={styles.card}>

      <div className={styles.header}>
        <div>
          <h2>Fraud Detection Summary</h2>
          <p>Current Database Statistics</p>
        </div>
      </div>

      <div className={styles.chart}>

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={chartData}>

            <CartesianGrid
              vertical={false}
              stroke="#ececec"
            />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="value"
              fill="#2f2f2f"
              radius={[10,10,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}