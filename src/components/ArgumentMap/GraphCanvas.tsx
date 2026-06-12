import React from 'react';
import { Claim } from '../../shared/types';
import { ClaimNode } from './ClaimNode';
import { Connector } from './Connector';

interface GraphCanvasProps {
  claim: Claim;
  allClaims: Claim;
  onNodeClick: (claim: Claim) => void;
}

export function GraphCanvas({ claim, allClaims, onNodeClick }: GraphCanvasProps) {
  const hasChildren = (claim.children?.length ?? 0) > 0;
  const hasChallenges = (claim.challenges?.length ?? 0) > 0;

  return (
    <div className="graph-viewport">
      <div className="argmap">
        {/* Main claim node */}
        <ClaimNode
          claim={claim}
          isRoot
          isFocused
          onClick={onNodeClick}
        />

        {/* Children */}
        {hasChildren && (
          <>
            <Connector type="accent" />
            <div className="logic-box co-premise">co-premises: both required</div>
            <Connector type="accent" />
            <div className="convergent-label">
              ↳ convergent premises (each supports independently)
            </div>

            <div className="children">
              {claim.children!.map((child) => (
                <div key={child.id} className="child-col">
                  <div className="connector" style={{ height: 8 }}>
                    <div className="branch-hline accent" />
                  </div>
                  <Connector type="accent" showArrow />
                  <ClaimNode claim={child} onClick={onNodeClick} />

                  {/* Challenge indicator */}
                  {child.status === 'challenged' && (
                    <div className="edge-challenge">⚡ challenged</div>
                  )}

                  {/* Sub-claims (serial chain) */}
                  {child.children && child.children.length > 0 && (
                    <>
                      <Connector
                        type={child.status === 'challenged' ? 'challenge' : 'default'}
                        height={24}
                      />
                      <div className="logic-box co-premise" style={{ fontSize: 9 }}>
                        serial: chain of reasoning
                      </div>
                      <div className="children" style={{ gap: 16 }}>
                        {child.children.map((sub) => (
                          <div key={sub.id} className="child-col">
                            <Connector showArrow height={20} />
                            <ClaimNode claim={sub} onClick={onNodeClick} />
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Objections / Challenges section */}
        {hasChallenges && (
          <>
            <div style={{ marginTop: 24 }} />
            <div className="section-label">Objections & Challenges</div>
            <Connector type="challenge" height={16} />
            <div className="children" style={{ gap: 24 }}>
              {claim.challenges!.map((challenge) => (
                <div key={challenge.id} className="child-col">
                  <ClaimNode
                    claim={{
                      id: challenge.id,
                      text: challenge.text,
                      status: challenge.status === 'responded' ? 'supported' : 'pending',
                      nodeType: 'objection',
                      evidence: challenge.evidence,
                    }}
                    onClick={onNodeClick}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
