import styles from "./HistoryTable.module.css";

export default function HistoryTable({ documents =[]}) {
  return (
    <div className={styles.card}>
      <table>
        <thead>
          <tr>
            <th>Filename</th>
            <th>Document Type</th>
            <th>Risk Score</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {documents.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                style={{
                  textAlign: "center",
                  padding: "30px",
                }}
              >
                No documents found.
              </td>
            </tr>
          ) : (
            documents.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.filename}</td>

                <td>{doc.document_type}</td>

                <td>{doc.fraud_score}%</td>

                <td>
                  <span
                    className={`${styles.badge} ${
                      doc.fraud_status === "Verified"
                        ? styles.green
                        : doc.fraud_status === "Medium Risk"
                        ? styles.orange
                        : styles.red
                    }`}
                  >
                    {doc.fraud_status}
                  </span>
                </td>

                <td>
                  {doc.created_at
                    ? new Date(doc.created_at).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  <button
                    onClick={() =>
                      alert(
                        `Fraud Score: ${doc.fraud_score}%\n\nReason:\n${doc.fraud_reasons}`
                      )
                    }
                  >
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}