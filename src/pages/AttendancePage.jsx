export default function AttendancePage() {
  const sites = ["現場A", "現場B", "現場C"];

  return (
    <div>
      <h2>勤怠管理</h2>
      <div>
        <label htmlFor="site">現場を選択: </label>
        <input list="sites" id="site" name="site" placeholder="現場を選んでください" />
        <datalist id="sites">
          {sites.map((site) => (<option key={site} value={site} />))}
        </datalist>
      </div>
      <br />
      <button>出勤</button>
      <button>退勤</button>
      <p>8:30</p>
    </div>
  );
}
