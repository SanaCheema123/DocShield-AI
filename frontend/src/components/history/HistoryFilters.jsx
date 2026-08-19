import styles from "./HistoryFilters.module.css";

export default function HistoryFilters() {
  return (
    <div className={styles.container}>

      <input
        placeholder="Search documents..."
      />

      <select>
        <option>All Status</option>
        <option>Verified</option>
        <option>Suspicious</option>
        <option>High Risk</option>
      </select>

      <select>
        <option>Newest First</option>
        <option>Oldest First</option>
        <option>Highest Risk</option>
        <option>Lowest Risk</option>
      </select>

    </div>
  );
}