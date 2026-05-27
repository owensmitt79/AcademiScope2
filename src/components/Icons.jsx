/** Minimal SVG icons for a formal academic UI */

const iconProps = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export function IconChart() {
  return (
    <svg {...iconProps}>
      <path d="M4 19V5M10 19V9M16 19V12M22 19V7" />
    </svg>
  );
}

export function IconBook() {
  return (
    <svg {...iconProps}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

export function IconFlask() {
  return (
    <svg {...iconProps}>
      <path d="M10 2v6.5L4.5 18a4 4 0 0 0 3.5 6h8a4 4 0 0 0 3.5-6L14 8.5V2" />
      <path d="M8.5 2h7" />
    </svg>
  );
}

export function IconEdit() {
  return (
    <svg {...iconProps}>
      <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

export function IconMonitor() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function IconDocument() {
  return (
    <svg {...iconProps}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}

export function IconTarget() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export function IconClock() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function IconUsers() {
  return (
    <svg {...iconProps}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function IconShield() {
  return (
    <svg {...iconProps}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function IconLock() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg {...iconProps}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function IconGraduation() {
  return (
    <svg {...iconProps}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
    </svg>
  );
}

export function IconClipboard() {
  return (
    <svg {...iconProps}>
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
    </svg>
  );
}

export function IconRuler() {
  return (
    <svg {...iconProps}>
      <path d="M2 12h20M6 8v8M10 10v4M14 9v6M18 8v8" />
    </svg>
  );
}

export function IconNewspaper() {
  return (
    <svg {...iconProps}>
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8M18 10h-8M14 6h-4" />
    </svg>
  );
}

const ICON_MAP = {
  chart: IconChart,
  book: IconBook,
  flask: IconFlask,
  edit: IconEdit,
  monitor: IconMonitor,
  document: IconDocument,
  target: IconTarget,
  clock: IconClock,
  users: IconUsers,
  shield: IconShield,
  lock: IconLock,
  check: IconCheck,
  graduation: IconGraduation,
  clipboard: IconClipboard,
  ruler: IconRuler,
  newspaper: IconNewspaper,
};

export default function Icon({ name, className = '' }) {
  const Component = ICON_MAP[name];
  if (!Component) return null;
  return (
    <span className={`icon-wrap ${className}`.trim()}>
      <Component />
    </span>
  );
}
