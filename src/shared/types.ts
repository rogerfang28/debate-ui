export type ClaimStatus = 'neutral' | 'challenged' | 'supported' | 'pending';
export type NodeType = 'conclusion' | 'claim' | 'objection' | 'intermediate';

export interface Evidence {
  text: string;
  source: string;
  sourceUrl?: string;
}

export interface Claim {
  id: string;
  text: string;
  description?: string;
  status: ClaimStatus;
  nodeType: NodeType;
  evidence?: Evidence;
  children?: Claim[];
  challenges?: Challenge[];
  participant?: string;
}

export interface Challenge {
  id: string;
  author: string;
  text: string;
  evidence?: Evidence;
  status: 'pending' | 'responded' | 'conceded';
  timestamp: string;
}

export interface Participant {
  id: string;
  name: string;
  initials: string;
  role: 'pro' | 'con' | 'judge';
  score: number;
}

export interface TimelineItem {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  type: 'challenge' | 'claim' | 'response';
}
