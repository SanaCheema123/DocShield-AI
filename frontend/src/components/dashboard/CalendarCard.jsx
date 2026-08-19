import styles from "./CalendarCard.module.css";

export default function CalendarCard() {

  const today = new Date();

  const month = today.toLocaleString("default", {
    month: "long",
  });

  const year = today.getFullYear();

  const day = today.getDate();

  const weekday = today.toLocaleString("default", {
    weekday: "long",
  });

  return (

    <div className={styles.card}>

      <h3>{month} {year}</h3>

      <div className={styles.days}>

        <div className={`${styles.day} ${styles.active}`}>

          <span>{weekday}</span>

          <strong>{day}</strong>

        </div>

      </div>

    </div>

  );

}