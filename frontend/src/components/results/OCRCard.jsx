import styles from "./OCRCard.module.css";

export default function OCRCard({ analysis }) {

  return (

    <div className={styles.card}>

      <h2>OCR Extraction</h2>

      <textarea
        readOnly
        value={analysis?.extracted_text || "No text extracted."}
      />

    </div>

  );

}