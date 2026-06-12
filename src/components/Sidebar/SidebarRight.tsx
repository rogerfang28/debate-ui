import React, { useState } from 'react';
import { Claim, Challenge } from '../../shared/types';

interface SidebarRightProps {
  challenges: Challenge[];
  focusedClaim: Claim;
}

export function SidebarRight({ challenges, focusedClaim }: SidebarRightProps) {
  const [challengeType, setChallengeType] = useState('factual');
  const [challengeText, setChallengeText] = useState('');
  const [evidenceUrl, setEvidenceUrl] = useState('');

  return (
    <aside className="sidebar-r">
      {/* Quick Actions */}
      <div className="action-section">
        <div className="as-title">Quick Actions</div>
        <button className="btn btn-primary">⚡ Challenge This Claim</button>
        <button className="btn btn-secondary">+ Add Supporting Claim</button>
        <button className="btn btn-secondary">📎 Add Evidence / Source</button>
        <div className="btn-group" style={{ marginTop: 5 }}>
          <button className="btn btn-secondary">✏ Modify</button>
          <button className="btn btn-secondary">📋 History</button>
        </div>
        <button className="btn btn-danger" style={{ marginTop: 5, fontSize: 11, padding: 5 }}>
          🚩 Report Claim
        </button>
      </div>

      {/* Create Challenge */}
      <div className="action-section">
        <div className="as-title">Create Challenge</div>
        <div className="input-label">Challenge type</div>
        <select
          className="input-field"
          value={challengeType}
          onChange={(e) => setChallengeType(e.target.value)}
          style={{ marginBottom: 8 }}
        >
          <option value="factual">Factual error</option>
          <option value="evidence">Missing evidence</option>
          <option value="fallacy">Logical fallacy</option>
          <option value="strawman">Straw man</option>
        </select>
        <div className="input-label">Your argument</div>
        <textarea
          className="input-area"
          style={{ marginBottom: 6 }}
          placeholder="Explain why this claim is flawed..."
          value={challengeText}
          onChange={(e) => setChallengeText(e.target.value)}
        />
        <div className="input-label">Evidence (optional)</div>
        <input
          className="input-field"
          style={{ marginBottom: 8 }}
          placeholder="Link or citation..."
          value={evidenceUrl}
          onChange={(e) => setEvidenceUrl(e.target.value)}
        />
        <button className="btn btn-primary">Submit Challenge</button>
      </div>

      {/* Active Challenges */}
      <div className="action-section">
        <div className="as-title">Active Challenges</div>
        {challenges.map((c) => (
          <div key={c.id} className="challenge-card">
            <div className="cc-header">
              <div className="cc-author">
                <div className="cc-avatar">{c.author.split(' ').map(n => n[0]).join('')}</div>
                <span className="cc-name">{c.author}</span>
              </div>
              <span className={`badge ${c.status === 'pending' ? 'badge-pending' : 'badge-supported'}`}
                style={{ fontSize: 9 }}>
                {c.status === 'pending' ? 'Pending' : 'Responded'}
              </span>
            </div>
            <div className="cc-body">{c.text}</div>
            {c.evidence && (
              <>
                <div className="evidence-label" style={{ marginTop: 6 }}>Evidence</div>
                <div className="evidence-text" style={{ fontSize: 10 }}>{c.evidence.text}</div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Guide */}
      <div className="action-section">
        <div className="as-title">Argument Guide</div>
        <div className="guide">
          <div className="guide-step">
            <div className="gs-num">1</div>
            <div className="gs-text">The <strong>conclusion</strong> sits at the top. Below it are the <strong>reasons</strong> that support it.</div>
          </div>
          <div className="guide-step">
            <div className="gs-num">2</div>
            <div className="gs-text"><strong>Convergent</strong> premises each independently support the same conclusion.</div>
          </div>
          <div className="guide-step">
            <div className="gs-num">3</div>
            <div className="gs-text"><strong>Serial</strong> chains break a claim into sub-claims that must all be true.</div>
          </div>
          <div className="guide-step">
            <div className="gs-num">4</div>
            <div className="gs-text"><strong>Challenges</strong> (red) attack a claim. The author must respond or concede.</div>
          </div>
          <div className="guide-step">
            <div className="gs-num">5</div>
            <div className="gs-text">Click any node to <strong>focus</strong> and see its full argument structure.</div>
          </div>
        </div>
      </div>

      {/* Sources */}
      <div className="action-section">
        <div className="as-title">Sources</div>
        <div style={{ fontSize: 11, color: 'var(--text-2)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <a href="#" style={{ color: 'var(--accent-hover)', textDecoration: 'none' }}>WHO — Thimerosal safety review (2023)</a>
          <a href="#" style={{ color: 'var(--accent-hover)', textDecoration: 'none' }}>FDA — Vaccine preservative fact sheet (1999)</a>
          <a href="#" style={{ color: 'var(--accent-hover)', textDecoration: 'none' }}>Lancet — Wakefield retraction (2010)</a>
        </div>
      </div>
    </aside>
  );
}
