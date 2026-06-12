import React from 'react';
import { Participant, TimelineItem, Claim } from '../../shared/types';

interface SidebarLeftProps {
  participants: Participant[];
  timeline: TimelineItem[];
  rootClaim: Claim;
  onNodeClick: (claim: Claim) => void;
}

export function SidebarLeft({ participants, timeline, rootClaim, onNodeClick }: SidebarLeftProps) {
  return (
    <aside className="sidebar-l">
      <div className="sb-section">
        <div className="sb-title">Participants</div>
        <div className="participants">
          {participants.map((p) => (
            <div key={p.id} className="participant">
              <div className={`participant-avatar avatar-${p.role}`}>
                {p.initials}
              </div>
              <span className="participant-name">{p.name}</span>
              <span className="participant-score">+{p.score}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sb-section">
        <div className="sb-title">Argument Tree</div>
        <ClaimTree claim={rootClaim} depth={0} onNodeClick={onNodeClick} />
      </div>

      <div className="sb-section">
        <div className="sb-title">Activity</div>
        <div className="timeline">
          {timeline.map((item) => (
            <div key={item.id} className="tl-item">
              <div className={`tl-dot ${item.type}`} />
              <div>
                <div className="tl-text">
                  <strong>{item.actor}</strong> {item.action}
                </div>
                <div className="tl-time">{item.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function ClaimTree({ claim, depth, onNodeClick }: { claim: Claim; depth: number; onNodeClick: (c: Claim) => void }) {
  const leafClass = claim.status === 'challenged' ? 'leaf-challenged' :
                    claim.status === 'supported' ? 'leaf-supported' :
                    claim.status === 'pending' ? 'leaf-pending' : 'leaf-neutral';

  return (
    <>
      <div
        className="tree-node"
        onClick={() => onNodeClick(claim)}
        role="treeitem"
        tabIndex={0}
      >
        <div className={`tree-leaf ${leafClass}`} />
        <span className="tree-label">{claim.text}</span>
      </div>
      {claim.children?.map((child) => (
        <ClaimTree key={child.id} claim={child} depth={depth + 1} onNodeClick={onNodeClick} />
      ))}
    </>
  );
}
