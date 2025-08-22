import { useState } from "react";
import Header from "./components/Header/Header";
import FooterNav from "./components/Footer/FooterNav";
import ProgressMainPage from "./pages/Progress/ProgressMainPage";
import MessagePage from "./pages/MessagePage";
import AttendancePage from "./pages/AttendancePage";
import ToolsPage from "./pages/ToolsPage";
import OthersPage from "./pages/OthersPage";
import ProgressPage from "./pages/Progress/ProgressPage";
import ProgressPostPage from "./pages/Progress/ProgressPostPage";

function App() {
  const [activeTab, setActiveTab] = useState("progress");

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh'}}>
      <Header title="建築アプリ" />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {activeTab === "progress" && <ProgressMainPage activeTab={activeTab} setActiveTab={setActiveTab} />}
        {activeTab === "message" && <MessagePage />}
        {activeTab === "attendance" && <AttendancePage />}
        {activeTab === "tools" && <ToolsPage />}
        {activeTab === "others" && <OthersPage />}
        {activeTab === "progressPage" && <ProgressPage activeTab={activeTab} setActiveTab={setActiveTab} />}
        {activeTab === "progressPostPage" && <ProgressPostPage />}
      </main>
      <FooterNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
