export default function ProgressPage({ activeTab, setActiveTab }) {
  return (
    <div>
      <h1>現場名</h1>
      <button onClick={() => setActiveTab("progressPostPage")}>投稿</button>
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
