import { motion } from "framer-motion";
import styles from "./StatCard.module.css";

export default function StatCard({
  title,
  value,
  subtitle,
  dark = false,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
      }}
      transition={{ duration: 0.25 }}
      className={`${styles.card} ${dark ? styles.dark : ""}`}
    >
      <p>{title}</p>

      <h2>{value}</h2>

      <span>{subtitle}</span>
    </motion.div>
  );
}