import React from 'react';

interface TabsProps {
  tabs: string[];
  active: number;
  onChange: (index: number) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="tabs">
      {tabs.map((tab, i) => (
        <div
          key={tab}
          className={`tab ${i === active ? 'active' : ''}`}
          onClick={() => onChange(i)}
          role="tab"
          aria-selected={i === active}
        >
          {tab}
        </div>
      ))}
    </div>
  );
}
