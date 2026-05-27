import Icon from './Icons';

export default function ServiceCard({ icon, title, text }) {
  return (
    <article className="card card--formal">
      <div className="card-icon card-icon--formal">
        <Icon name={icon} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
