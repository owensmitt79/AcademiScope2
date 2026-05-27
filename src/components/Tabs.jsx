import { useState } from 'react';

export default function Tabs({ tabs }) {
  const [active, setActive] = useState(tabs[0]?.id);

  const activeTab = tabs.find((t) => t.id === active) || tabs[0];

  return (
    <>
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-btn${active === tab.id ? ' active' : ''}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-panel active">{activeTab?.content}</div>
    </>
  );
}
