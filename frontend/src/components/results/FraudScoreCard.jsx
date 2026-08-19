import styles from "./FraudScoreCard.module.css";

export default function FraudScoreCard({ analysis }) {

  return (

    <div className={styles.card}>

      <h2>Fraud Score</h2>

      <h1>{analysis?.fraud_score}%</h1>

      <p>{analysis?.fraud_status}</p>

    </div>

  );

}