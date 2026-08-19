import { useEffect, useState } from "react";

import api from "../../services/api";

import UploadHeader from "../../components/upload/UploadHeader";
import HistoryFilters from "../../components/history/HistoryFilters";
import HistoryTable from "../../components/history/HistoryTable";
import PageTransition from "../../components/common/PageTransition";

export default function History() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await api.get("/dashboard/history");
        setDocuments(response.data);
      } catch (error) {
        console.error("Failed to load history:", error);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  return (
    <PageTransition>
      <UploadHeader />

      <HistoryFilters />

      {loading ? (
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
          }}
        >
          Loading history...
        </div>
      ) : (
        <HistoryTable documents={documents} />
      )}
    </PageTransition>
  );
}