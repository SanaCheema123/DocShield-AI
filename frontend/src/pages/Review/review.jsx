import { useEffect, useState } from "react";

import UploadHeader from "../../components/upload/UploadHeader";

import ReviewQueue from "../../components/review/ReviewQueue";
import ReviewDetails from "../../components/review/ReviewDetails";
import ReviewerNotes from "../../components/review/ReviewerNotes";
import OCRFields from "../../components/review/OCRFields";
import DecisionButtons from "../../components/review/DecisionButtons";
import PageTransition from "../../components/common/PageTransition";

import api from "../../services/api";

import styles from "./Review.module.css";

export default function Review() {

  const [documents, setDocuments] = useState([]);

  const [selected, setSelected] = useState(null);

  useEffect(() => {

    api.get("/history/")
      .then(res => {

        const reviewDocs = res.data.filter(doc =>

          doc.fraud_status === "Medium Risk" ||

          doc.fraud_status === "High Risk"

        );

        setDocuments(reviewDocs);

      });

  }, []);

  return (

    <PageTransition>

      <UploadHeader />

      <div className={styles.layout}>

        <div className={styles.left}>

          <ReviewQueue

            documents={documents}

            onSelect={setSelected}

          />

        </div>

        <div className={styles.right}>

          <ReviewDetails

            document={selected}

          />

          {selected && (

            <>

              <OCRFields document={selected}/>

              <ReviewerNotes/>

              <DecisionButtons document={selected}/>

            </>

          )}

        </div>

      </div>

    </PageTransition>

  );

}