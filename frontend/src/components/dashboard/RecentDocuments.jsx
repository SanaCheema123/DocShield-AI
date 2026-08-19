import styles from "./RecentDocuments.module.css";

export default function RecentDocuments({ documents }) {

  return (

    <div className={styles.card}>

      <div className={styles.header}>

        <h2>Recent Verifications</h2>

      </div>

      <table className={styles.table}>

        <thead>

          <tr>

            <th>Document</th>

            <th>Type</th>

            <th>Fraud Score</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {documents.map((doc) => (

            <tr key={doc.id}>

              <td>{doc.filename}</td>

              <td>{doc.document_type}</td>

              <td>{doc.fraud_score}%</td>

              <td>{doc.fraud_status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}