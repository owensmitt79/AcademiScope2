export default function IntegrityBanner({ prominent = false, title, children }) {
  return (
    <div className={`integrity-banner${prominent ? ' integrity-banner--prominent' : ''}`}>
      <strong>{title || 'Academic Integrity Policy'}</strong>
      {children}
    </div>
  );
}
