import { Link } from "react-router-dom";
import { ROUTES } from "../../../Routes";

export default function FooterNav() {
  return (
    <nav style={{display: "flex",justifyContent: "space-around",padding: "10px",borderTop: "1px solid #ccc"}}>
      <Link to={ROUTES.PROGRESS_MAIN} style={{ flex: 1, textAlign: "center" }}>現場</Link>
      <Link to={ROUTES.MESSAGE} style={{ flex: 1, textAlign: "center" }}>メッセージ</Link>
      <Link to={ROUTES.ATTENDANCE} style={{ flex: 1, textAlign: "center" }}>勤怠</Link>
      <Link to={ROUTES.TOOLS} style={{ flex: 1, textAlign: "center" }}>道具</Link>
      <Link to={ROUTES.OTHERS} style={{ flex: 1, textAlign: "center" }}>その他</Link>
    </nav>
  );
}
