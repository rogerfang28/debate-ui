import React from 'react';

export function Toolbar() {
  return (
    <div className="toolbar">
      <button className="toolbar-btn" title="Zoom in">+</button>
      <button className="toolbar-btn" title="Zoom out">−</button>
      <button className="toolbar-btn" title="Fit to view">⊞</button>
      <div className="toolbar-sep" />
      <button className="toolbar-btn" title="Expand all">⊕</button>
      <button className="toolbar-btn" title="Collapse all">⊖</button>
      <div className="toolbar-sep" />
      <button className="toolbar-btn" title="Change layout">⇌</button>
      <span className="toolbar-label">Tree layout</span>
    </div>
  );
}
