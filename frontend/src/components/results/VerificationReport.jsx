import styles from "./VerificationReport.module.css";

import FraudScoreCard from "./FraudScoreCard";
import TamperedViewer from "./TamperedViewer";
import OCRCard from "./OCRCard";
import MetadataCard from "./MetadataCard";
import DecisionCard from "./DecisionCard";
import SummaryCard from "./SummaryCard";

export default function VerificationReport({ file, analysis }) {

  return (

    <div className={styles.wrapper}>

      <div className={styles.left}>

        <TamperedViewer file={file} />

        <OCRCard analysis={analysis} />

        <MetadataCard analysis={analysis} />

      </div>

      <div className={styles.right}>

        <FraudScoreCard analysis={analysis} />

        <SummaryCard analysis={analysis} />

        <DecisionCard analysis={analysis} />

      </div>

    </div>

  );

}