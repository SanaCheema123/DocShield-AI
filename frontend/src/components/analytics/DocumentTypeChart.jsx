import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function DocumentTypeChart({ documents }) {

  const counts = {};

  documents.forEach(doc => {

    counts[doc.document_type] =
      (counts[doc.document_type] || 0) + 1;

  });

  const data = Object.keys(counts).map(key => ({

    name: key,

    value: counts[key]

  }));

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

      <h2>Document Types</h2>

      <ResponsiveContainer width="100%" height="90%">

        <BarChart data={data}>

          <XAxis dataKey="name"/>

          <YAxis/>

          <Tooltip/>

          <Bar
            dataKey="value"
            fill="#5A5A5A"
            radius={[8,8,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}