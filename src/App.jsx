import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header/Header";
import FooterNav from "./components/Footer/FooterNav";
import ProgressMainPage from "./pages/Progress/ProgressMainPage";
import MessagePage from "./pages/MessagePage";
import AttendancePage from "./pages/AttendancePage";
import ToolsPage from "./pages/ToolsPage";
import OthersPage from "./pages/OthersPage";
import ProgressPage from "./pages/Progress/ProgressPage";
import ProgressPostPage from "./pages/Progress/ProgressPostPage";
import { ROUTES } from "../Routes";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <Header title="建築アプリ" />
        <main style={{ flex: 1, overflowY: "auto" }}>
          <Routes>
            <Route path="/" element={<Navigate to={ROUTES.PROGRESS_MAIN} replace />} />
            <Route path={ROUTES.PROGRESS_MAIN} element={<ProgressMainPage />} />
            <Route path={ROUTES.MESSAGE} element={<MessagePage />} />
            <Route path={ROUTES.ATTENDANCE} element={<AttendancePage />} />
            <Route path={ROUTES.TOOLS} element={<ToolsPage />} />
            <Route path={ROUTES.OTHERS} element={<OthersPage />} />
            <Route path={ROUTES.PROGRESS_PAGE} element={<ProgressPage />} />
            <Route path={ROUTES.PROGRESS_POST_PAGE} element={<ProgressPostPage />} />
          </Routes>
        </main>
        <FooterNav />
      </div>
    </Router>
  );
}

export default App;
