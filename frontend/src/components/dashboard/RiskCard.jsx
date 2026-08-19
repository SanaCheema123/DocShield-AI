import styles from "./RiskCard.module.css";

export default function RiskCard({ data }) {

  return (

    <div className={styles.card}>

      <h3>Average Fraud Score</h3>

      <div className={styles.circle}>

        <span>{data.average_score}%</span>

      </div>

      <p>

        Average fraud score across analyzed documents.

      </p>

    </div>

  );

}