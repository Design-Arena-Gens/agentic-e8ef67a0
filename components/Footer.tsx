export default function Footer() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>? {new Date().getFullYear()} ??????</div>
      <div className="muted">????? ????? ?????</div>
    </div>
  );
}

