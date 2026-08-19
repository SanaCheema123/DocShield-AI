import { useState } from "react";

import UploadHeader from "../../components/upload/UploadHeader";
import UploadZone from "../../components/upload/UploadZone";
import DocumentPreview from "../../components/upload/DocumentPreview";
import AnalyzeCard from "../../components/upload/AnalyzeCard";
import AnalysisProgress from "../../components/upload/AnalysisProgress";
import VerificationReport from "../../components/results/VerificationReport";
import PageTransition from "../../components/common/PageTransition";

import api from "../../services/api";

export default function Verify() {

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [finished, setFinished] = useState(false);

  const [analysis, setAnalysis] = useState(null);

  async function analyze() {

    if (!file) {
      alert("Please select a document.");
      return;
    }

    setLoading(true);
    setFinished(false);

    const formData = new FormData();

    formData.append("file", file);

    try {

      const response = await api.post(
        "/documents/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      setAnalysis(response.data);

      setFinished(true);

    } catch (error) {

      console.error(error);

      alert("Document analysis failed.");

    } finally {

      setLoading(false);

    }

  }

  return (

    <PageTransition>

      <UploadHeader />

      <UploadZone
        onSelect={setFile}
      />

      <DocumentPreview
        file={file}
        onRemove={() => setFile(null)}
      />

      <AnalyzeCard
        file={file}
        loading={loading}
        onAnalyze={analyze}
      />

      <AnalysisProgress
        running={loading}
      />

      {finished && (

        <VerificationReport
          file={file}
          analysis={analysis}
        />

      )}

    </PageTransition>

  );

}