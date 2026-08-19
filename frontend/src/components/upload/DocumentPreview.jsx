import { DeleteOutlineRounded } from "@mui/icons-material";
import styles from "./DocumentPreview.module.css";

export default function DocumentPreview({ file, onRemove }) {
  if (!file) return null;

  const previewUrl = URL.createObjectURL(file);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2>Document Preview</h2>

        <button onClick={onRemove}>
          <DeleteOutlineRounded />
        </button>
      </div>

      <div className={styles.previewContainer}>
        {file.type.includes("image") ? (
          <img
            src={previewUrl}
            alt="preview"
            className={styles.image}
          />
        ) : (
          <div className={styles.pdf}>
            📄 PDF Preview
          </div>
        )}
      </div>

      <div className={styles.info}>
        <p><strong>Name:</strong> {file.name}</p>
        <p>
          <strong>Size:</strong>{" "}
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
        <p><strong>Type:</strong> {file.type}</p>
      </div>
    </div>
  );
}