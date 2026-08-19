import { useEffect, useState } from "react";

import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardChart from "../../components/dashboard/DashboardChart";
import CalendarCard from "../../components/dashboard/CalendarCard";
import RiskCard from "../../components/dashboard/RiskCard";
import RecentDocuments from "../../components/dashboard/RecentDocuments";

import api from "../../services/api";

import styles from "./Dashboard.module.css";

export default function Dashboard() {

  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {

    async function loadDashboard() {

      try {

        const response = await api.get("/dashboard/");

        setDashboardData(response.data);

      } catch (err) {

        console.error(err);

      }

    }

    loadDashboard();

  }, []);

  if (!dashboardData) {

    return <h2>Loading Dashboard...</h2>;

  }

  return (

    <>

      <DashboardStats data={dashboardData} />

      <div className={styles.grid}>

        <div>

          <DashboardChart data={dashboardData} />

        </div>

        <div>

          <CalendarCard />

          <RiskCard data={dashboardData} />

        </div>

      </div>

      <RecentDocuments documents={dashboardData.recent_documents} />

    </>

  );

}