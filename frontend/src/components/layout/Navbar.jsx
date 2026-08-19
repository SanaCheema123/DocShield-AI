import styles from "./Navbar.module.css";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useLocation } from "react-router-dom";

const titles = {
  "/": "Dashboard",
  "/verify": "Verify Document",
  "/history": "Verification History",
  "/analytics": "Analytics",
  "/review": "Manual Review",
  "/settings": "Settings",
};

export default function Navbar() {
  const location = useLocation();

  return (
    <header className={styles.navbar}>
      <h2>{titles[location.pathname] || "DocShield AI"}</h2>

      <div className={styles.rightSection}>
        <div className={styles.searchBox}>
          <SearchRoundedIcon />
          <input type="text" placeholder="Search..." />
        </div>

        <button className={styles.notification}>
          <NotificationsNoneRoundedIcon />
        </button>

        <img
          src="https://ui-avatars.com/api/?name=Admin&background=2f2f2f&color=fff"
          alt="profile"
          className={styles.profile}
        />
      </div>
    </header>
  );
}