import { useState } from "react";
import styles from "./ReviewerNotes.module.css";

export default function ReviewerNotes() {

  const [notes, setNotes] = useState("");

  return (

    <div className={styles.card}>

      <h2>Reviewer Notes</h2>

      <textarea
        placeholder="Write your review comments here..."
        value={notes}
        onChange={(e)=>setNotes(e.target.value)}
      />

    </div>

  );

}