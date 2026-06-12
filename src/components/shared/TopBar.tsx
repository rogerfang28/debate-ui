import React from 'react';

interface TopBarProps {
  debateId: string;
  debateTitle: string;
}

export function TopBar({ debateId, debateTitle }: TopBarProps) {
  return (
    <nav className="nav">
      <div className="nav-left">
        <div className="nav-brand">
          <div className="nav-brand-icon">⚖</div>
        </div>
        <div className="nav-crumb">
          <a href="#">Debate Hub</a>
          <span className="nav-crumb-sep">/</span>
          <span style={{ color: 'var(--text-1)' }}>Debate #{debateId}</span>
        </div>
      </div>
      <div className="nav-center">
        <span style={{ fontSize: 13, color: 'var(--text-3)' }}>{debateTitle}</span>
      </div>
      <div className="nav-right">
        <div className="nav-badge">ID: {debateId}</div>
        <button className="btn btn-secondary" style={{ width: 'auto', padding: '4px 10px', fontSize: 11 }}>
          Home
        </button>
      </div>
    </nav>
  );
}
