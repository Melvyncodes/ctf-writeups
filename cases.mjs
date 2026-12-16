export const cases = [
  {
    title: 'The missing label',
    question: 'Which four-letter word belongs on the specimen box?',
    evidence: 'Box label (decimal ASCII)\n77   79   84   72\n\nReference strip\n65=A   72=H   77=M   79=O   84=T',
    hint: 'Look up each number separately. Keep the order on the label.',
    solution: 'MOTH',
    steps: ['The label describes decimal ASCII, a table that pairs numbers with characters.', 'Match 77 to M and 79 to O. The last two values map to T and H.', 'Read left to right. MOTH uses all four values in their original order.']
  },
  {
    title: 'The last arrival',
    question: 'Which parcel arrived last in absolute time?',
    evidence: 'Arrival slip / same calendar date\nREED   09:12 +01:00\nFLAX   08:30 +00:00\nIRIS   10:08 +02:00',
    hint: 'Subtract each printed offset to put the clocks on UTC.',
    solution: 'FLAX',
    steps: ['The three desks recorded local times. Comparing their clock faces would pick IRIS.', 'Subtract the offsets. REED is 08:12 UTC, FLAX is 08:30 UTC and IRIS is 08:08 UTC.', '08:30 is the latest arrival. FLAX is the parcel label to submit.']
  },
  {
    title: 'A torn catalogue',
    question: 'What word did the cataloguer split across three slips?',
    evidence: 'Drawer order / part / fragment\nTop       2 of 3    B\nMiddle    3 of 3    ER\nBottom    1 of 3    AM',
    hint: 'Use the part numbers to reconstruct the entry.',
    solution: 'AMBER',
    steps: ['Drawer order records where the slips were found. The part field records reading order.', 'Lay out parts 1, 2 and 3. Their fragments are AM, B and ER.', 'Joining the fragments gives AMBER. Each part occurs exactly once.']
  }
];

export function judge(entry, guess) {
  if (!guess.trim()) return 'empty';
  return guess.trim().toUpperCase() === entry.solution ? 'correct' : 'retry';
}

export function record(solved, index, verdict) {
  return verdict === 'correct' ? new Set([...solved, index]) : new Set(solved);
}