import React from 'react';
import { Claim, Evidence } from '../../shared/types';

interface ClaimNodeProps {
  claim: Claim;
  isFocused?: boolean;
  isRoot?: boolean;
  onClick?: (claim: Claim) => void;
}

export function ClaimNode({ claim, isFocused, isRoot, onClick }: ClaimNodeProps) {
  const nodeClass = [
    'node',
    isRoot && 'node-conclusion',
    isFocused && 'focused',
    claim.status === 'challenged' && 'node-challenged',
    claim.status === 'pending' && 'node-pending',
    claim.nodeType === 'objection' && 'node-objection',
    claim.nodeType === 'intermediate' && 'node-intermediate',
  ].filter(Boolean).join(' ');

  return (
    <div
      className={nodeClass}
      onClick={() => onClick?.(claim)}
      role="treeitem"
      tabIndex={0}
      aria-label={`Claim ${claim.id}: ${claim.text}`}
    >
      <div className="node-header">
        <span className="node-id">
          CLAIM #{claim.id}
          {claim.nodeType === 'conclusion' && ' · Conclusion'}
          {claim.nodeType === 'objection' && ' · Objection'}
        </span>
        <span className={`node-status status-${claim.status}`}>
          {claim.status === 'challenged' && '⚡ Challenged'}
          {claim.status === 'supported' && '✓ Supported'}
          {claim.status === 'neutral' && '● Neutral'}
          {claim.status === 'pending' && '⏳ Pending'}
        </span>
      </div>

      <div className="node-text">{claim.text}</div>

      {claim.evidence && (
        <div className="node-evidence">
          <div className="evidence-label">Evidence</div>
          <div className="evidence-text">{claim.evidence.text}</div>
          {claim.evidence.source && (
            <a className="evidence-source" href={claim.evidence.sourceUrl || '#'}>
              ↗ {claim.evidence.source}
            </a>
          )}
        </div>
      )}

      <div className="node-footer">
        {(claim.challenges?.length ?? 0) > 0 && (
          <span className="node-tag tag-challenge">
            {claim.challenges!.length} challenge{claim.challenges!.length > 1 ? 's' : ''}
          </span>
        )}
        {(claim.children?.length ?? 0) > 0 && (
          <span className="node-tag tag-neutral">
            {claim.children!.length} sub-claim{claim.children!.length > 1 ? 's' : ''}
          </span>
        )}
        {claim.status === 'pending' && (
          <span className="node-tag" style={{
            color: 'var(--pending)',
            background: 'var(--pending-dim)',
          }}>
            awaiting response
          </span>
        )}
      </div>
    </div>
  );
}
