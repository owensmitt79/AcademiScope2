import Icon from './Icons';

export default function TrustBadge({ icon, label }) {
  return (
    <div className="verify-badge verify-badge--formal">
      <span className="verify-badge__icon">
        <Icon name={icon} />
      </span>
      <span>{label}</span>
    </div>
  );
}
