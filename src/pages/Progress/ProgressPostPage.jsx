export default function ProgressPostPage() {
  return (
    <div>
      <h2>現場進捗</h2>
      <div>
        <div>
          日付:
          <input type="date" />
        </div>
      </div>
      <form>
        <input type="text" placeholder="進捗を入力..." />
        <br />
        <input type="file" />
        <br />
        <button>投稿</button>
      </form>
    </div>
  );
}
