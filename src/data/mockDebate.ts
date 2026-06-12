import { Claim, Participant, TimelineItem } from './types';

export const mockParticipants: Participant[] = [
  { id: 'rf', name: 'Roger F.', initials: 'RF', role: 'pro', score: 12 },
  { id: 'jd', name: 'Jane D.', initials: 'JD', role: 'con', score: 8 },
];

export const mockTimeline: TimelineItem[] = [
  { id: 't1', action: 'challenged "Vaccines contain Mercury"', actor: 'Jane', timestamp: '2m ago', type: 'challenge' },
  { id: 't2', action: 'added sub-claim', actor: 'Roger', timestamp: '15m ago', type: 'claim' },
  { id: 't3', action: 'responded to challenge', actor: 'Jane', timestamp: '1h ago', type: 'response' },
  { id: 't4', action: 'challenged root claim', actor: 'Jane', timestamp: '2h ago', type: 'challenge' },
];

export const mockDebate: Claim = {
  id: '1',
  text: 'Do not vaccinate your children, the mercury in vaccines cause harmful effects.',
  description: 'Given the proof, vaccinating children would cause harm to the children.',
  status: 'challenged',
  nodeType: 'conclusion',
  participant: 'Roger F.',
  children: [
    {
      id: '2',
      text: 'Vaccines contain Mercury (Thimerosal)',
      status: 'challenged',
      nodeType: 'claim',
      evidence: {
        text: '"Vaccines contain thimerosal as a preservative"',
        source: 'FDA, 1999',
      },
      children: [
        {
          id: '4',
          text: 'Thimerosal has not been fully removed from all vaccines',
          status: 'pending',
          nodeType: 'claim',
        },
      ],
    },
    {
      id: '3',
      text: 'Mercury causes these bad effects (autism, neurological damage)',
      status: 'neutral',
      nodeType: 'claim',
      children: [
        {
          id: '5',
          text: 'Mercury exposure causes autism',
          status: 'neutral',
          nodeType: 'claim',
          evidence: {
            text: '"No link found" — Lancet retracted study',
            source: 'Lancet, 2010',
          },
        },
        {
          id: '6',
          text: 'Mercury causes neurological damage',
          status: 'neutral',
          nodeType: 'claim',
        },
      ],
    },
  ],
  challenges: [
    {
      id: 'c1',
      author: 'Jane D.',
      text: 'Thimerosal was removed from most childhood vaccines in 2001. The premise is factually misleading.',
      evidence: {
        text: '"Thimerosal in vaccines: a safety review"',
        source: 'WHO, 2023',
        sourceUrl: 'https://who.int/publications',
      },
      status: 'pending',
      timestamp: '2 minutes ago',
    },
    {
      id: 'c2',
      author: 'Jane D.',
      text: "The conclusion doesn't follow — even trace amounts of a substance don't automatically prove harm at vaccine dosages.",
      status: 'responded',
      timestamp: '2 hours ago',
    },
  ],
};
