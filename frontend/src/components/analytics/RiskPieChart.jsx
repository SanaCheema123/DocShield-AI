import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#ECECEC",
  "#A9A9A9",
  "#2F2F2F",
];

export default function RiskPieChart({ documents }) {

  const data = [

    {
      name: "Verified",
      value: documents.filter(
        d => d.fraud_status === "Verified"
      ).length,
    },

    {
      name: "Medium",
      value: documents.filter(
        d => d.fraud_status === "Medium Risk"
      ).length,
    },

    {
      name: "High",
      value: documents.filter(
        d => d.fraud_status === "High Risk"
      ).length,
    },

  ];

  return (

    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,.05)",
        height: "420px",
      }}
    >

      <h2>Risk Distribution</h2>

      <ResponsiveContainer width="100%" height="90%">

        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={120}
            label
          >

            {data.map((item, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
              />

            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );

}