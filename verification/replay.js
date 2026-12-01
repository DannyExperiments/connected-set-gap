function popcount(n) {
  let count = 0;
  while (n) { n &= n - 1; count++; }
  return count;
}
function graph(n, edges) {
  const adj = Array(n).fill(0);
  for (const [a,b] of edges) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
  return adj;
}
function neighbors(adj, set) {
  let union = 0;
  for (let i=0;i<adj.length;i++) if (set & (1<<i)) union |= adj[i];
  return union;
}
function connected(adj, set) {
  if (!set) return false;
  let reach = set & -set;
  for (;;) {
    const next = reach | (neighbors(adj, reach) & set);
    if (next === reach) return reach === set;
    reach = next;
  }
}
function replay(name, n, edges, t) {
  const adj = graph(n, edges);
  const boundaries = [];
  for (let set=1;set<1<<n;set++) {
    if (popcount(set) <= n/2 && connected(adj,set)) {
      boundaries.push(neighbors(adj,set) & ~set);
    }
  }
  const options = 2n**BigInt(t)-1n;
  let good = 0n;
  let fromSupports = BigInt(n*t);
  for (let keep=0;keep<1<<n;keep++) {
    const size = popcount(keep);
    const connectedSupport = size >= 2 && connected(adj,keep);
    const weight = options**BigInt(size);
    if (connectedSupport) fromSupports += weight;
    if (boundaries.every(boundary => boundary & keep)) {
      if (!connectedSupport) throw Error('Boundary implication failed');
      good += weight;
    }
  }
  let num = 1n, den = 1n;
  for (const b of boundaries) {
    const base = 2n ** BigInt(t*popcount(b));
    num *= base - 1n;
    den *= base;
  }
  if (good*den < num*(2n**BigInt(n*t))) throw Error('Product bound failed');
  if (n*t <= 16) {
    const liftedEdges = [];
    for (const [a,b] of edges) for (let i=0;i<t;i++) for (let j=0;j<t;j++) {
      liftedEdges.push([a*t+i,b*t+j]);
    }
    const lift = graph(n*t,liftedEdges);
    let brute = 0n;
    for (let set=1;set<1<<(n*t);set++) if (connected(lift,set)) brute++;
    if (brute !== fromSupports) throw Error('Blow-up count failed');
  }
  console.log(name, t, boundaries.length, good.toString(), fromSupports.toString());
}
const complete4 = [];
for (let a=0;a<4;a++) for (let b=a+1;b<4;b++) complete4.push([a,b]);
const petersen = [];
for (let i=0;i<5;i++) {
  petersen.push([i,(i+1)%5],[i,5+i],[5+i,5+(i+2)%5]);
}
for (const t of [2,4,6]) {
  replay('K4',4,complete4,t);
  replay('Petersen',10,petersen,t);
}

