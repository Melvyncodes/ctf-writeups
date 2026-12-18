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
  },
  {"title":"The twice-counted crate","question":"Which crate appeared twice in the receiving ledger?","evidence":"Ledger (one line per scan)\n08:01  OPAL\n08:04  TEAL\n08:07  LIME\n08:12  TEAL\n08:14  ONYX","hint":"Ignore the scan times and tally the crate labels.","solution":"TEAL","steps":["The times identify separate scans, not separate crates.","OPAL, LIME and ONYX appear once each. TEAL appears at 08:04 and 08:12.","TEAL is the only repeated crate. The ledger alone does not explain why it was scanned twice."]},
  {"title":"The incomplete return","question":"Which specimen is checked out and has no matching return?","evidence":"Item register / PINES begins off-site\nCHECKOUT  FERN\nCHECKOUT  MOSS\nRETURN    PINES\nCHECKOUT  SAGE\nRETURN    FERN\nRETURN    SAGE","hint":"Mark each checkout that has a later return for the same label.","solution":"MOSS","steps":["FERN and SAGE each have a checkout followed by a return.","PINES was already off-site and only appears as a return in this excerpt.","MOSS appears as a checkout, but nowhere as a return, so its return is not recorded."]},
  {"title":"The overlay grid","question":"Read the four marked cells in the overlay’s printed order. What four-character code appears?","evidence":"       1   2   3   4\n A     M   G   C   H\n B     U   A   L   S\n C     O   I   R   E\n D     T   P   Q   N\n\nOverlay order: B3 A2 D2 C2","hint":"For B3, find row B and then column 3. Do not sort the overlay.","solution":"LGPI","steps":["Row B, column 3 gives L. Row A, column 2 gives G.","Row D, column 2 gives P. Row C, column 2 gives I.","Keep the printed order. LGPI is a four-character archive code, not an English word."]},
  {"title":"The verified batch","question":"Which entry matches both independent audit cards?","evidence":"Entry    Box   Shelf   Pieces\nCHALK    9     C       3\nGLASS    9     B       3\nBRASS    8     C       3\nSTONE    9     C       4\n\nAudit card 1: box 9 and shelf C\nAudit card 2: exactly 3 pieces","hint":"Find all matches to card 1 before applying card 2.","solution":"CHALK","steps":["Card 1 requires both box 9 and shelf C, leaving CHALK and STONE.","Only CHALK has exactly 3 pieces. STONE has 4.","Both conditions must hold. CHALK is the verified entry."]}
];

export function judge(entry, guess) {
  if (!guess.trim()) return 'empty';
  return guess.trim().toUpperCase() === entry.solution ? 'correct' : 'retry';
}

export function record(solved, index, verdict) {
  return verdict === 'correct' ? new Set([...solved, index]) : new Set(solved);
}
