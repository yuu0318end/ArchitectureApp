import { useState } from "react";
import Header from "./components/Header";
import FooterNav from "./components/FooterNav";
import ProgressPage from "./pages/ProgressPage";
import AttendancePage from "./pages/AttendancePage";
import ToolsPage from "./pages/ToolsPage";

function App() {
  const [activeTab, setActiveTab] = useState("progress");

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header title="建築管理アプリ" />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {activeTab === "progress" && <ProgressPage />}
        {activeTab === "attendance" && <AttendancePage />}
        {activeTab === "tools" && <ToolsPage />}
      </main>
      <FooterNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
