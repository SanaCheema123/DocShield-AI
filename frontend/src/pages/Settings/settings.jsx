import UploadHeader from "../../components/upload/UploadHeader";

import ProfileCard from "../../components/settings/ProfileCard";
import AISettings from "../../components/settings/AISettings";
import OCRSettings from "../../components/settings/OCRSettings";
import AppearanceSettings from "../../components/settings/AppearanceSettings";
import NotificationSettings from "../../components/settings/NotificationSettings";
import SaveSettings from "../../components/settings/SaveSettings";
import PageTransition from "../../components/common/PageTransition";

export default function Settings() {
  return (
    <PageTransition>
      <UploadHeader />

      <ProfileCard />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginTop: "24px",
        }}
      >
        <AISettings />

        <OCRSettings />

        <AppearanceSettings />

        <NotificationSettings />
      </div>

      <SaveSettings />
    </PageTransition>
  );
}