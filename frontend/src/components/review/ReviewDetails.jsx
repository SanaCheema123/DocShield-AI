import styles from "./ReviewDetails.module.css";

export default function ReviewDetails({ document }) {
  if (!document) {
    return (
      <div className={styles.card}>
        <h2>No Document Selected</h2>

        <p>
          Select a document from the review queue to inspect it.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h2>Document Details</h2>

      <p>
        <strong>Filename:</strong> {document.filename}
      </p>

      <p>
        <strong>Document Type:</strong>{" "}
        {document.document_type}
      </p>

      <p>
        <strong>Fraud Score:</strong>{" "}
        {document.fraud_score}%
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {document.fraud_status}
      </p>

      <p>
        <strong>Reasons:</strong>
      </p>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          background: "#f7f7f7",
          padding: "12px",
          borderRadius: "10px",
        }}
      >
        {document.fraud_reasons}
      </pre>
    </div>
  );
}