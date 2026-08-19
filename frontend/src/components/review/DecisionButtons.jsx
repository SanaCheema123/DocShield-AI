import styles from "./DecisionButtons.module.css";

export default function DecisionButtons({ document }) {

  if (!document) return null;

  function approve() {
    alert("Document Approved");
  }

  function reject() {
    alert("Document Rejected");
  }

  function suspicious() {
    alert("Marked for Manual Review");
  }

  return (

    <div className={styles.card}>

      <h2>Final Decision</h2>

      <div className={styles.buttons}>

        <button
          className={styles.approve}
          onClick={approve}
        >
          Approve
        </button>

        <button
          className={styles.reject}
          onClick={reject}
        >
          Reject
        </button>

        <button
          className={styles.review}
          onClick={suspicious}
        >
          Mark Suspicious
        </button>

      </div>

    </div>

  );
}