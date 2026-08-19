import styles from "./UploadHeader.module.css";

export default function UploadHeader() {
  return (
    <div className={styles.header}>
      <div>
        <h1>Verify Document</h1>
        <p>
          Upload invoices, receipts, certificates, forms, IDs, or financial
          documents for AI-powered forgery detection.
        </p>
      </div>
    </div>
  );
}