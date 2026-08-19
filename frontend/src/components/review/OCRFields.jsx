import styles from "./OCRFields.module.css";

export default function OCRFields({ document }) {

  if (!document) return null;

  return (
    <div className={styles.card}>

      <h2>Extracted OCR Text</h2>

      <textarea
        readOnly
        value={document.extracted_text}
        style={{
          width: "100%",
          height: "300px",
          padding: "15px"
        }}
      />

    </div>
  );
}