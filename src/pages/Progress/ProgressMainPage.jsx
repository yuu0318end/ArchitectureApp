import { Link } from 'react-router-dom';
import PostTitle from '../../components/Progress/PostTitle';
import { ROUTES } from '../../../Routes';

export default function ProgressMainPage() {
  return (
    <>
      <Link to={ROUTES.PROGRESS_PAGE}>
        <PostTitle onClick={() => setActiveTab("progressPage")}>浅草</PostTitle>
      </Link>
      <Link to={ROUTES.PROGRESS_PAGE}>
        <PostTitle onClick={() => setActiveTab("progressPage")}>所沢</PostTitle>
      </Link>
      <Link to={ROUTES.PROGRESS_PAGE}>
        <PostTitle onClick={() => setActiveTab("progressPage")}>越谷</PostTitle>
      </Link>
    </>
  );
}
