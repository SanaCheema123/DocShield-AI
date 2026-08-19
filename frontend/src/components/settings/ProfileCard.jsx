import styles from "./ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <h2>Profile</h2>

      <div className={styles.grid}>

        <div>
          <label>Full Name</label>
          <input defaultValue="Administrator" />
        </div>

        <div>
          <label>Email</label>
          <input defaultValue="admin@docshield.ai" />
        </div>

      </div>

    </div>
  );
}