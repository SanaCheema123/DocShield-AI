import styles from "./TamperedViewer.module.css";

export default function TamperedViewer({ file }) {

  if (!file) return null;

  const image = URL.createObjectURL(file);

  return (

    <div className={styles.card}>

      <h2>AI Tampering Localization</h2>

      <p>
        Highlighted regions represent areas that require manual inspection.
      </p>

      <div className={styles.viewer}>

        <img
          src={image}
          alt=""
          className={styles.image}
        />

        <div
          className={`${styles.box} ${styles.box1}`}
        />

        <div
          className={`${styles.box} ${styles.box2}`}
        />

        <div
          className={`${styles.box} ${styles.box3}`}
        />

      </div>

    </div>

  );

}