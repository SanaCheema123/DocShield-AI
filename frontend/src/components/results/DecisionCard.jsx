import styles from "./DecisionCard.module.css";

export default function DecisionCard({ analysis }) {

  return (

    <div className={styles.card}>

      <h2>Final Decision</h2>

      <h1>{analysis?.fraud_status}</h1>

      <p>

        Fraud Score: {analysis?.fraud_score}%

      </p>

    </div>

  );

}