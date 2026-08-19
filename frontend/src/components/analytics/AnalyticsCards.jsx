import StatCard from "../dashboard/StatCard";
import styles from "./AnalyticsCards.module.css";

export default function AnalyticsCards({ documents }) {

  const total = documents.length;

  const verified = documents.filter(
    d => d.fraud_status === "Verified"
  ).length;

  const medium = documents.filter(
    d => d.fraud_status === "Medium Risk"
  ).length;

  const high = documents.filter(
    d => d.fraud_status === "High Risk"
  ).length;

  const avg =
    total === 0
      ? 0
      : (
          documents.reduce(
            (sum, doc) => sum + doc.fraud_score,
            0
          ) / total
        ).toFixed(1);

  return (

    <div className={styles.grid}>

      <StatCard
        title="Total Documents"
        value={total}
        subtitle="Uploaded"
      />

      <StatCard
        title="Verified"
        value={verified}
        subtitle="Safe Documents"
      />

      <StatCard
        dark
        title="Average Risk"
        value={`${avg}%`}
        subtitle="Overall"
      />

      <StatCard
        title="Manual Reviews"
        value={medium + high}
        subtitle="Pending"
      />

    </div>

  );

}