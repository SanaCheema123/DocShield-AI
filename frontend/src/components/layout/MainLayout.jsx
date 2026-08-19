import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import styles from "./MainLayout.module.css";

export default function MainLayout({ children }) {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.main}>
        <Navbar />

        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}