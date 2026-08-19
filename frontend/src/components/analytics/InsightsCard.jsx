export default function InsightsCard({ documents }) {

  const total = documents.length;

  const high = documents.filter(
    d => d.fraud_status === "High Risk"
  ).length;

  const medium = documents.filter(
    d => d.fraud_status === "Medium Risk"
  ).length;

  const verified = documents.filter(
    d => d.fraud_status === "Verified"
  ).length;

  return (

    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,.05)",
      }}
    >

      <h2>AI Insights</h2>

      <ul
        style={{
          marginTop: "20px",
          lineHeight: "2",
        }}
      >

        <li>Total analyzed documents: {total}</li>

        <li>Verified documents: {verified}</li>

        <li>Medium Risk: {medium}</li>

        <li>High Risk: {high}</li>

      </ul>

    </div>

  );

}