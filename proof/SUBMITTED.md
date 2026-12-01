# Q4146: The asymptotic gap for connected sets in regular graphs

**Answer.** The proposed order is false. For finite simple graphs, with the order of limits in the source,
\[
2-c_d=\Theta(2^{-d}/d).
\]
The same order holds for the connected-dominating-set analogue \(\widetilde c_d\). The second statement is a companion, not a separate catalog solve.

**Exact source.** Cambie, Goedgebeur and Jooken, [The Maximum Number of Connected Sets in Regular Graphs](https://doi.org/10.37236/12625), Electronic Journal of Combinatorics 32(1) (2025), #P1.20, [§6, printed page 17 (PDF page 17)](https://emis.de/ft/35404#page=17): “could it be possible that \(c_d=2-\Theta(2^{-d})\)?” The latest [arXiv version v2, §6](https://arxiv.org/html/2311.00075v2#S6) retains it. This is a separate question from the Moore-graph conjecture. [Pinned catalog entry](https://github.com/10m-u/open-problems-catalog/blob/ca8d4d44ba3db527f19f28928c240168f545ecfe/problems/mathematics/combinatorics-graph-theory-part-3.md#q4146).

Let \(N(G)\) count nonempty vertex subsets inducing connected subgraphs and \(N_{\rm dom}(G)\) count those also dominating. For fixed \(d\), \(c_d\) is the limsup over admissible orders \(n\to\infty\) of the maximum of \(N(G)^{1/n}\) over \(d\)-regular graphs of order \(n\); use \(N_{\rm dom}\) for \(\widetilde c_d\).

## 1. The known upper bound on the base

If a connected set has size at least two, its trace on \(N[v]\) cannot be the singleton \(\{v\}\), since otherwise \(v\) is isolated in the induced graph. Thus at most \(2^{d+1}-1\) traces are possible. Take a uniformly random set from this family (if it is empty the counting bound is trivial). Every vertex occurs in exactly \(d+1\) closed neighborhoods. The entropy chain rule, applied in the same vertex order separately to each neighborhood, bounds the sum of neighborhood entropies below by \(d+1\) times the joint entropy: conditioning on the earlier vertices in a neighborhood cannot reduce entropy more than conditioning on all earlier vertices. Therefore
\[
N(G)\le n+(2^{d+1}-1)^{n/(d+1)}.
\]
This is the closed-neighborhood Shearer bound. Taking \(n\)-th roots and a limsup, then applying concavity of \(x\mapsto (1-x)^{1/(d+1)}\), gives
\[
2-c_d\ge 2\big(1-(1-2^{-(d+1)})^{1/(d+1)}\big)\ge \frac{2^{-d}}{d+1}.
\]
Since \(\widetilde c_d\le c_d\), the same lower bound holds for its gap.

## 2. Connected-set boundaries in a base expander

Take the \(p=5\) family of [Lubotzky–Phillips–Sarnak](https://courses.grainger.illinois.edu/cs598sgt/sp2015/LPS.pdf), pp. 261–263 and §§2–4, of connected simple \(6\)-regular Ramanujan graphs \(H\) with arbitrarily large order \(M\), girth tending to infinity, and second largest adjacency eigenvalue at most \(2\sqrt5\). Here graphs can be bipartite; the bottom eigenvalue is irrelevant. Restrict to girth greater than \(80\).

For \(A\subset V(H)\), let \(\partial A=N_H(A)\setminus A\), the set of vertices outside \(A\) adjacent to it. For \(s=|A|\le M/2\), write \(x=\mathbf 1_A-(s/M)\mathbf 1\), so \(x\perp\mathbf 1\). If \(T\) is the adjacency matrix then
\[
e(A,V(H)\setminus A)=x^{\mathsf T}(6I-T)x
\ge(6-2\sqrt5)s(1-s/M).
\]
Dividing by 6 to count distinct outside vertices gives \(|\partial A|\ge s/8\), since \((6-2\sqrt5)/12>1/8\).

If \(H[A]\) is connected and \(s\le79\), it is a tree by the girth bound. No outside vertex has two neighbors in \(A\): that would form a cycle with a tree path of length at most \(s-1\), giving cycle length at most \(s+1\le80\). Thus \(|\partial A|=6s-2(s-1)=4s+2\).

The number of connected \(s\)-sets is at most \(M\,6^{2(s-1)}\): choose a starting vertex and a walk that traverses each edge of a spanning tree twice. Its vertex set is exactly \(A\), so each connected set is represented by a walk and no such walk represents two different sets. Consequently, uniformly in \(H\) for sufficiently small \(q>0\),
\[
\sum_{\substack{1\le |A|\le M/2\\H[A]\text{ connected}}}q^{|\partial A|}
\le Mq^6 + O(Mq^{10}).
\]
Indeed singletons give \(Mq^6\); sizes \(2\) to \(79\) contribute at most \(Mq^{10}\sum_{s=2}^{79}6^{2(s-1)}\); and the tail is bounded by \(M\sum_{s\ge80}6^{2(s-1)}q^{s/8}\), at most \(2M\,6^{158}q^{10}\) once \(36q^{1/8}\le 1/2\). In particular all boundary sizes in this sum are at least six.

## 3. Blow up the base so that empty fibers are rare

For sufficiently large \(d\), set \(t=2\lfloor d/12\rfloor\) and \(r=d-6t\in\{0,\dots,11\}\); then \(r<t\). Replace each vertex of \(H\) by a fiber of \(t\) vertices and each base edge by a complete bipartite graph between its fibers. Put an \(r\)-regular simple graph in each fiber: on the cyclically ordered \(t\) vertices include offsets \(\pm1,\dots,\pm\lfloor r/2\rfloor\), and when \(r\) is odd include the antipodal matching. The graph \(G\) has degree exactly \(6t+r=d\) and order \(Mt\).

Choose a uniformly random subset of \(V(G)\). A fiber is *active* if the subset meets it; activations are independent and the failure probability is \(q=2^{-t}\). For every connected \(A\) with \(1\le |A|\le M/2\), require its external boundary \(\partial A\) to contain an active fiber. These are increasing events in the independent activity bits. [Harris's positive association inequality](https://doi.org/10.1017/S0305004100034241), iterated on their intersections, gives probability at least
\[
\prod_A (1-q^{|\partial A|})
\ge \exp\big(-M q^6(1+O(q^4))\big).
\]
For the last step, use \(-\log(1-u)\le u/(1-u)\), \(q^{|\partial A|}\le q^6\), and the sum bound. The constant is independent of \(H\) and \(d\).

On this event each base vertex has an active neighbor, by testing all singletons. The active set thus has at least two vertices. If disconnected, an active component of size at most \(M/2\) would have completely inactive external boundary, contrary to its test. The active fibers therefore induce a connected base subgraph. The chosen vertices in different active fibers are linked along its paths, and any two chosen vertices in the same fiber can use a chosen vertex in an active neighboring fiber. This yields a connected induced subgraph of \(G\). Moreover every vertex of \(G\) has a chosen neighbor in a different fiber, so the subset dominates.

Counting the selections that meet the event and taking \((Mt)\)-th roots, we obtain
\[
c_d\ge\widetilde c_d\ge 2\exp\big(- q^6(1+O(q^4))/t\big),
\]
by letting \(M\to\infty\) along the expander family with \(d\) fixed. Hence, as \(d\to\infty\),
\[
2-\widetilde c_d \le 2q^6(1+O(q^4))/t=O(2^{-d}/d),
\]
since \(q^6=2^{r-d}\), \(r\le 11\), and \(t\sim d/6\). With §1 this proves both orders. Along \(d\) divisible by 12 the construction gives \(2-\widetilde c_d\le(12+o(1))2^{-d}/d\), but it does not determine an optimal leading constant.

## Literature and overlap check (2026-11-30 UTC)

- The published version of record and latest arXiv revision both pose the asymptotic question. The paper's lower bounds use cyclic arrangements of finite gadgets and transfer matrices; the authors also point out that expansion could matter. Neither passage gives the bounds for external boundaries of connected sets in replicated expander fibers or derives the claimed rate.
- [Björklund–Husfeldt–Kaski–Koivisto, The Traveling Salesman Problem in Bounded Degree Graphs](https://www.cs.helsinki.fi/u/mkhkoivi/publications/talg-2011.pdf) and [Kangas–Kaski–Korhonen–Koivisto, On the Number of Connected Sets in Bounded Degree Graphs](https://doi.org/10.37236/7462) use the Shearer projection method for the universal upper bound on the base. That is credited prior work, in the opposite direction from disproving the proposed order.
- [Haslegrave, The Number and Average Size of Connected Sets in Graphs with Degree Constraints](https://doi.org/10.1002/jgt.22793) studies upper and lower bounds on growth rates; the connected-dominating-set construction cited by Cambie et al. gives a gap upper bound of order \(1/d\), not \(2^{-d}/d\).
- The spectral expansion estimate follows directly from the known Ramanujan family, and the correlation inequality is classical. The substantive step here is the high-girth finite-boundary estimate combined with the complete-bipartite fiber construction and a per-vertex exponential count. Neither the standard expansion estimate alone nor the known projection bound proves that construction's lower bound on \(c_d\).
- Searches for the title, DOI, \(2^{-d}/d\) rate, connected vertex-set enumeration, percolation, and expander blow-ups did not locate an exact prior result or a published theorem yielding the matching construction directly. This is a scoped novelty check, not a priority determination or peer review.

