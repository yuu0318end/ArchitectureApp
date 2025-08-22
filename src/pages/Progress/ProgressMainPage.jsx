import PostTitle from '../../components/Progress/PostTitle';

export default function ProgressMainPage({ activeTab, setActiveTab }) {
  return (
    <>
      <PostTitle onClick={() => setActiveTab("progressPage")}>浅草</PostTitle>
      <PostTitle onClick={() => setActiveTab("progressPage")}>所沢</PostTitle>
      <PostTitle onClick={() => setActiveTab("progressPage")}>越谷</PostTitle>
    </>
  );
}
