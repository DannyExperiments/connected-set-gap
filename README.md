# The connected-set growth gap in regular graphs

[![Exact diagnostic](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/diagnostics.yml/badge.svg)](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/diagnostics.yml) [![Partial Lean verification](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/lean.yml/badge.svg)](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/lean.yml) [![PDF build](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/pdf.yml/badge.svg)](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/pdf.yml) [![Repository verification](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/verify.yml/badge.svg)](https://github.com/DannyExperiments/connected-set-gap/actions/workflows/verify.yml) [![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24719972-blue)](https://doi.org/10.5281/zenodo.24719972)

The exponential growth bases for connected sets and connected dominating sets in $d$-regular graphs both differ from $2$ by order $2^{-d}/d$. The missing direction comes from a high-girth expander with replicated fibers and positive association.

[Paper](paper/main.pdf) · [Proof](proof/PROOF.md) · [Original question](https://backoffice.biblio.ugent.be/download/01JX2G6ASWTTEB9GFGK6D20HRY/01JX2G88SZZ8SQGXB6DR6J7E85#page=17) · [Literature review](audits/LITERATURE.md)

## Illustrated example

![Animated mathematical illustration](figures/guide.gif)

[Interactive guide](figures/guide.html)

This local picture shows a connected base region and a boundary fiber. Each base edge represents a complete bipartite join in the blown-up graph. A boundary test requires at least one active fiber outside the region. The drawing omits other incident edges.

## Verification

Lean checks the exact degree adjustment and the boundary count for a tree region. [Reproducibility](REPRODUCIBILITY.md) · [Evidence](CLAIMS_EVIDENCE_MATRIX.md) · [Status](STATUS.md)
