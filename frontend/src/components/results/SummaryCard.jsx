import styles from "./SummaryCard.module.css";

export default function SummaryCard({ analysis }) {

  return (

    <div className={styles.card}>

      <h2>AI Summary</h2>

      <ul>

        {analysis?.fraud_reasons
          ?.split("\n")
          .map((reason, index) => (

            <li key={index}>{reason}</li>

          ))}

      </ul>

    </div>

  );

}