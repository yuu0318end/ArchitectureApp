import { useState } from "react";
import Header from "./components/Header";
import FooterNav from "./components/FooterNav";
import ProgressPage from "./pages/ProgressPage";
import MessagePage from "./pages/MessagePage";
import AttendancePage from "./pages/AttendancePage";
import ToolsPage from "./pages/ToolsPage";
import OthersPage from "./pages/OthersPage";

function App() {
  const [activeTab, setActiveTab] = useState("progress");

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh'}}>
      <Header title="建築管理アプリ" />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {activeTab === "progress" && <ProgressPage />}
        {activeTab === "message" && <MessagePage />}
        {activeTab === "attendance" && <AttendancePage />}
        {activeTab === "tools" && <ToolsPage />}
        {activeTab === "others" && <OthersPage />}
      </main>
      <FooterNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
