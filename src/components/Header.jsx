export default function Header({ title }) {
  return (
    <header style={{ padding: '10px', background: '#007bff', color: 'white', textAlign: 'center' }}>
      {title}
    </header>
  );
}
