import { Link } from "react-router-dom";
import { ROUTES } from "../../../Routes";

export default function ProgressPage() {
  return (
      <div>
        <h1>現場名</h1>
        <Link to={ROUTES.PROGRESS_POST_PAGE}>
          <button>投稿</button>
        </Link>
        <div>
          <span>日付</span>
          <br />
          <span>進捗内容</span>
          <br />
          <span>写真</span>
        </div>
      </div>
  );
}
