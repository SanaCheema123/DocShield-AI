import { motion } from "framer-motion";
import styles from "./AnalyzeCard.module.css";

export default function AnalyzeCard({
  file,
  onAnalyze,
  loading,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={styles.card}
    >
      <h2>AI Analysis</h2>

      <p>
        Run OCR, metadata inspection, document classification,
        tampering detection, and fraud scoring.
      </p>

      <button
        disabled={!file || loading}
        onClick={onAnalyze}
      >
        {loading ? "Analyzing..." : "Analyze Document"}
      </button>
    </motion.div>
  );
}