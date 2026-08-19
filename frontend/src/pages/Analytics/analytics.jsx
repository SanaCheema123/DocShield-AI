import { useEffect, useState } from "react";

import UploadHeader from "../../components/upload/UploadHeader";

import AnalyticsCards from "../../components/analytics/AnalyticsCards";
import RiskPieChart from "../../components/analytics/RiskPieChart";
import DocumentTypeChart from "../../components/analytics/DocumentTypeChart";
import InsightsCard from "../../components/analytics/InsightsCard";
import PageTransition from "../../components/common/PageTransition";

import api from "../../services/api";

import styles from "../../components/analytics/AnalyticsPage.module.css";

export default function Analytics() {

  const [documents, setDocuments] = useState([]);

  useEffect(() => {

    api.get("/history/")
      .then(res => setDocuments(res.data))
      .catch(console.error);

  }, []);

  return (

    <PageTransition>

      <UploadHeader />

      <AnalyticsCards
        documents={documents}
      />

      <div className={styles.grid}>

        <DocumentTypeChart
          documents={documents}
        />

        <RiskPieChart
          documents={documents}
        />

      </div>

      <InsightsCard
        documents={documents}
      />

    </PageTransition>

  );

}