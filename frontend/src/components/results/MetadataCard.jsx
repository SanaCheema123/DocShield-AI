import styles from "./MetadataCard.module.css";

export default function MetadataCard({ analysis }) {

  return (

    <div className={styles.card}>

      <h2>Metadata</h2>

      <ul>

        <li>Document Type : {analysis?.document_type}</li>

        <li>Status : {analysis?.status}</li>

        <li>Fraud Score : {analysis?.fraud_score}%</li>

      </ul>

    </div>

  );

}