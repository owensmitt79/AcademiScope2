export default function SectionHeader({ eyebrow, title, subtitle, align = 'center' }) {
  return (
    <div className={`section-header section-header--${align}`}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      {title && <h2>{title}</h2>}
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  );
}
