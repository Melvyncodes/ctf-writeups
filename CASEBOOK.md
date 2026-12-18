# Specimen Files: complete casebook

All exhibits are fictional. No network, account, target, or external tool is required. Each case includes its own evidence and worked solution.

## 1. The missing label

Which four-letter word belongs on the specimen box?

```text
Box label (decimal ASCII)
77   79   84   72

Reference strip
65=A   72=H   77=M   79=O   84=T
```

**Hint:** Look up each number separately. Keep the order on the label.

<details>
<summary>Worked solution</summary>

1. The label describes decimal ASCII, a table that pairs numbers with characters.
2. Match 77 to M and 79 to O. The last two values map to T and H.
3. Read left to right. MOTH uses all four values in their original order.

**Answer:** MOTH

</details>

## 2. The last arrival

Which parcel arrived last in absolute time?

```text
Arrival slip / same calendar date
REED   09:12 +01:00
FLAX   08:30 +00:00
IRIS   10:08 +02:00
```

**Hint:** Subtract each printed offset to put the clocks on UTC.

<details>
<summary>Worked solution</summary>

1. The three desks recorded local times. Comparing their clock faces would pick IRIS.
2. Subtract the offsets. REED is 08:12 UTC, FLAX is 08:30 UTC and IRIS is 08:08 UTC.
3. 08:30 is the latest arrival. FLAX is the parcel label to submit.

**Answer:** FLAX

</details>

## 3. A torn catalogue

What word did the cataloguer split across three slips?

```text
Drawer order / part / fragment
Top       2 of 3    B
Middle    3 of 3    ER
Bottom    1 of 3    AM
```

**Hint:** Use the part numbers to reconstruct the entry.

<details>
<summary>Worked solution</summary>

1. Drawer order records where the slips were found. The part field records reading order.
2. Lay out parts 1, 2 and 3. Their fragments are AM, B and ER.
3. Joining the fragments gives AMBER. Each part occurs exactly once.

**Answer:** AMBER

</details>

## 4. The twice-counted crate

Which crate appeared twice in the receiving ledger?

```text
Ledger (one line per scan)
08:01  OPAL
08:04  TEAL
08:07  LIME
08:12  TEAL
08:14  ONYX
```

**Hint:** Ignore the scan times and tally the crate labels.

<details>
<summary>Worked solution</summary>

1. The times identify separate scans, not separate crates.
2. OPAL, LIME and ONYX appear once each. TEAL appears at 08:04 and 08:12.
3. TEAL is the only repeated crate. The ledger alone does not explain why it was scanned twice.

**Answer:** TEAL

</details>

## 5. The incomplete return

Which specimen is checked out and has no matching return?

```text
Item register / PINES begins off-site
CHECKOUT  FERN
CHECKOUT  MOSS
RETURN    PINES
CHECKOUT  SAGE
RETURN    FERN
RETURN    SAGE
```

**Hint:** Mark each checkout that has a later return for the same label.

<details>
<summary>Worked solution</summary>

1. FERN and SAGE each have a checkout followed by a return.
2. PINES was already off-site and only appears as a return in this excerpt.
3. MOSS appears as a checkout, but nowhere as a return, so its return is not recorded.

**Answer:** MOSS

</details>

## 6. The overlay grid

Read the four marked cells in the overlay’s printed order. What four-character code appears?

```text
       1   2   3   4
 A     M   G   C   H
 B     U   A   L   S
 C     O   I   R   E
 D     T   P   Q   N

Overlay order: B3 A2 D2 C2
```

**Hint:** For B3, find row B and then column 3. Do not sort the overlay.

<details>
<summary>Worked solution</summary>

1. Row B, column 3 gives L. Row A, column 2 gives G.
2. Row D, column 2 gives P. Row C, column 2 gives I.
3. Keep the printed order. LGPI is a four-character archive code, not an English word.

**Answer:** LGPI

</details>

## 7. The verified batch

Which entry matches both independent audit cards?

```text
Entry    Box   Shelf   Pieces
CHALK    9     C       3
GLASS    9     B       3
BRASS    8     C       3
STONE    9     C       4

Audit card 1: box 9 and shelf C
Audit card 2: exactly 3 pieces
```

**Hint:** Find all matches to card 1 before applying card 2.

<details>
<summary>Worked solution</summary>

1. Card 1 requires both box 9 and shelf C, leaving CHALK and STONE.
2. Only CHALK has exactly 3 pieces. STONE has 4.
3. Both conditions must hold. CHALK is the verified entry.

**Answer:** CHALK

</details>
