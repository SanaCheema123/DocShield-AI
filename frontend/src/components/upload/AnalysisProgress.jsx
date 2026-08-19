import { useEffect, useState } from "react";
import {
  CheckCircleRounded,
  AutorenewRounded,
} from "@mui/icons-material";

import styles from "./AnalysisProgress.module.css";

const steps = [
  "Uploading Document",
  "Extracting OCR Text",
  "Analyzing Metadata",
  "Classifying Document",
  "Detecting Tampered Regions",
  "Calculating Fraud Score",
  "Generating Report",
];

export default function AnalysisProgress({ running }) {

  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {

    if (!running) {
      setCurrentStep(-1);
      return;
    }

    let step = -1;

    const timer = setInterval(() => {

      step++;

      setCurrentStep(step);

      if (step >= steps.length - 1) {
        clearInterval(timer);
      }

    }, 700);

    return () => clearInterval(timer);

  }, [running]);

  if (!running) return null;

  return (

    <div className={styles.card}>

      <h2>AI Analysis in Progress</h2>

      <p>Please wait while DocShield AI verifies your document.</p>

      <div className={styles.steps}>

        {steps.map((item, index) => (

          <div
            key={item}
            className={styles.step}
          >

            {index <= currentStep ? (

              <CheckCircleRounded
                className={styles.done}
              />

            ) : (

              <AutorenewRounded
                className={styles.loading}
              />

            )}

            <span>{item}</span>

          </div>

        ))}

      </div>

    </div>

  );

}