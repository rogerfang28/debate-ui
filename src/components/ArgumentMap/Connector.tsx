import React from 'react';

export type EdgeType = 'default' | 'accent' | 'challenge' | 'co-premise';

interface ConnectorProps {
  height?: number;
  type?: EdgeType;
  showArrow?: boolean;
  label?: string;
}

export function Connector({ height = 28, type = 'default', showArrow = true, label }: ConnectorProps) {
  const lineClass = [
    'connector-line',
    type === 'accent' && 'accent',
    type === 'challenge' && 'challenge',
  ].filter(Boolean).join(' ');

  const arrowClass = [
    'connector-arrow',
    type === 'accent' && 'accent',
    type === 'challenge' && 'challenge',
  ].filter(Boolean).join(' ');

  return (
    <div className="connector">
      <div
        className={lineClass}
        style={{ height }}
      />
      {showArrow && <div className={arrowClass} />}
      {label && <div className="inference-label">{label}</div>}
    </div>
  );
}
