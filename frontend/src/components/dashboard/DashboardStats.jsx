import styles from "./DashboardStats.module.css";
import StatCard from "./StatCard";

export default function DashboardStats({ data }) {
  return (
    <div className={styles.grid}>

      <StatCard
        dark
        title="Documents Verified"
        value={data.verified}
        subtitle="Verified Documents"
      />

      <StatCard
        title="Documents Analyzed"
        value={data.total_documents}
        subtitle="Total Uploaded"
      />

      <StatCard
        title="High Risk"
        value={data.high_risk}
        subtitle="Require Attention"
      />

      <StatCard
        title="Medium Risk"
        value={data.medium_risk}
        subtitle="Need Review"
      />

    </div>
  );
}