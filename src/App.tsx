import React, { useState } from 'react';
import { Claim } from './shared/types';
import { mockDebate, mockParticipants, mockTimeline } from './data/mockDebate';
import { ClaimNode } from './components/ArgumentMap/ClaimNode';
import { Connector } from './components/ArgumentMap/Connector';
import { GraphCanvas } from './components/ArgumentMap/GraphCanvas';
import { SidebarLeft } from './components/Sidebar/SidebarLeft';
import { SidebarRight } from './components/Sidebar/SidebarRight';
import { TopBar } from './components/shared/TopBar';
import { Tabs } from './components/shared/Tabs';
import { Toolbar } from './components/shared/Toolbar';
import './styles/tokens.css';
import './styles/global.css';

const TABS = ['Argument Map', 'Challenges', 'Sources', 'History'];

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [focusedClaim, setFocusedClaim] = useState<Claim | null>(null);

  const handleNodeClick = (claim: Claim) => {
    setFocusedClaim(claim);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Top Navigation */}
      <TopBar debateId="11" debateTitle="Do not vaccinate your children" />

      {/* Main Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '248px 1fr 280px',
        height: 'calc(100vh - 44px)',
      }}>
        {/* Left Sidebar */}
        <SidebarLeft
          participants={mockParticipants}
          timeline={mockTimeline}
          rootClaim={mockDebate}
          onNodeClick={handleNodeClick}
        />

        {/* Center — Graph Canvas */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: 'var(--bg)',
        }}>
          {/* Claim Header */}
          <div className="claim-header">
            <div className="claim-header-row">
              <span className="claim-label">Focusing on Claim</span>
              <div className="claim-badges">
                <span className={`badge badge-${focusedClaim?.status ?? mockDebate.status}`}>
                  {focusedClaim?.status === 'challenged' ? '⚡ Challenged' :
                   focusedClaim?.status === 'supported' ? '✓ Supported' :
                   focusedClaim?.status === 'pending' ? '⏳ Pending' : '● Neutral'}
                </span>
                {focusedClaim?.nodeType === 'conclusion' && (
                  <span className="badge badge-neutral">Conclusion</span>
                )}
              </div>
            </div>
            <div className="claim-title">
              {focusedClaim?.text ?? mockDebate.text}
            </div>
            {(focusedClaim?.description ?? mockDebate.description) && (
              <div className="claim-desc">
                {focusedClaim?.description ?? mockDebate.description}
              </div>
            )}
          </div>

          {/* Tabs */}
          <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

          {/* Toolbar */}
          <Toolbar />

          {/* Graph */}
          {activeTab === 0 && (
            <GraphCanvas
              claim={focusedClaim ?? mockDebate}
              allClaims={mockDebate}
              onNodeClick={handleNodeClick}
            />
          )}

          {activeTab === 1 && (
            <div style={{ padding: 24, color: 'var(--text-3)', fontSize: 13 }}>
              Challenge panel — coming soon. Showing {mockDebate.challenges?.length ?? 0} challenges.
            </div>
          )}

          {activeTab === 2 && (
            <div style={{ padding: 24, color: 'var(--text-3)', fontSize: 13 }}>
              Sources panel — coming soon.
            </div>
          )}

          {activeTab === 3 && (
            <div style={{ padding: 24, color: 'var(--text-3)', fontSize: 13 }}>
              History panel — coming soon.
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <SidebarRight
          challenges={mockDebate.challenges ?? []}
          focusedClaim={focusedClaim ?? mockDebate}
        />
      </div>
    </div>
  );
}
