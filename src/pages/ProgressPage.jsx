export default function ProgressPage() {
  return (
    <div style={{ padding: '10px' }}>
      <h2>現場進捗</h2>
      <div style={{ marginTop: '10px' }}>
        <div style={{ padding: '10px', border: '1px solid #ccc', marginBottom: '5px', borderRadius: '5px' }}>
          今日の進捗: コンクリート打設完了
        </div>
      </div>
      <form style={{ marginTop: '10px' }}>
        <input type="text" placeholder="進捗を入力..." style={{ width: '70%' }} />
        <input type="file" />
        <button>投稿</button>
      </form>
    </div>
  );
}
