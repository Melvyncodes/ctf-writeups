# Specimen Files

A static capture-the-flag (CTF) workbook. Solve seven original museum evidence puzzles: character lookup, time normalization, fragment order, repeated ledger rows, unmatched events, grid coordinates, and a two-source cross-check. Pick a case, inspect the exhibit, submit a word and consult a hint or worked solution. The catalogue counts unique solves until refresh. Answers ship in the browser for self-study.

[Open Specimen Files](https://melvyncodes.github.io/ctf-writeups/)

## Run

From this folder run `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000/. Run `node --test` with Node 20+ to check evidence, grading and progress. No dependencies or accounts. Use the [written casebook](CASEBOOK.md) if you prefer a non-interactive version. These are safe introductory evidence exercises, not exploit demonstrations or assessments of real systems. Start reading cases.mjs for the exhibits and write-ups, app.mjs for the interaction, and cases.test.mjs to see each answer reconstructed.

## Design references

The small challenge catalogue and single-answer checks draw on [CryptoHack Introduction](https://cryptohack.org/challenges/introduction/). Keeping source evidence visible while working through a transformation draws on [CyberChef](https://gchq.github.io/CyberChef/). The case texts, solutions, code and museum layout were written for this project.
