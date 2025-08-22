export default function FooterNav({ activeTab, setActiveTab }) {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-around', padding: '10px', borderTop: '1px solid #ccc' }}>
      <button onClick={() => setActiveTab('progress')} style={{ flex: 1 }}>現場</button>
      <button onClick={() => setActiveTab('message')} style={{ flex: 1 }}>メッセージ</button>
      <button onClick={() => setActiveTab('attendance')} style={{ flex: 1 }}>勤怠</button>
      <button onClick={() => setActiveTab('tools')} style={{ flex: 1 }}>道具</button>
      <button onClick={() => setActiveTab('others')} style={{ flex: 1 }}>その他</button>
    </nav>
  );
}
