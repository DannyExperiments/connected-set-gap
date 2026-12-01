# Reproducibility

- Run `node verification/replay.js` and compare [its receipt](receipts/replay.js.txt).

Use the pinned Lean version in `formalization/` and run `lean -DwarningAsError=true Supporting.lean`. Compare [the axioms receipt](receipts/lean-axioms.txt).

Build the two paper inputs with `latexmk -pdf main.tex` in `paper/`. The guide is self-contained. Verify artifacts with `shasum -a 256 -c SHA256SUMS.txt`.
