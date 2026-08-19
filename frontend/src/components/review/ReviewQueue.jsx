import styles from "./ReviewQueue.module.css";

export default function ReviewQueue({
  documents,
  onSelect,
}) {
  return (
    <div className={styles.card}>
      <h2>Documents Awaiting Manual Review</h2>

      <table>
        <thead>
          <tr>
            <th>Filename</th>
            <th>Risk</th>
            <th>Status</th>
            <th>Reviewer</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {documents.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                style={{
                  textAlign: "center",
                  padding: "25px",
                }}
              >
                No documents require manual review.
              </td>
            </tr>
          ) : (
            documents.map((doc) => (
              <tr key={doc.id}>
                <td>{doc.filename}</td>

                <td>{doc.fraud_score}%</td>

                <td>
                  <span className={styles.badge}>
                    {doc.fraud_status}
                  </span>
                </td>

                <td>AI Queue</td>

                <td>
                  <button
                    onClick={() => onSelect(doc)}
                  >
                    Review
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