import { NavLink } from "react-router-dom";
import {
  DashboardRounded,
  UploadFileRounded,
  HistoryRounded,
  AnalyticsRounded,
  FactCheckRounded,
  SettingsRounded,
  HelpOutlineRounded,
  ShieldRounded,
} from "@mui/icons-material";

import { motion } from "framer-motion";
import styles from "./Sidebar.module.css";

const menuItems = [
  {
    title: "Dashboard",
    icon: <DashboardRounded />,
    path: "/",
  },
  {
    title: "Verify Document",
    icon: <UploadFileRounded />,
    path: "/verify",
  },
  {
    title: "History",
    icon: <HistoryRounded />,
    path: "/history",
  },
  {
    title: "Analytics",
    icon: <AnalyticsRounded />,
    path: "/analytics",
  },
  {
    title: "Manual Review",
    icon: <FactCheckRounded />,
    path: "/review",
  },
  {
    title: "Settings",
    icon: <SettingsRounded />,
    path: "/settings",
  },
];

export default function Sidebar() {
  return (
    <motion.aside
      className={styles.sidebar}
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Logo */}

      <div className={styles.logoSection}>
        <div className={styles.logoIcon}>
          <ShieldRounded />
        </div>

        <div>
          <h2>DocShield</h2>
          <p>AI Document Intelligence</p>
        </div>
      </div>

      {/* Navigation */}

      <nav className={styles.navigation}>
        {menuItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.08,
            }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? `${styles.menuItem} ${styles.active}`
                  : styles.menuItem
              }
            >
              {item.icon}
              <span>{item.title}</span>
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Bottom Section */}

      <div className={styles.bottomSection}>
        <button className={styles.helpButton}>
          <HelpOutlineRounded />
          Help & Documentation
        </button>
      </div>
    </motion.aside>
  );
}