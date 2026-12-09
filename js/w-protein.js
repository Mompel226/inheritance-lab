/* ============================================================
   w-protein.js — "How a protein is made" (station `protein`, 17.1.5–17.1.8). Thirteen steps, each held until
   "Next step"; each picture is a part of the one before, enlarged, or the one before seen from further away:
     1 a body cell: membrane, cytoplasm, mitochondria, ribosomes, the nucleus;
     2 the nucleus: each chromosome a long thin thread; the gene, one short length of one thread;
     3 the gene enlarged: a long length of DNA, about 3,000 base pairs; outside it, DNA wound round histones;
     4 the start of the gene: the double helix; an enzyme (RNA polymerase) arrives and separates the strands;
     5 inside the enzyme: free bases arrive one at a time and pair with one strand (U with A); the mRNA grows, leaves
       the enzyme, and the DNA joins again behind it;
     6 the whole gene again: the enzyme moves along it, the mRNA grows to a copy of the whole gene, then both leave it;
     7 the nucleus: the mRNA moves to a pore (the gene stays);
     8 a pore enlarged: the two membranes, the pore's proteins; the mRNA passes through, one end first;
     9 the start of the mRNA in the cytoplasm: a ribosome forms from its two parts (RNA and protein), the first tRNA;
    10 a tRNA brings an amino acid: its three bases pair with three bases of the mRNA;
    11 the ribosome joins the amino acids (peptide bonds); the mRNA passes through it, three bases at a time;
    12 again and again: the chain grows (20 amino acids drawn; a real protein has hundreds);
    13 at the stop codon the chain is released, the ribosome separates, and the chain folds into its shape.
   Daniel, 4–5 Nov 2026: "it's just an image. I really want an animation, a good one, a professional one, a very detailed
   one … from gene to protein … you could show tRNA, you could show mRNA a bit more detail … [the ribosome is] a coil of RNA
   … two subunits … slowly zoom in into the nucleus … the gene is basically 1, 2, 3, 4, 5, 6 base pairs. That's not
   realistic." His lessons on js/w-zoom.js the same day hold here too: every zoom slow (TZ, about 3 s), each picture
   coming out of the part it enlarges, at its place and angle; new parts arrive, never appear; names wait until the motion
   stops (or point at parts that stay put) and point at a part on their own side.

   THE BIOLOGY, checked step by step (syllabus 0610 2026–28 17.1.5–17.1.8 asks for none of the detail: "knowledge of the
   details of transcription or translation is not required"; every detail beyond it carries its IB 2025 name):
   · the gene     thousands of base pairs (here 3,000: 520 units at 0.51 units a nanometre, 0.34 nm a base pair); outside
                  it, nucleosomes (11 nm) about every 200 base pairs; along it, fewer (an open, loosened gene), and none at
                  its start, where RNA polymerase binds (IB HL D1.2.13: the promoter)
   · copying      RNA polymerase (about 15 nm) opens about 12 base pairs of DNA (the transcription bubble), reads ONE
                  strand (the template), joins free RNA nucleotides that pair with it: C–G, G–C, T–A and A–U (IB D1.2.1,
                  D1.2.2); about 8 bases of the new RNA stay paired with the DNA, the rest leaves the enzyme, the 5' end
                  first; behind the enzyme the DNA closes again. The mRNA's bases are the gene's (coding strand) with U for
                  T; its first bases are GCCACC before the start codon AUG (a real "Kozak" start), and TATAAA lies about 30
                  base pairs before the gene (a TATA box)
   · export       mRNA leaves through a nuclear pore (about 120 nm across, a channel of about 40 nm) in the double
                  membrane, whose two membranes join round each pore (IB HL B2.2.6), the 5' end first
   · translation  the small subunit binds the mRNA's 5' end and moves to the start codon AUG, the initiator tRNA (Met)
                  pairs with it, then the large subunit joins (IB HL D1.2.17); two tRNAs on the ribosome at a time
                  (IB D1.2.6); anticodon pairs with codon (D1.2.7); one codon, three bases, one amino acid, the same codon
                  always the same amino acid (D1.2.8: AUG Met, GCU Ala, UCA Ser, GGU Gly); the new amino acid is joined by
                  a peptide bond and the ribosome moves three bases along the mRNA (D1.2.10); the empty tRNA leaves; the
                  chain leaves through the tunnel of the large subunit; at UAA (a stop codon) no tRNA fits, the chain is
                  released and the subunits separate; the chain folds into its shape (17.1.6; IB B1.2.7 HL)
   · drawn larger than real, and said so in the notes: the bases of mRNA and tRNA and the amino acids
     in steps 9–13; the DNA in the bubble is drawn untwisted. Everything is far slower than in a cell (RNA polymerase adds
     about 20–60 bases a second, a ribosome about 5 amino acids).
   SOURCES: syllabus 0610 2026–28 4.1.4, 17.1.5–17.1.8; IB Biology guide (2025) D1.2.1–D1.2.10, D1.2.13, D1.2.15, D1.2.17,
   B2.2.6, A1.2.7, B1.2.2. The cell, the nucleus, the chromosomes and the helix are drawn as js/w-zoom.js draws them
   (InhDraw), the same in every animation of the lab (Daniel, 5 Nov 2026: "do not confuse students with different
   animations that have different colors or different drawings").
   Every frame is a pure function of the time t (memory headless-raf-animations).
   ============================================================ */
(function (global) {
  'use strict';
  var L = global.CircLearn, K = global.WKit, D = global.InhDraw; if (!L || !K || !D || !D.coiled || !D.envelope) return;
  var n1 = K.n1, seg = K.seg, ease = K.ease, lerp = K.lerp, clamp01 = K.clamp01;
  var W = 340, H = 380, CX = 170, CY = 190, PI = Math.PI, TZ = 3.2;
  /* Each step's words in parts, each with its level (Daniel, 8 Nov 2026: "not all of the content is IGCSE level … make
     sure that in the step message that you show, exactly what is IGCSE and what is IB and what is beyond … Otherwise,
     they're going to go crazy"): 'ig' what the 0610 syllabus asks (17.1.1, 17.1.2, 17.1.5–17.1.8, 4.1.2, 4.1.4), always
     first; 'ib' / 'ibhl' what only the IB guide (2025) asks, SL or HL only (the statement in the comment); 'bey' what
     neither asks. The IB names stay in brackets in the pictures' names, as everywhere in the lab */
  var STEPS = [
    { h: 'A cell makes a protein', p: [
      ['ig', 'A cell from your body. It makes the **proteins** it needs, such as **enzymes**. The instructions for each protein are in a **gene**, in the **nucleus**.']] },
    { h: 'The gene, in the nucleus', p: [
      ['ig', 'Enlarged: the nucleus. Each **chromosome** is made of **DNA**: a long, very thin thread. The gene for this protein (yellow; not the ABO gene) is one short length of one thread.']] },
    { h: 'A gene: thousands of base pairs', p: [
      ['ig', 'Enlarged again: the gene. A **gene** is a length of DNA that codes for a protein.'], ['ig', '', 'card'],
      ['bey', 'A gene is usually **thousands of base pairs** long: this one has **about 3,000**. The next pictures show only its start.'],
      /* A1.2.13 (HL) */
      ['ib', 'The DNA is wound round small balls of protein, **histones**. Along a gene that is being transcribed there are fewer, and none at its start.']] },
    { h: 'An enzyme at the start of the gene', p: [
      ['ig', 'Enlarged again: the start of the gene. DNA is **two strands**, coiled together into a **double helix**. The bases pair: **A with T**, and **C with G**.'],
      /* D1.2.1 */
      ['ib', 'An enzyme, **RNA polymerase**, binds here. It separates the two strands for a short length by breaking the **hydrogen bonds** between their bases.'],
      /* D1.2.13 (HL) */
      ['ibhl', 'This start of the gene is the **promoter**. Proteins called **transcription factors** bind to it first; then RNA polymerase can bind.']] },
    { h: 'mRNA, a copy of the gene', p: [
      ['ig', '**Messenger RNA (mRNA)**, a **copy of the gene**, is made in the nucleus.', 'card'],
      /* D1.2.1, D1.2.2, A1.2.7 */
      ['ib', 'The enzyme, **RNA polymerase**, makes it (**transcription**). Free RNA nucleotides arrive, one at a time. Each forms **hydrogen bonds** with its **complementary** base on one strand of the DNA, the **template strand**: C in the DNA with G in the RNA, G with C, T with A, and **A in the DNA with U in the RNA**, because RNA has the base U instead of T. Behind the enzyme, the two strands of DNA join again.'],
      /* D1.2.12 (HL) */
      ['ibhl', 'RNA polymerase adds each nucleotide to the **3′ end** of the growing RNA, so the RNA is made in the **5′ to 3′** direction.']] },
    { h: 'A copy of the whole gene', p: [
      ['ig', 'The mRNA is a **copy of the whole gene**.'], ['ig', 'The **gene stays in the nucleus**.', 'card'],
      ['ib', 'RNA polymerase moves along the whole gene until the mRNA is thousands of bases long; then the mRNA and the enzyme separate from the DNA, which is not changed and can be transcribed again and again for the life of the cell. Not all genes are expressed at one time: transcription, the first stage of **gene expression**, is a key stage at which a cell starts or stops expressing a gene.'],
      /* D1.2.15 (HL) */
      ['ibhl', 'Before it leaves the nucleus, this first RNA (pre-mRNA) is modified, which is not drawn here: the **introns** are removed, the **exons** are spliced together, and a **5′ cap** and a **3′ poly-A tail** are added.']] },
    { h: 'To the cytoplasm', p: [
      ['ig', 'The **mRNA moves from the nucleus to the cytoplasm**.'],
      /* B2.2.6 (HL) */
      ['ib', 'The mRNA moves to a **pore** in the nuclear membrane (the membrane round the nucleus).']] },
    { h: 'Through a pore', p: [
      ['ig', 'The mRNA moves into the **cytoplasm**.'],
      /* B2.2.6 (HL) */
      ['ib', 'Enlarged: a pore. The nuclear membrane is **two membranes** (the **nuclear envelope**), with **pores** in it. The mRNA passes through a pore, one end first.'],
      /* B2.2.6 (HL) */
      ['ibhl', 'The pores are needed because the mRNA is **made in the nucleus**, but must reach the **ribosomes in the cytoplasm**.']] },
    { h: 'A ribosome forms on the mRNA', p: [
      ['ig', 'In the cytoplasm, the mRNA **passes through ribosomes**. Here the first one forms, at its start.'],
      /* D1.2.6 */
      ['ib', 'A ribosome has two parts, a **small subunit** and a **large subunit**, each made of RNA and protein. The mRNA binds to the small subunit.'],
      /* D1.2.17 (HL) */
      ['ibhl', 'The small subunit attaches at the **5′ end** of the mRNA, already carrying the first amino acid on a **tRNA** (the initiator tRNA). It moves along the mRNA to the **start codon**, AUG. Then the large subunit joins it.']] },
    { h: 'Inside a ribosome', p: [
      /* A2.1.6 (HL) */
      ['ibhl', 'Inside, a ribosome is mostly **RNA** (rRNA), with some proteins on its surface. Its RNA is a **ribozyme**: it **catalyses** the formation of the peptide bonds. Because RNA can store information, be replicated and catalyse reactions, many scientists think that it was the **first genetic material** of life.']] },
    { h: 'A small RNA brings an amino acid', p: [
      ['ig', 'The **sequence of bases** in the mRNA decides which amino acid comes next.', 'card'],
      /* D1.2.6–D1.2.9 */
      ['ib', 'Each small RNA, a **tRNA**, brings one **amino acid**: three bases of the tRNA (its **anticodon**) pair with three bases of the mRNA (a **codon**). One codon codes for one amino acid: here GCU codes for **alanine** (the key gives each one). The code is a **triplet** because 4 bases read in pairs give only 16 codes, too few for 20 amino acids; read in threes they give 64. So most amino acids have more than one codon: the code is **degenerate**. Almost every organism uses the same code: the code is **universal**.']] },
    { h: 'Joining the amino acids', p: [
      ['ig', 'The **mRNA passes through the ribosome**, and the **ribosome assembles amino acids** into a protein. The **sequence of bases** in the mRNA decides the **sequence of amino acids**.', 'card'],
      /* D1.2.10 */
      ['ib', 'Two tRNAs are in the ribosome at the same time, side by side. The new amino acid is joined to the growing chain by a **peptide bond**. Then the ribosome moves **one codon** (three bases) along the mRNA; the empty tRNA leaves, and the next one arrives with its amino acid.'],
      /* D1.2.17 (HL) */
      ['ibhl', 'The ribosome has three sites for tRNA: **A**, where a tRNA arrives with its amino acid; **P**, where the tRNA holds the growing chain; and **E**, where the empty tRNA leaves.']] },
    { h: 'The chain grows', p: [
      ['ig', 'One amino acid at a time, the chain grows. A **protein** is a chain of **amino acids**.'],
      ['bey', 'A ribosome adds about **5 amino acids each second**. A real protein has **hundreds of amino acids**; the one drawn here has only 20, of four kinds: methionine, alanine, serine and glycine.']] },
    { h: 'The chain folds into its shape', p: [
      ['ig', 'The chain folds into the **3D shape** of the protein: it turns once here, so you can see it is not flat.'], ['ig', '**Different sequences of amino acids** give **different shapes** to protein molecules.', 'card'],
      /* D1.2.8, D1.2.9 (the code's stop codons) */
      ['ib', 'At the end of the code, a **stop codon**, no tRNA fits. The chain is released, and the two subunits separate.']] }
  ];
  /* how long each step's motion runs, in seconds (the reader's time: the clock is given a pace of 1) */
  var DUR = [5, TZ + 4, TZ + 6, TZ + 9.6, TZ + 15.8, TZ + 12.8, TZ + 6.8, TZ + 8.8, TZ + 8.2, 4.5, 6.5, 8.4, 18, 13];
  var M = [0]; DUR.forEach(function (d, i) { M.push(M[i] + d); });
  /* each step's real motion, in model seconds (written by tools/flow-still.mjs --write; checked by it) */
  var MOTION = {"How a protein is made":[0,5.05,4.6,12.85,19,15.3,9.45,12,11.05,2.2,5.65,7.85,18,11.25]};
  var SEE = ['a body cell', 'its nucleus', 'one gene', 'the start of the gene', 'the gene being copied', 'the whole gene', 'the nucleus', 'a pore',
             'the start of the mRNA', 'inside a ribosome', 'a ribosome on the mRNA', 'a ribosome on the mRNA', 'the chain growing', 'the protein'];
  var WHERE = ['the whole cell', 'in the nucleus', 'in the nucleus', 'in the nucleus', 'in the nucleus', 'in the nucleus', 'from the nucleus to the cytoplasm',
               'from the nucleus to the cytoplasm', 'in the cytoplasm', 'in the cytoplasm', 'in the cytoplasm', 'in the cytoplasm', 'in the cytoplasm', 'in the cytoplasm'];
  var SIZE = ['about 25 µm (0.025 mm)', 'about 10 µm (0.01 mm)', 'about 0.7 µm (0.0007 mm)', 'about 20 nm (0.00002 mm)', 'about 8 nm (0.000008 mm)',
              'about 0.7 µm (0.0007 mm)', 'about 10 µm (0.01 mm)', 'about 300 nm (0.0003 mm)', 'about 40 nm (0.00004 mm)', 'about 40 nm (0.00004 mm)', 'about 40 nm (0.00004 mm)',
              'about 40 nm (0.00004 mm)', 'about 65 nm (0.000065 mm)', 'about 45 nm (0.000045 mm)'];

  /* ---------- small helpers ---------- */
  var pl = D.poly;
  /* the same path to 0.0001 of a unit: for a picture drawn enlarged in a zoom (pl's 0.1 of a unit, enlarged 70 times,
     put the gene picture's enzyme up to 7 px off the close-up's, 7 Nov 2026) */
  function plx(P) { return 'M' + P.map(function (p) { return r4(p[0]) + ' ' + r4(p[1]); }).join(' L'); }
  function op(o) { return o < .999 ? ' opacity="' + n1(Math.max(0, o) * 100) / 100 + '"' : ''; }
  function rot(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
  function mix(p, q, k) { return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; }
  function add(p, q) { return [p[0] + q[0], p[1] + q[1]]; }
  function dist(p, q) { var dx = q[0] - p[0], dy = q[1] - p[1]; return Math.sqrt(dx * dx + dy * dy); }
  function sstep(k) { k = clamp01(k); return k * k * (3 - 2 * k); }
  function loc(k, t) { return t - M[k]; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function dg(a) { return n1(a * 180 / PI); }
  var PANE = '<rect class="zm__pane" x="0" y="0" width="' + W + '" height="' + H + '" rx="14"/>';
  /* each picture paints its surroundings far beyond its edges, in the colour of the place it shows (outside the cell,
     cytoplasm, the inside of the nucleus), the same colour that place has in the picture before: no zoom shows the edge
     of a picture */
  function ground(cls) { return '<rect class="' + cls + '" x="-6000" y="-6000" width="12340" height="12380"/>'; }
  /* a line through points, measured along its length: at(s) gives the point, its angle and its normal (the tangent
     turned a quarter to the right) */
  function track(P) {
    var d = [0]; for (var i = 1; i < P.length; i++) d.push(d[i - 1] + dist(P[i - 1], P[i]));
    function at(s) {
      s = Math.max(0, Math.min(d[d.length - 1], s));
      var lo = 0, hi = d.length - 1;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (d[m] <= s) lo = m; else hi = m; }
      var k = (s - d[lo]) / ((d[hi] - d[lo]) || 1), a = P[lo], b = P[hi], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      return { p: mix(a, b, k), ang: ang, n: [-Math.sin(ang), Math.cos(ang)] };
    }
    function part(s0, s1, st) { var out = []; st = st || 2; for (var s = s0; s < s1; s += st) out.push(at(s).p); out.push(at(s1).p); return out; }
    function near(q) { var b = 0; P.forEach(function (p, i) { if (dist(p, q) < dist(P[b], q)) b = i; }); return d[b]; }
    return { P: P, d: d, len: d[d.length - 1], at: at, part: part, near: near };
  }
  /* a closed lumpy outline round (0, 0): rx, ry its half-sizes, lumps [[k, phase, size]…] */
  function blob(rx, ry, lumps, n) {
    var P = [];
    for (var i = 0; i < (n || 64); i++) {
      var a = i / (n || 64) * 2 * PI, f = 1;
      lumps.forEach(function (q) { f += q[2] * Math.sin(q[0] * a + q[1]); });
      P.push([rx * f * Math.cos(a), ry * f * Math.sin(a)]);
    }
    return P;
  }
  function closed(P) { return pl(P.concat([P[0]])) + ' Z'; }
  function place(P, c, a, s) { return P.map(function (p) { var q = rot([p[0] * (s || 1), p[1] * (s || 1)], a || 0); return [c[0] + q[0], c[1] + q[1]]; }); }
  /* a base's letter, on its block */
  function letter(x, y, b, size, o) {
    return '<text class="pt__lt pt__lt--' + b + '" x="' + n1(x) + '" y="' + n1(y) + '" font-size="' + size + '"' + op(o) + '>' + b + '</text>';
  }
  /* a base as a line from p to q (its colour by kind; U is mRNA's) */
  function baseLine(p, q, b, w) {
    return '<line class="dna__b dna__b--' + b + '" x1="' + n1(p[0]) + '" y1="' + n1(p[1]) + '" x2="' + n1(q[0]) + '" y2="' + n1(q[1]) + '" style="stroke-width:' + n1(w) + 'px"/>';
  }

  /* ======================= A, B: the cell and its nucleus (as js/w-zoom.js draws them) =======================
     The territories of the 46 chromosomes are w-zoom's (the same seeds and colours: two pairs coloured, orange from the
     mother, blue from the father, the rest grey). The gene followed is on the thread w-zoom follows, chromosome 9 from the
     mother (TER[0]), a yellow band along it. */
  /* long threads that fill the nucleus, as in "From a cell to a gene" (Daniel, 5 Nov 2026: "you have made changes in the
     first that you have not made in other animations"): the same territories, folds and fine wiggle (m) */
  var TER = [
    { who: 'mum', c: [110, 120], R: 64, n: 15, a: 0, m: 1.6, x: 0, len: 80, w: 13 },
    { who: 'dad', c: [236, 258], R: 64, n: 15, a: 35, m: 1.6, x: 28, len: 80, w: 13 },
    { who: 'mum', c: [98, 262], R: 54, n: 12, a: -50, m: 1.6, x: -40, len: 56, w: 11 },
    { who: 'dad', c: [240, 126], R: 54, n: 12, a: 70, m: 1.6, x: 64, len: 56, w: 11 },
    { who: 'faint', c: [175, 58], R: 38, n: 8, a: 15, m: 1.4, x: 80, len: 44, w: 9 },
    { who: 'faint', c: [172, 188], R: 50, n: 10, a: -20, m: 1.4, x: -15, len: 56, w: 10 },
    { who: 'faint', c: [168, 322], R: 38, n: 8, a: 50, m: 1.4, x: 30, len: 46, w: 9 },
    { who: 'faint', c: [290, 190], R: 28, n: 6, a: 90, m: 1.4, x: 5, len: 32, w: 8 },
    { who: 'faint', c: [52, 186], R: 30, n: 6, a: 10, m: 1.4, x: -70, len: 34, w: 8 }
  ];
  (function () {
    var R = K.rng(5);
    for (var tries = 0; tries < 1400 && TER.length < 24; tries++) {
      var r = 18 + R() * 14, c = [30 + R() * 280, 30 + R() * 320], ok = true;
      for (var k = 0; k < 12 && ok; k++) { var a = k * PI / 6, x = c[0] + r * Math.cos(a), y = c[1] + r * Math.sin(a); if (Math.pow((x - CX) / 140, 2) + Math.pow((y - CY) / 158, 2) > 1) ok = false; }
      TER.forEach(function (T) { if (dist(T.c, c) < (T.R + r) * .74) ok = false; });
      if (ok) TER.push({ who: 'faint', c: c, R: r, n: Math.max(4, Math.round(r / 4.4)), a: Math.round(R() * 180), m: 1.4, x: Math.round(R() * 180 - 90), len: Math.round(r * 1.2), w: 7 });
    }
  })();
  var TERB = TER;
  var BANDH = 5.5;                 /* half the gene's length along its thread in the nucleus (about 0.16 µm each way) */
  var PHB = 2;                     /* the threads lie still here, so the gene picture is exactly its thread, enlarged */
  /* the gene lies along the TOP fold of chromosome 9 from the mother (its name rises straight up from it, crossing no
     other fold; the gene picture then has the next fold below it only) */
  var GENEB = (function () {
    var T = TERB[0], P = D.territory(T, PHB), tr = track(P), q = [T.c[0], T.c[1] - .78 * T.R], bi = 0;
    P.forEach(function (p, i) { if (dist(p, q) < dist(P[bi], q)) bi = i; });
    var a = P[Math.max(0, bi - 2)], b = P[Math.min(P.length - 1, bi + 2)];
    return { tr: tr, s: tr.d[bi], p: P[bi], ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
  })();
  function geneB() { return GENEB; }
  function threadsB(ph, wd, lit, bw) {
    var out = '';
    for (var i = TERB.length - 1; i >= 1; i--) out += D.coiled(TERB[i], PHB, -1, wd);
    if (lit > 0) { var g = GENEB; out += '<path class="pt__gband" d="' + pl(g.tr.part(g.s - BANDH, g.s + BANDH, 1)) + '" stroke-width="' + bw + '"' + op(lit) + '/>'; }
    return out + D.coiled(TERB[0], PHB, -1, wd);
  }
  var CELL = (function () {
    var P = []; for (var i = 0; i < 90; i++) { var a = i / 90 * 2 * PI, r = 152 * (1 + .05 * Math.sin(3 * a + .4) + .03 * Math.sin(5 * a + 1.3)); P.push([CX + r * Math.cos(a), CY + r * Math.sin(a) * .92]); }
    return P;
  })();
  var NU1 = [186, 178, 58, 65], Z1 = 150 / 58;
  var MITO = [[72, 136, 30], [82, 262, -20], [134, 292, 60], [236, 280, 15], [290, 222, -70], [256, 120, 40], [126, 92, -10]];
  var RIBS = (function () {
    var R = K.rng(17), out = [];
    while (out.length < 70) {
      var a = R() * 2 * PI, f = .2 + .75 * Math.sqrt(R()), x = CX + Math.cos(a) * 134 * f, y = CY + Math.sin(a) * 120 * f;
      var dn = Math.pow((x - NU1[0]) / (NU1[2] + 8), 2) + Math.pow((y - NU1[1]) / (NU1[3] + 8), 2);
      if (dn > 1 && !MITO.some(function (m) { return dist(m, [x, y]) < 14; })) out.push([x, y]);
    }
    return out;
  })();
  /* the cell's outline in the nucleus picture (far beyond its edges): the cytoplasm round the nucleus */
  var CELLB = CELL.map(function (p) { return [CX + (p[0] - NU1[0]) * Z1, CY + (p[1] - NU1[1]) * Z1]; });
  function frameA(t) {
    var out = ground('zm__far') + '<path class="cellb" data-e="170,190,136,124" d="' + pl(CELL) + ' Z"/>';
    RIBS.forEach(function (p) { out += '<circle class="zm__rib" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="1.7"/>'; });
    MITO.forEach(function (m) {
      out += '<g transform="translate(' + m[0] + ' ' + m[1] + ') rotate(' + m[2] + ')"><ellipse class="mito" cx="0" cy="0" rx="10" ry="5"/>' +
        '<path class="zm__cr" d="M-6 -3.6 L-6 1.6 M-2 3.6 L-2 -1.6 M2 -3.6 L2 1.6 M6 3.6 L6 -1.6"/></g>';
    });
    out += D.envelope(NU1[0], NU1[1], NU1[2], NU1[3], 10);
    return out + '<g transform="translate(' + NU1[0] + ' ' + NU1[1] + ') scale(' + n1(1000 / Z1) / 1000 + ') translate(' + (-CX) + ' ' + (-CY) + ')">' + threadsB(t * .5, 2.4, 0, 0) + '</g>';
  }
  function labelsA() {
    var rr = RIBS.filter(function (p) { return p[0] > 250 && !MITO.some(function (m) { return dist(m, p) < 18 || (m[0] > p[0] - 8 && Math.abs(m[1] - p[1]) < 13); }); });
    var rb = rr.filter(function (p) { return p[1] > 140 && p[1] < 200; })[0] || rr[0];
    return [{ id: 'mem', text: 'cell membrane', x: CELL[45][0], y: CELL[45][1], side: 'L' },
            { id: 'cyt', text: 'cytoplasm', x: 54, y: 200, side: 'L', alts: [[50, 160], [58, 236], [66, 120], [80, 290]] },
            { id: 'rib', text: 'ribosomes: they make proteins', x: rb[0], y: rb[1], side: 'R', alts: rr.filter(function (p) { return p !== rb; }) },
            { id: 'nuc', text: 'nucleus', x: NU1[0] + NU1[2], y: NU1[1] - 10, side: 'R' },
            { id: 'mit', text: 'mitochondria', x: MITO[1][0] - 8.5, y: MITO[1][1] + 3, side: 'L', alts: [[MITO[0][0] - 8.7, MITO[0][1] - 5]] }];
  }

  /* the pore the mRNA leaves by, and how the nucleus turns to lie along it (the nucleus inside, below) */
  var PORE = (function () {
    var a = (11 + .3) * 2 * PI / 18, p = [CX + 150 * Math.cos(a), CY + 168 * Math.sin(a)], tg = [-150 * Math.sin(a), 168 * Math.cos(a)];
    var l = Math.sqrt(tg[0] * tg[0] + tg[1] * tg[1]); tg = [tg[0] / l, tg[1] / l];
    var inw = [CX - p[0], CY - p[1]]; if (-tg[1] * inw[0] + tg[0] * inw[1] < 0) tg = [-tg[0], -tg[1]];
    return { p: p, ang: Math.atan2(tg[1], tg[0]) };
  })();
  /* while this picture enlarges into the pore (step 8), its nuclear membrane is drawn as the pore picture draws it: two
     membranes (each a double layer of lipid) with the space between them, joined round each pore, each pore as wide as
     there; the plain outline, with its wider pores, fades. Enlarged, the plain pore was a pale gap wider than the close-up
     and showed on each side of it (Daniel, 7 Nov 2026: "I don't understand why you have white spaces on the side … it
     should be a whole phospholipid bilayer, and not having those clear separations there"). ENVB: the outline's
     ellipse (D.envelope's), sampled by length */
  var ENVB = (function () {
    var rx = 150, ry = 168, n = 1800, C = [], S = [0];
    for (var i = 0; i <= n; i++) {
      var a = i / n * 2 * PI, o = [Math.cos(a) / rx, Math.sin(a) / ry], l = Math.hypot(o[0], o[1]);
      C.push({ p: [CX + rx * Math.cos(a), CY + ry * Math.sin(a)], o: [o[0] / l, o[1] / l] });
      if (i) S.push(S[i - 1] + Math.hypot(C[i].p[0] - C[i - 1].p[0], C[i].p[1] - C[i - 1].p[1]));
    }
    return { C: C, S: S, n: n };
  })();
  function envB(o) {
    if (o <= .01) return '';
    var z = ZM[7].z, h = (EI - EO) / 2 / z, g = (ER + 22) / z, n = ENVB.n, S = ENVB.S, len = S[n], np = 18, lum = '', mem = '';
    /* the point at length s round the ellipse: where, its outward normal o, its tangent f (the way s grows) */
    var at = function (s) {
      s = ((s % len) + len) % len;
      var lo = 0, hi = n; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
      var k = (s - S[lo]) / ((S[hi] - S[lo]) || 1), A = ENVB.C[lo], B = ENVB.C[hi], q = mix(A.o, B.o, k), l = Math.hypot(q[0], q[1]);
      q = [q[0] / l, q[1] / l];
      return { p: mix(A.p, B.p, k), o: q, f: [-q[1], q[0]] };
    };
    function sOf(a) { var x = a / (2 * PI) * n, i = Math.floor(x); return S[i] + (x - i) * (S[i + 1] - S[i]); }
    /* the pores where D.envelope has them; between each two, one wall: its outer membrane, round the pore's side to its
       inner membrane, back, round the other side */
    var sp = []; for (var i = 0; i < np; i++) sp.push(sOf((i + .3) * 2 * PI / np));
    sp.push(sp[0] + len);
    /* near the pore the mRNA leaves by (pore 11, PORE), the membrane is straight, as the close-up draws it: within 6
       units, then back on the outline by 14 (on the curve it stood 2.7 of the close-up's units off at the window's
       edge) */
    var s11 = sp[11], P11 = at(s11), curve = at;
    at = function (s) {
      var c = curve(s), u = Math.abs(((s - s11) % len + 1.5 * len) % len - len / 2), w = u <= 6 ? 1 : u >= 14 ? 0 : sstep((14 - u) / 8);
      if (w <= 0) return c;
      var d = ((s - s11) % len + 1.5 * len) % len - len / 2, q = mix(c.o, P11.o, w), l = Math.hypot(q[0], q[1]); q = [q[0] / l, q[1] / l];
      return { p: mix(c.p, [P11.p[0] + d * P11.f[0], P11.p[1] + d * P11.f[1]], w), o: q, f: [-q[1], q[0]] };
    };
    for (i = 0; i < np; i++) {
      var s0 = sp[i] + g, s1 = sp[i + 1] - g, out = [], inn = [], P = [], st = (s1 - s0) / Math.ceil(s1 - s0), s, c, j, ph;
      for (s = s0; s <= s1 + 1e-6; s += st) { c = at(s); out.push(add(c.p, [c.o[0] * h, c.o[1] * h])); inn.push(add(c.p, [-c.o[0] * h, -c.o[1] * h])); }
      P = out.slice();
      c = at(s1); for (j = 1; j < 12; j++) { ph = j / 12 * PI; P.push(add(c.p, [h * (Math.cos(ph) * c.o[0] + Math.sin(ph) * c.f[0]), h * (Math.cos(ph) * c.o[1] + Math.sin(ph) * c.f[1])])); }
      P = P.concat(inn.reverse());
      c = at(s0); for (j = 1; j < 12; j++) { ph = j / 12 * PI; P.push(add(c.p, [-h * (Math.cos(ph) * c.o[0] + Math.sin(ph) * c.f[0]), -h * (Math.cos(ph) * c.o[1] + Math.sin(ph) * c.f[1])])); }
      mem += plx(P.concat([P[0]])) + ' Z ';
    }
    /* the pore picture's widths (pt__mem 8.5, pt__mem2 2.4), in this picture's units: enlarged z times they are the same */
    return '<g' + op(o) + '><path class="pt__lum" d="' + mem + '"/><path class="pt__mem" style="stroke-width:' + r4(8.5 / z) + 'px" d="' + mem + '"/>' +
      '<path class="pt__mem2" style="stroke-width:' + r4(2.4 / z) + 'px" d="' + mem + '"/></g>';
  }
  function frameB(t, z) {
    var lit = t < M[5] ? sstep(seg(loc(1, t), TZ + .4, TZ + 1.8)) : 1;
    /* enlarging into the pore (step 8): the membrane becomes the pore picture's, before the close-up shows (envB) */
    var hk = z && z.old && z.k === 7 ? seg(Math.pow(ZM[7].z, z.e), 1.4, 3.5) : 0;
    var out = ground('zm__far') + '<path class="pt__cellB" d="' + closed(CELLB) + '"/>' +
      (hk > 0 ? '<ellipse class="zm__nucl" cx="' + CX + '" cy="' + CY + '" rx="150" ry="168"/>' + D.envelope(CX, CY, 150, 168, 18, 1 - hk) + envB(hk) : D.envelope(CX, CY, 150, 168, 18)) +
      threadsB(PHB, 1.3, lit, 6);
    if (t >= M[6] - 1e-6) out += mrnaB(t, z);
    return out;
  }

  /* ======================= C: the gene, 0.7 µm across (1 nm = 0.51 units) =======================
     The DNA as a line 2 nm wide, wound round histones (beads, 11 nm) outside the gene; the gene (yellow) 3,000 base pairs
     = 520 units of DNA, folded to and fro along the line its band lay on in the nucleus (the picture's middle line); the
     same chromosome's next folds above and below. */
  /* units a nanometre: the nucleus picture .034, this one .51, the DNA pictures 42.5 (so every zoom is the real ratio) */
  var KB = .034, KC = .51, KD = 42.5, ZBC = KC / KB, KDC = KC / KD, GLEN = Math.round(3000 * .34 * KC);
  /* the nucleus picture enlarged 15 times round the gene's band, turned so the band lies along this picture's middle */
  function bToC(p) { var g = GENEB, q = rot([p[0] - g.p[0], p[1] - g.p[1]], -g.ang); return [CX + q[0] * ZBC, CY + q[1] * ZBC]; }
  /* the gene: 3,000 base pairs folded to and fro between the two ends of its band, as the lab draws a chromosome's
     thread (each fold its own height, a little askew); amp is found so that the gene is GLEN (520) units long */
  function geneFolds(A0, A1, amp) {
    var R = K.rng(7), n = 7, span = A1[0] - A0[0], P = [A0.slice()], y = A0[1];
    for (var i = 0; i < n; i++) {
      var x = A0[0] + span * (i + .5) / n + (R() - .5) * 6, sk = (R() - .5) * 7, up = i % 2 === 0;
      var to = i === n - 1 ? A1[1] : CY + (up ? -1 : 1) * amp * (.6 + .6 * R());
      P.push([x - sk, y], [x + (R() - .5) * 4, (y + to) / 2], [x + sk, to]);
      y = to;
    }
    P.push(A1.slice());
    return P;
  }
  var CTR = (function () {
    var g = GENEB, L0 = g.s - BANDH, L1 = g.s + BANDH, FL = 25;
    var left = g.tr.part(Math.max(0, L0 - FL), L0, .5).map(bToC), right = g.tr.part(L1, Math.min(g.tr.len, L1 + FL), .5).map(bToC);
    var A0 = left[left.length - 1], A1 = right[0], lo = 5, hi = 140, best = null;
    for (var it = 0; it < 30; it++) {
      var amp = (lo + hi) / 2, P = D.smooth(left.slice(0, -1).concat(geneFolds(A0, A1, amp)).concat(right.slice(1))), tq = track(P), gl = tq.near(A1) - tq.near(A0);
      if (gl < GLEN) lo = amp; else hi = amp;
      best = P;
    }
    var tr = track(D.resample(best, Math.round(track(best).len / 1.5)));
    tr.s0 = tr.near(A0); tr.s1 = tr.near(A1); tr.glen = tr.s1 - tr.s0;
    return tr;
  })();
  /* the rest of the same chromosome's thread, enlarged the same way: its folds next to the gene's, DNA wound round
     histones (only the parts inside the picture) */
  var NBR = (function () {
    var g = GENEB, L0 = g.s - BANDH - 25, L1 = g.s + BANDH + 25, runs = [], beads = [];
    [[0, L0], [L1, g.tr.len]].forEach(function (r) {
      if (r[1] - r[0] < 1) return;
      var P = D.resample(g.tr.part(r[0], r[1], .5).map(bToC), Math.round((r[1] - r[0]) * ZBC / 1.5)), cur = [];
      function inside(p) { return p[0] > -40 && p[0] < W + 40 && p[1] > -40 && p[1] < H + 40; }
      P.forEach(function (p, i) {
        if (inside(p)) { cur.push(p); if (i % 10 === 5) beads.push(p); }
        else if (cur.length) { if (cur.length > 1) runs.push(cur); cur = []; }
      });
      if (cur.length > 1) runs.push(cur);
    });
    return { runs: runs, beads: beads };
  })();
  var BEADS = (function () {
    var out = [], s;
    for (s = 4; s < CTR.s0 - 18; s += 15) out.push(s);
    for (s = CTR.s0 + 70; s < CTR.s1 - 40; s += 68) out.push(s);
    for (s = CTR.s1 + 18; s < CTR.len - 4; s += 15) out.push(s);
    return out.filter(function (s) { var p = CTR.at(s).p; return p[0] > -30 && p[0] < W + 30 && p[1] > -30 && p[1] < H + 30; });
  })();
  /* the coiled mRNA: one shape, drawn at its real size in the pore picture (E units), 0.6 times that in the gene picture,
     1/33 of it in the nucleus. v 0 its 3' end, in the middle; 1 its 5' end, outside */
  /* 7.6 turns: the coil is as long as the copy along the gene (about 590 units in the gene picture), so the mRNA never
     gets shorter as it coils (the audit, 6 Nov 2026: 2.6 turns held under a third of it); it ends where it always did */
  function spiralPt(v) { var th = v * 2 * PI * 7.6 + .3, r = 6 + 48 * v + 1.2 * Math.sin(v * 37); return [r * Math.cos(th), r * Math.sin(th) * .8]; }
  var QC = [120, 100];             /* where the mRNA coils, above the gene */
  var E2C = KC / 1.133;           /* the pore picture's units in this one */
  function enzC(t) { var e0 = (BP * NB + 20) * KDC; return CTR.s0 + e0 + (CTR.glen - e0) * seg(loc(5, t), TZ + .4, TZ + 9.4); }
  function relC(t) { return ease(seg(loc(5, t), TZ + 9.8, TZ + 12.2)); }
  /* the gene is yellow from the first moment of its picture: the same band as in the nucleus, enlarged (the audit, 6 Nov
     2026: it arrived grey and was then lit again from its start); the dashed mark at its start only in the steps that
     name it, with its name (Daniel, 6 Nov 2026: "there is a dotted line, and I don't know why that dotted line is there") */
  function startC(t) { return t < M[3] ? seg(loc(2, t), TZ + .4, TZ + 1.4) : 0; }
  function mrnaCpts(t) {
    var sE = enzC(t), rel = relC(t), pts = [];
    for (var b = CTR.s0; b <= sE + .01; b += 2.5) {
      var g = CTR.at(b), age = sE - b, off = 3 + 7 * (1 - Math.exp(-age / 60)) + 2.4 * Math.sin(b * .23 + 1) * (1 - Math.exp(-age / 30));
      var p = [g.p[0] - g.n[0] * off, g.p[1] - g.n[1] * off];
      /* it winds up from its first end: each part leaves the gene in turn, so the line is never squeezed shorter on its way */
      if (rel > 0) { var u = (b - CTR.s0) / CTR.glen, sp = spiralPt(1 - u); p = mix(p, [QC[0] + sp[0] * E2C, QC[1] + sp[1] * E2C], ease(clamp01(rel * 3 - 2 * u))); }
      pts.push(p);
    }
    return pts;
  }
  /* where names end in the gene picture: the top of the gene's last fold (named from the right), a bead of the DNA
     before the gene, clear of everything above it (named from above) */
  var GTOP = (function () { var b = null; for (var s = CTR.s0; s <= CTR.s1; s += 1) { var p = CTR.at(s).p; if (p[0] > 160 && p[0] < 240 && (!b || p[1] < b[1])) b = p; } return b; })();
  /* a bead on the chromosome's next fold, the lowest DNA in the picture: its name stands below it */
  var BEADN = (function () { var b = null; NBR.beads.forEach(function (p) { if (p[1] > CY + 60 && p[1] < H - 8 && p[0] > 20 && p[0] < W - 20 && (!b || Math.abs(p[0] - 250) < Math.abs(b[0] - 250))) b = p; }); return b || NBR.beads[0]; })();
  /* the gene picture's thread, close up in a zoom, drawn as the DNA of the close-up: its two strands (the back one paler),
     the bases between them in their colours, and the gene's yellow band from its start, the close-up's helix laid along
     the thread (its x at CTR.s0 + x·KDC, its y along the thread's normal), so the close-up continues it exactly (Daniel,
     6 Nov 2026: "all of the gray solid line should also be like the one that you have added in the middle"; "make sure
     that it's also highlighted in yellow the proper way"). Only the part the zoom shows: 300 px each way of sF. Where the
     close-up lies (7 units each way of sF) the thread runs straight along the zoom's direction ang, as the close-up's
     DNA does, and bends back to its own path by 14 units: the two meet with no kink */
  function helixC(zs, sF, ang) {
    var half = 300 / zs, a0 = Math.max(0, sF - half), a1 = Math.min(CTR.len, sF + half), ds = DP * KDC / 18, ph = phD(0), out = '';
    var base = CTR.at(sF).p, dir = [Math.cos(ang), Math.sin(ang)], nS = [-dir[1], dir[0]];
    function pt(s, off) {
      var g = CTR.at(s), u = Math.abs(s - sF), w = u <= 7 ? 1 : u >= 14 ? 0 : sstep((14 - u) / 7);
      var p = mix(g.p, [base[0] + (s - sF) * dir[0], base[1] + (s - sF) * dir[1]], w), n = mix(g.n, nS, w), l = Math.hypot(n[0], n[1]) || 1;
      return [p[0] + n[0] / l * off * KDC, p[1] + n[1] / l * off * KDC];
    }
    function xOf(s) { return (s - CTR.s0) / KDC; }
    var g0 = Math.max(a0, CTR.s0 - 7.5 * KDC), up = [], dn = [];
    for (var s = g0; s <= a1; s += ds) { up.push(pt(s, -(DA + 14))); dn.push(pt(s, DA + 14)); }
    if (up.length > 1) out += '<path class="pt__gzone" d="' + plx(up.concat(dn.reverse())) + ' Z"/>';
    var sw = ' style="stroke-width:' + r4(9 * KDC) + 'px"', runs = [[], []];
    [0, DG].forEach(function (sh, w) {
      var cur = null;
      for (var s = a0; s <= a1; s += ds) {
        var q = ph + sh + xOf(s) * 2 * PI / DP, p = pt(s, DA * Math.sin(q)), f = Math.cos(q) > 0;
        if (!cur || cur.f !== f) { cur = { f: f, P: cur ? [cur.P[cur.P.length - 1], p] : [p] }; runs[w].push(cur); } else cur.P.push(p);
      }
    });
    var back = '', front = '', mid = '';
    runs.forEach(function (R) { R.forEach(function (r) { if (r.P.length > 1) { var d = '<path class="dna__s zm__s7' + (r.f ? '' : ' zm__back') + '"' + sw + ' d="' + plx(r.P) + '"/>'; if (r.f) front += d; else back += d; } }); });
    for (var j = Math.ceil(xOf(a0) / BP); j <= Math.floor(xOf(a1) / BP); j++) {
      var x = j * BP, s2 = CTR.s0 + x * KDC, ya = DA * Math.sin(ph + x * 2 * PI / DP), yb = DA * Math.sin(ph + DG + x * 2 * PI / DP), m = (ya + yb) / 2;
      mid += baseLine(pt(s2, ya), pt(s2, m), coding(j), 5.6 * KDC) + baseLine(pt(s2, yb), pt(s2, m), template(j), 5.6 * KDC);
    }
    return out + back + mid + front;
  }
  function frameC(t, z) {
    var gl = z && z.old ? 0 : startC(t), out = ground('zm__nucl');
    /* in a zoom with the close-up of the DNA (into step 4, out of step 5), the thread is drawn as that DNA */
    var zs = z && z.e < 1 ? (z.old && z.k === 3 ? Math.pow(ZM[3].z, z.e) : !z.old && z.k === 5 ? Math.pow(ZM[5].z, 1 - z.e) : 1) : 1, hk = seg(zs, 2.5, 6);
    if (gl > 0) { var g0 = CTR.at(CTR.s0).p; out += '<path class="pt__start pt__startC" d="M' + n1(g0[0]) + ' ' + n1(g0[1] - 3) + ' L' + n1(g0[0]) + ' ' + n1(g0[1] - 26) + '"' + op(gl) + '/>'; }
    out += '<path class="pt__gene" d="' + pl(CTR.part(CTR.s0, CTR.s0 + CTR.glen, 2)) + '"' + op(1 - hk) + '/>';
    out += '<path class="dna__s pt__cdna" d="' + pl(CTR.P) + '"' + op(1 - hk) + '/>';
    NBR.runs.forEach(function (P) { out += '<path class="dna__s pt__cdna" d="' + pl(P) + '"/>'; });
    if (hk > 0) { var zf = ZM[z.k].F(); out += '<g' + op(hk) + '>' + helixC(zs, z.k === 3 ? CTR.s0 + 60 * KDC : CTR.s0 + CAMD.c[0] * KDC, zf.ang) + '</g>'; }
    NBR.beads.forEach(function (p) { out += '<circle class="zm__bead" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="2.8"/>'; });
    var copying = t >= M[5] - 1e-6, sE = copying ? enzC(t) : -1e9, moving = copying && loc(5, t) < TZ + 9.6;
    BEADS.forEach(function (s) {
      var g = CTR.at(s), d = Math.abs(s - sE), push = moving && d < 14 ? 6 * (1 - d / 14) : 0;
      out += '<circle class="zm__bead" cx="' + n1(g.p[0] + g.n[0] * push) + '" cy="' + n1(g.p[1] + g.n[1] * push) + '" r="2.8"/>';
    });
    if (copying) {
      var pts = mrnaCpts(t);
      if (pts.length > 1) out += '<path class="dna__s pt__mr pt__mrv" d="' + (zs > 1.2 ? plx : pl)(pts) + '"/>';
      /* the enzyme where the close-up has it, 30 of its units off the DNA's middle, so the zoom out of step 5 lands on it */
      var lv = ease(seg(loc(5, t), TZ + 9.6, TZ + 11.6)), g = CTR.at(sE), ep = [g.p[0] + 26 * lv - g.n[0] * 30 * KDC, g.p[1] - 58 * lv - g.n[1] * 30 * KDC];
      /* in the zoom out of step 5 the DNA near the close-up is drawn straight, as the close-up has it (helixC): there the
         enzyme lies on that straight DNA, turned as the close-up's last frame has it, until the thread is drawn again; on
         the bending thread it lay 21 px off and turned 0.59 rad (Daniel, 7 Nov 2026: "it feels like the enzyme is broken") */
      var ea = g.ang;
      if (hk > 0 && z && !z.old && z.k === 5) {
        var f5 = ZM[5].F(), sF = CTR.s0 + CAMD.c[0] * KDC, b5 = CTR.at(sF).p, dr = [Math.cos(f5.ang), Math.sin(f5.ang)], nS = [-dr[1], dr[0]], u = sE - sF;
        ep = mix(ep, [b5[0] + u * dr[0] - 30 * KDC * nS[0], b5[1] + u * dr[1] - 30 * KDC * nS[1]], hk);
        var da = f5.ang + .05 * Math.sin((M[5] - .001) * .6) - g.ang;
        ea = g.ang + hk * Math.atan2(Math.sin(da), Math.cos(da));
      }
      /* the enzyme at its real size here (about 12 nm), the shape of the close-up */
      var EP = place(ENZ, ep, ea, KDC);
      out += '<path class="pt__pol pt__polC" d="' + (zs > 1.2 ? plx(EP.concat([EP[0]])) + ' Z' : closed(EP)) + '"/>';
    }
    return out;
  }
  function labelsC(t) {
    var out = [], hi = GTOP, st = CTR.at(CTR.s0).p, bd = BEADN;
    if (t < M[5]) {
      if (startC(t) < .98) return [];
      out.push({ id: 'st', text: 'the start of the gene', x: st[0], y: st[1] - 26, side: 'L' });
      out.push({ id: 'his', text: 'DNA wound on proteins (IB: histones)', x: bd[0], y: bd[1] + 3, side: 'B' });
      out.push({ id: 'gene', text: 'the gene (yellow): about 3,000 base pairs', x: hi[0], y: hi[1] - 4, side: 'T' });
      return out;
    }
    if (relC(t) < .98) return [];
    var m = mrnaCpts(t), lft = m.reduce(function (a, p) { return p[0] < a[0] ? p : a; }, m[0]);
    out.push({ id: 'mr', text: 'mRNA: a copy of the whole gene', x: lft[0], y: lft[1], side: 'L' });
    out.push({ id: 'gene', text: 'the gene: it stays in the nucleus', x: hi[0], y: hi[1] - 4, side: 'T' });
    return out;
  }

  /* the mRNA in the nucleus (step 7): the coil of the gene picture at its real size, small, moving to the pore; its 5'
     end first along the pore's way in. It shrinks and grows only with the camera, never drawn larger than real
     (Daniel, 6 Nov 2026: "you show the DNA copy being small, and then suddenly you make it huge … Just leave it small,
     but then when you uncoil it, you see the filament leaving the pore … don't make it bigger") */
  var E2B = 1 / 33.3;
  function mrnaB(t, z) {
    var g = geneB(M[6] * .5), q0 = add(g.p, rot([(QC[0] - CX) / ZBC, (QC[1] - CY) / ZBC], g.ang));
    var X = 1;
    var k = ease(seg(loc(6, t), TZ + .5, TZ + 5)), lead = ease(seg(loc(6, t), TZ + 4.4, TZ + 6.2));
    var a = lerp(g.ang, PORE.ang, k), home = add(PORE.p, rot([ESPC[0] - CX, ESPC[1] - CY], PORE.ang).map(function (v) { return v * E2B * X; }));
    var c = mix(q0, home, k), pts = [];
    for (var v = 0; v <= 1.0001; v += .005) { var sp = spiralPt(v); pts.push(add(c, rot([sp[0] * E2B * X, sp[1] * E2B * X], a))); }
    var out = '<path class="dna__s pt__mr pt__mrv" d="' + pl(pts) + '"/>';
    if (lead > 0) {
      /* the 5' end, from the coil to the middle of the pore, along the way the pore picture draws it */
      var s1 = ETR.sF0, s0 = ETR.sSp, sEnd = lerp(s0, s1, lead), P = ETR.part(s0, sEnd, 3).map(function (p) { return add(PORE.p, rot([(p[0] - CX) * E2B * X, (p[1] - CY) * E2B * X], PORE.ang)); });
      out += '<path class="dna__s pt__mr pt__mrv" d="' + pl(P) + '"/>';
    }
    return out;
  }
  function labelsB(t) {
    if (t < M[5]) {
      if (loc(1, t) < TZ + 1.8) return [];
      var a = D.territory(TERB[0], PHB)[0], g = GENEB;
      return [{ id: 'chr', text: 'chromosome 9 from the mother: a long, very thin thread of DNA', x: a[0], y: a[1], side: 'L' },
              { id: 'gene', text: 'the gene for this protein (yellow)', x: g.p[0], y: g.p[1] - 2, side: 'T' },
              { id: 'mem', text: 'the nuclear membrane (the membrane round the nucleus)', x: CX + 150, y: CY - 30, side: 'R' }];
    }
    if (loc(6, t) < TZ + 6.2) return [];
    var gg = GENEB;
    return [{ id: 'gene', text: 'the gene: it stays in the nucleus', x: gg.p[0], y: gg.p[1] - 2, side: 'T' },
            { id: 'mr', text: 'mRNA, at a pore', x: PORE.p[0] + 6, y: PORE.p[1] + 8, side: 'L' },
            { id: 'mem', text: 'the nuclear membrane (the membrane round the nucleus)', x: CX + 150, y: CY - 30, side: 'R' }];
  }

  /* ======================= D: the DNA at the start of the gene (8 nm across when close: 42.5 units a nm) =======================
     The helix as w-zoom draws it (A 40, one turn 150 units = 10 base pairs, two grooves); base pair j at x = 15 j, the gene
     starting at j = 0. The coding strand above, the template strand below. */
  var DY = 190, DA = 40, DP = 150, DG = 2.4, BP = 15, NB = 18, DT = .8;
  var MRNA = 'GCCACC' + 'AUGGCUUCAGGUGCUGGUUCAGCUUCAGGUGGUGCUUCAAUGGCUGGUUCAGCUGGUUCA' + 'UAA' + 'GCAUCCGGAUUACGCUAGCAUCCGGAUUCG';
  var UP = ('GCGTAGCTG' + 'TATAAAAG' + 'GCGCTGAGTCCAGCATGCCTCAG').slice(-40), FILL = 'ATGCCATGTACGGATCCTAGCTAGGCATTCAGCATGAC';
  function coding(j) { if (j < 0) return j >= -40 ? UP.charAt(j + 40) : FILL.charAt((-j * 7) % FILL.length); return j < MRNA.length ? MRNA.charAt(j).replace('U', 'T') : FILL.charAt(j % FILL.length); }
  function template(j) { return D.PAIR[coding(j)]; }
  /* the bases are there from the first moment, as the picture zooms in (the audit, 6 Nov 2026: they were coloured only
     after the zoom; DNA always has its bases) */
  function litD(t) { return 1; }
  function landD(t) { return t < M[4] ? ease(seg(loc(3, t), TZ + 2.4, TZ + 6.0)) : 1; }
  function openD(t) { return t < M[4] ? sstep(seg(loc(3, t), TZ + 6.4, TZ + 8.8)) : 1; }
  function x0D(t) { return t < M[4] ? 0 : NB * seg(loc(4, t), TZ + .6, TZ + .6 + NB * DT); }
  function tOfX(x) { return M[4] + TZ + .6 + x * DT; }
  function enzX(t) { return BP * x0D(t) + 20; }
  function enzY(t) { return lerp(DY - 900, DY - 30, landD(t)); }
  /* the helix stands still: a turning helix moved every base along it (Daniel, 6 Nov 2026: "it's sliding") */
  function phD(t) { return .3; }
  /* the camera settles over the middle of the enzyme's way and stays there: the DNA holds still and the enzyme moves
     along it, as in a cell (Daniel, 6 Nov 2026: a camera that followed the enzyme made "the nucleotide bases moving
     along … it's sliding") */
  var CAMD = { s: .84, c: [BP * NB / 2 + 20, DY - 18] };
  function camD(t) {
    var c4 = [60, DY];
    if (t < M[4]) return { s: .4, c: c4 };
    var e = ease(seg(loc(4, t), 0, TZ));
    return { s: .4 * Math.pow(CAMD.s / .4, e), c: mix(c4, CAMD.c, e) };
  }
  /* how far the strands are held apart at x: the bubble from 10 base pairs behind the enzyme's newest base to 2 ahead */
  function bub(x, x0, ob) { var xu = BP * (x0 - 10), xd = BP * (x0 + 2); return ob * sstep((x - xu + 44) / 44) * sstep((xd + 44 - x) / 44); }
  function yA(x, ph, b) { return lerp(DY + DA * Math.sin(ph + x * 2 * PI / DP), DY - 76, b); }
  function yB(x, ph, b) { return lerp(DY + DA * Math.sin(ph + DG + x * 2 * PI / DP), DY + 50, b); }
  var ENZ = blob(250, 205, [[3, .4, .06], [5, 1.3, .04], [2, 2.2, .05], [7, .7, .02]], 72);
  /* the shortest distance from point p to the segment a–b */
  function segD(p, a, b) { var v = [b[0] - a[0], b[1] - a[1]], w = [p[0] - a[0], p[1] - a[1]], k = Math.max(0, Math.min(1, (v[0] * w[0] + v[1] * w[1]) / ((v[0] * v[0] + v[1] * v[1]) || 1))); return Math.hypot(w[0] - k * v[0], w[1] - k * v[1]); }
  /* the new RNA: base j's backbone point and the direction of its base. Paired (the last 8 made) above the template
     strand; older ones leave the enzyme along its way out, the first made (the 5' end) leading */
  function rnaAt(j, x0) {
    var ex = (x0 - 8 - j) * BP;
    if (ex <= 0) return { b: [j * BP, DY - 10], d: [0, 1] };
    var h0 = (x0 - 8) * BP, R0 = 40, q = ex / R0;
    if (q < PI / 2) return { b: [h0 - R0 * Math.sin(q), DY - 10 - R0 * (1 - Math.cos(q))], d: rot([0, 1], q) };
    return { b: [h0 - R0, DY - 10 - R0 - (ex - R0 * PI / 2)], d: [-1, 0] };
  }
  /* the free bases (IB: RNA nucleotides): each arrives from outside to a place near the enzyme, waits, and moves to its
     place when its turn comes */
  var POOL = [[40, 128], [104, 150], [160, 112], [-6, 168]];
  function spawnT(j) { return j < 3 ? M[4] + .4 + .7 * j : tOfX(j - 3.2); }
  function nucleotide(j, t, x0) {
    var t0 = spawnT(j); if (t < t0) return null;
    var ex = enzX(t), ey = DY - 30, ps = [ex + POOL[j % 4][0] + 3 * Math.sin(t * 1.7 + j), ey + POOL[j % 4][1] + 3 * Math.cos(t * 1.3 + 2 * j)];
    var ang = .7 * Math.sin(t * .9 + j * 2) + .4, k = ease(seg(t, t0, t0 + 1.6));
    var p = mix([ex + 330, ey + 330], ps, k);
    if (j < NB && x0 > j) {
      var g = ease(Math.min(1, (x0 - j) / .85)), slot = [j * BP, DY - 10];
      var go = [ex + POOL[j % 4][0], ey + POOL[j % 4][1]];
      if (g >= 1) return null;                                  /* joined: drawn as part of the mRNA */
      var mid = [lerp(go[0], slot[0], .5) + 30, lerp(go[1], slot[1], .5) + 40];
      p = [lerp(lerp(go[0], mid[0], g), lerp(mid[0], slot[0], g), g), lerp(lerp(go[1], mid[1], g), lerp(mid[1], slot[1], g), g)];
      ang = lerp(ang, 0, g);
    }
    return { b: p, d: rot([0, 1], ang), base: MRNA.charAt(j) };
  }
  function frameD(t) {
    var cam = camD(t), s = cam.s, c = cam.c, ph = phD(t), lit = litD(t), ob = openD(t), x0 = x0D(t), lo = seg(s, .55, .8);
    var xl = c[0] - (CX + 40) / s, xr = c[0] + (CX + 40) / s, st = s < .7 ? 3 : 2;
    var out = ground('zm__nucl') + '<g transform="translate(' + CX + ' ' + CY + ') scale(' + r4(s) + ') translate(' + n1(-c[0]) + ' ' + n1(-c[1]) + ')">';
    out += '<rect class="pt__gzone" x="-7.5" y="' + (DY - DA - 14) + '" width="' + n1(Math.max(0, xr + 7.5)) + '" height="' + (2 * DA + 28) + '" rx="8"/>';
    var sk = t < M[4] ? seg(openD(t), .9, 1) : 0;
    if (sk > 0) out += '<path class="pt__start" d="M-7.5 ' + (DY - 140) + ' L-7.5 ' + (DY + DA + 40) + '"' + op(sk) + '/>';
    var land = landD(t);
    if (land > 0) out += '<path class="pt__pol" d="' + closed(place(ENZ, [enzX(t), enzY(t)], .05 * Math.sin(t * .6))) + '"/>';
    /* the two strands, in runs behind (paler) or in front of the bases; where the bubble holds them apart, in front */
    function runs(fy, sh) {
      var R = [], cur = null;
      for (var x = xl; x <= xr; x += st) {
        var b = bub(x, x0, ob), p = [x, fy(x, ph, b)], f = b > .5 || Math.cos(ph + sh + x * 2 * PI / DP) > 0;
        if (!cur || cur.f !== f) { cur = { f: f, P: cur ? [cur.P[cur.P.length - 1], p] : [p] }; R.push(cur); } else cur.P.push(p);
      }
      return R;
    }
    var rr = runs(yA, 0).concat(runs(yB, DG)), mid = '', lets = '';
    /* the mRNA made so far: the part that has left the DNA (the 5' end first) lies behind it, leaving through the
       enzyme; the last 8 bases made stay paired with the template strand, in front */
    var made = [], gone = [], held = [];
    for (var i = 0; i < NB && x0 >= i + .85; i++) { made.push(i); (x0 - 8 - i > 0 ? gone : held).push(i); }
    /* every base of the mRNA stays drawn, with its letter, all the way out: never lost behind the DNA and found again
       (Daniel, 6 Nov 2026: "some of the bases on the left are lost, and then they are regained") */
    function rnaPart(list) {
      var o = '';
      list.forEach(function (i) {
        var r = rnaAt(i, x0), e = add(r.b, [r.d[0] * 30, r.d[1] * 30]);
        o += baseLine(r.b, e, MRNA.charAt(i), 12);
        if (lo > 0) lets += letter((r.b[0] + e[0]) / 2, (r.b[1] + e[1]) / 2, MRNA.charAt(i), 12, lo);
      });
      return o;
    }
    rr.forEach(function (r) { if (!r.f && r.P.length > 1) out += '<path class="dna__s zm__s7 zm__back" d="' + pl(r.P) + '"/>'; });
    /* where the leaving mRNA lies in front of the DNA, its bases cover the DNA's: the DNA's letters there are not drawn, so
       a letter never stands on a letter (the audit, 6 Nov 2026: a "knot" of letters at the bubble's left end) */
    var cover = gone.map(function (i) { var r = rnaAt(i, x0); return [r.b, add(r.b, [r.d[0] * 30, r.d[1] * 30])]; });
    function under(p) { for (var u = 0; u < cover.length; u++) if (segD(p, cover[u][0], cover[u][1]) < 11) return true; return false; }
    for (var j = Math.ceil(xl / BP); j <= Math.floor(xr / BP); j++) {
      var x = j * BP, b = bub(x, x0, ob), ya = yA(x, ph, b), yb = yB(x, ph, b), m = (ya + yb) / 2, w = lerp(5.6, 12, b);
      var ae = lerp(lerp(ya, m, lit), ya + 30, b), be = lerp(lerp(yb, m, lit), yb - 30, b), ca = coding(j), cb = template(j);
      if (lit > 0) mid += baseLine([x, ya], [x, ae], ca, w) + baseLine([x, yb], [x, be], cb, w);
      if (lo > 0 && Math.abs(ae - ya) > 20 && !under([x, (ya + ae) / 2])) lets += letter(x, (ya + ae) / 2, ca, 12, lo);
      if (lo > 0 && Math.abs(be - yb) > 20 && !under([x, (yb + be) / 2])) lets += letter(x, (yb + be) / 2, cb, 12, lo);
    }
    out += mid + rnaPart(held);
    if (held.length > 1) out += '<path class="dna__s zm__s7 pt__rna" d="' + pl(held.map(function (i) { return rnaAt(i, x0).b; })) + '"/>';
    if (made.length) out += '<circle class="pt__nt" cx="' + n1(rnaAt(made[made.length - 1], x0).b[0]) + '" cy="' + (DY - 10) + '" r="5.5"/>';
    rr.forEach(function (r) { if (r.f && r.P.length > 1) out += '<path class="dna__s zm__s7" d="' + pl(r.P) + '"/>'; });
    /* the part of the mRNA that has left the DNA: in front, so its bases are seen leaving */
    if (gone.length) out += '<path class="dna__s zm__s7 pt__rna" d="' + pl(gone.concat(held.slice(0, 1)).map(function (i) { return rnaAt(i, x0).b; })) + '"/>' + rnaPart(gone);
    /* the free bases */
    for (var n = 0; n < NB + 3; n++) {
      var q = nucleotide(n, t, x0); if (!q) continue;
      var e2 = add(q.b, [q.d[0] * 30, q.d[1] * 30]);
      out += baseLine(q.b, e2, q.base, 12) + '<circle class="pt__nt" cx="' + n1(q.b[0]) + '" cy="' + n1(q.b[1]) + '" r="5.5"/>';
      if (lo > 0) lets += letter((q.b[0] + e2[0]) / 2, (q.b[1] + e2[1]) / 2, q.base, 12, lo);
    }
    return out + lets + '</g>';
  }
  function toD(t, x, y) { var cm = camD(t); return [CX + cm.s * (x - cm.c[0]), CY + cm.s * (y - cm.c[1])]; }
  function labelsD(t) {
    var out = [];
    if (t < M[4]) {
      if (openD(t) < .97) return [];
      /* the helix named from above where its front strand is highest, right of the enzyme */
      /* the helix named at the picture's right edge, where its front strand is (its line runs over nothing else) */
      var ph = phD(t), x4 = 60 + (W - 6 - CX) / .4;
      var p1 = toD(t, enzX(t) + 214, enzY(t) - 104), p2 = toD(t, -7.5, DY - 140), p3 = toD(t, -75, DY + 54), p4 = toD(t, x4, yA(x4, ph, 0));
      out.push({ id: 'pol', text: 'an enzyme (IB: RNA polymerase)', x: p1[0], y: p1[1], side: 'R' });
      out.push({ id: 'st', text: 'the start of the gene', x: p2[0], y: p2[1], side: 'L' });
      out.push({ id: 'sep', text: 'the two strands, held apart', x: p3[0], y: p3[1], side: 'B' });
      out.push({ id: 'dna', text: 'DNA: a double helix', x: p4[0], y: p4[1], side: 'R' });
      return out;
    }
    /* the enzyme moves along the DNA: its names wait until it stops (never a name on a moving part) */
    if (loc(4, t) < TZ + .6 + NB * DT + .2) return [];
    var ex = enzX(t), a = toD(t, ex - 132, DY + 50), c = toD(t, ex - 12, DY - 76), d = toD(t, ex - 215, yB(ex - 215, phD(t), 0));
    out.push({ id: 'tpl', text: 'one strand is copied (IB: template strand)', x: a[0], y: a[1] + 5, side: 'B' });
    out.push({ id: 'oth', text: 'the other strand', x: c[0], y: c[1] - 5, side: 'T' });
    {
      /* the mRNA named where its first end leaves the enzyme, above the DNA (a line to its paired bases would cross the
         DNA behind the enzyme) */
      var f5 = rnaAt(0, NB).b, b = toD(t, f5[0], f5[1] - 5), ph5 = phD(t);
      out.push({ id: 'mr', text: 'the new mRNA', x: b[0], y: b[1], side: 'T' });
      out.push({ id: 'cls', text: 'behind the enzyme, the DNA joins again', x: d[0], y: d[1], side: 'L',
                 alts: [toD(t, ex - 200, yA(ex - 200, ph5, 0)), toD(t, ex - 230, yB(ex - 230, ph5, 0)), toD(t, ex - 190, yB(ex - 190, ph5, 0))] });
      var q = nucleotide(NB + 1, t, x0D(t)), f = toD(t, q.b[0] + 6, q.b[1]);
      out.push({ id: 'free', text: 'free bases (IB: RNA nucleotides)', x: f[0], y: f[1], side: 'R' });
      /* the enzyme named too, inside its body, right of the bubble (Daniel, 8 Nov 2026: "you're showing the enzyme, but I
         don't see the name of the enzyme") */
      var ey = enzY(t), pz = toD(t, ex + 25, ey - 150);
      out.push({ id: 'pol', text: 'the enzyme that makes mRNA (IB: RNA polymerase)', x: pz[0], y: pz[1], side: 'R',
                 alts: [toD(t, ex + 60, ey + 106), toD(t, ex + 55, ey - 100)] });
    }
    return out;
  }

  /* ======================= E: a pore, 300 nm across (1 nm = 1.13 units) =======================
     The two membranes (each a double layer of lipid), joined round the pore; the pore's proteins (rings, threads into
     the cytoplasm, a basket into the nucleus); the mRNA, coiled in the nucleus, its 5' end first through the pore. */
  var EO = CY - 22, EI = CY + 22, ER = 52, ESPC = [118, 312];
  var ETR = (function () {
    var P = [];
    for (var v = 0; v <= 1.0001; v += .0025) P.push(add(ESPC, spiralPt(v)));
    var lead = [[104, 272], [126, 262], [152, 270], [CX, 266], [CX, 244], [CX, 222], [CX, 200], [CX, 180], [CX, 160], [CX, 144], [CX - 6, 124],
                [CX - 26, 108], [CX - 62, 98], [72, 95], [30, 99], [-10, 104], [-60, 108]];
    var Q = D.smooth(P.concat(lead)), tr = track(D.resample(Q, Math.round(track(Q).len / 1.5)));
    tr.sSp = tr.near(add(ESPC, spiralPt(1)));
    tr.sF0 = tr.near([CX, CY]);
    tr.sF1 = tr.sF0 + 236;
    return tr;
  })();
  function frontE(t) { return t < M[7] ? ETR.sF0 : ETR.sF0 + 236 * ease(seg(loc(7, t), TZ + .5, TZ + 8.3)); }
  function wall(x0, xa, sw) {
    return 'M' + x0 + ' ' + EO + ' L' + xa + ' ' + EO + ' A22 22 0 0 ' + sw + ' ' + xa + ' ' + EI + ' L' + x0 + ' ' + EI;
  }
  /* the ribosome's two parts (F units): drawn here at 1/7.5, waiting in the cytoplasm */
  var SSH = blob(96, 34, [[3, .2, .05], [2, 2.6, .07], [5, 1.1, .03]], 60), LSH = blob(104, 74, [[3, 1.9, .06], [4, .3, .04], [2, 1.2, .05], [6, 2.4, .02]], 64);
  var EF = { z: 7.5 };
  function fToE(p) { return add(EF.ref, rot([(p[0] - FREF[0]) / EF.z, (p[1] - FREF[1]) / EF.z], EF.ang)); }
  var EDECO = [[262, 66, .3], [304, 128, -.4], [226, 140, 1.1]];
  function frameE(t) {
    var out = '<rect class="zm__cyto" x="-6000" y="-6000" width="12340" height="' + (6000 + CY) + '"/><rect class="zm__nucl" x="-6000" y="' + CY + '" width="12340" height="6400"/>';
    var xa = CX - ER - 22, xb = CX + ER + 22;
    out += '<path class="pt__lum" d="' + wall(-3000, xa, 1) + ' Z"/><path class="pt__lum" d="' + wall(W + 3000, xb, 0) + ' Z"/>';
    out += '<path class="pt__mem" d="' + wall(-3000, xa, 1) + '"/><path class="pt__mem" d="' + wall(W + 3000, xb, 0) + '"/>';
    out += '<path class="pt__mem2" d="' + wall(-3000, xa, 1) + '"/><path class="pt__mem2" d="' + wall(W + 3000, xb, 0) + '"/>';
    /* the pore's proteins: a ring on each face and one in the middle, threads into the cytoplasm, a basket below */
    [-1, 1].forEach(function (sd) {
      var xi = CX + sd * 24, xo = CX + sd * (ER + 8), x1 = Math.min(xi, xo), w = Math.abs(xo - xi);
      out += '<path class="pt__npcf" d="M' + (CX + sd * 34) + ' ' + (EO - 14) + ' C' + (CX + sd * 40) + ' ' + (EO - 40) + ' ' + (CX + sd * 30) + ' ' + (EO - 52) + ' ' + (CX + sd * 44) + ' ' + (EO - 74) +
        ' M' + (CX + sd * 50) + ' ' + (EO - 12) + ' C' + (CX + sd * 60) + ' ' + (EO - 36) + ' ' + (CX + sd * 52) + ' ' + (EO - 50) + ' ' + (CX + sd * 70) + ' ' + (EO - 66) + '"/>';
      out += '<path class="pt__npcf" d="M' + (CX + sd * 36) + ' ' + (EI + 16) + ' C' + (CX + sd * 38) + ' ' + (EI + 36) + ' ' + (CX + sd * 26) + ' ' + (EI + 46) + ' ' + (CX + sd * 20) + ' 268"/>';
      out += '<rect class="pt__npc" x="' + x1 + '" y="' + (EO - 16) + '" width="' + w + '" height="20" rx="8"/>';
      out += '<rect class="pt__npc" x="' + x1 + '" y="' + (CY - 12) + '" width="' + w + '" height="24" rx="8"/>';
      out += '<rect class="pt__npc" x="' + x1 + '" y="' + (EI - 4) + '" width="' + w + '" height="20" rx="8"/>';
    });
    out += '<path class="pt__npcf" d="M' + (CX - 21) + ' 268 L' + (CX + 21) + ' 268"/>';
    /* ribosomes waiting in the cytoplasm (the two that will form on this mRNA, and others) */
    out += subunitsE(t);
    /* the mRNA: from its coil in the nucleus, through the pore, the 5' end first */
    var sf = frontE(t), s0 = Math.max(0, sf - ETR.sF0), P = ETR.part(s0, sf, 1.5);
    out += '<path class="dna__s pt__mr pt__mrE" d="' + pl(P) + '"/>';
    var ticks = '';
    for (var s = s0 + 2; s < sf; s += 3.5) { var g = ETR.at(s); ticks += 'M' + n1(g.p[0]) + ' ' + n1(g.p[1]) + ' l' + n1(g.n[0] * 3) + ' ' + n1(g.n[1] * 3); }
    return out + '<path class="pt__tick" d="' + ticks + '"/>';
  }
  function subunitsE(t) {
    var out = '', sc = 1 / EF.z;
    function one(shape, c, a, cls) { return '<path class="' + cls + '" d="' + closed(place(shape, c, a, sc)) + '"/>'; }
    EDECO.forEach(function (d, i) {
      var c = [d[0] + 2 * Math.sin(t * .4 + i), d[1] + 2 * Math.cos(t * .3 + i)];
      out += one(LSH, add(c, rot([0, -12], d[2])), d[2], 'pt__ls') + one(SSH, add(c, rot([0, 5], d[2])), d[2], 'pt__ss');
    });
    out += one(SSH, fToE(SS0), EF.ang, 'pt__ss') + one(LSH, fToE(LS0), EF.ang, 'pt__ls');
    return out;
  }
  function labelsE(t) {
    if (t < M[8] && loc(7, t) < TZ + 8.4) return [];
    var top = ETR.at(ETR.sF1 - 60).p;
    return [{ id: 'nuc', text: 'nucleus', x: 24, y: 330, side: 'L' }, { id: 'cyt', text: 'cytoplasm', x: 320, y: 30, side: 'R' },
            { id: 'mem', text: 'the nuclear membrane (IB: nuclear envelope)', x: 300, y: EI + 2, side: 'B' },
            { id: 'pore', text: 'a pore (IB: nuclear pore)', x: CX + ER + 6, y: CY, side: 'R', alts: [[CX + ER + 6, EO - 6]] },
            { id: 'mr', text: 'mRNA, leaving the nucleus', x: top[0], y: top[1] - 3, side: 'T' },
            { id: 'rib', text: 'parts of ribosomes', x: EDECO[1][0] + 10, y: EDECO[1][1], side: 'R' }];
  }

  /* ======================= F: a ribosome, 40 nm across (1 nm = 8.5 units) =======================
     The mRNA along y = 262, its base m at x = 11.5 m (the bases drawn about four times larger than real), the 5' end at
     the left; the code starts at base 6 (AUG). The ribosome moves along it; the picture follows the ribosome, so the mRNA
     passes through it. tRNAs bring the amino acids; the chain leaves through the tunnel of the large part. */
  var FB = 13, FYB = 262, FYP = FYB - 18, MC = 6, NAA = 20, SPC = 15;
  var FREF = [-8, FYB];            /* the mRNA's 5' end, where the pore picture's mRNA ends */
  var AAK = { AUG: 'aa4', GCU: 'aa1', UCA: 'aa2', GGU: 'aa3' };
  function codon(n) { return MRNA.substr(MC + 3 * n, 3); }
  function codonX(n) { return FB * (MC + 3 * n + 1); }
  var RX0 = codonX(0) + 1.5 * FB, RXL = FB + 1.5 * FB;
  /* the small part comes in from the lower left and reaches the mRNA's level before it reaches the mRNA's end, so the tRNA
     it carries never crosses the mRNA (SSW: the way it comes, a curve of three bends) */
  var SS0 = [-200, 440], LS0 = [RX0 - 56, -280], SSW = [SS0, [-130, 296], [-60, 296], [RXL - 6, 296]];
  /* where the first tRNA sits on the small part: over its three bases when the small part stops at AUG */
  var SST = [codonX(0) - RX0 + 6, FYP - 296];
  var CF0 = [120, 205];
  /* the cycles: CYC[n] holds when tRNA n arrives (a0–a1), its amino acid is joined (b0–b1), and the ribosome moves on
     (c0–c1); tRNA 0 (methionine, at the start codon AUG) only arrives */
  var CYC = (function () {
    /* tRNA 0 rides in on the small part and moves along the mRNA with it to AUG: in human cells it is on the small part
       as the small part attaches to the mRNA (Daniel, 6 Nov 2026: "Yes, change it") */
    var C = [{ a0: M[8] + TZ + .3, a1: M[8] + TZ + 4.6 }];
    /* step 10: the second one arrives slowly; step 11: ONE cycle, in order: the bond, the move by three bases, the empty
       one leaves, the next arrives (the audit of 5 Nov: "the text's order cannot be seen" when cycles overlap); step 12
       repeats it, faster */
    C[1] = { a0: M[10] + .6, a1: M[10] + 4.6, b0: M[11] + .4, b1: M[11] + 1.6, c0: M[11] + 2, c1: M[11] + 3.6 };
    C[2] = { a0: M[11] + 5.2, a1: M[11] + 7.6, b0: M[12] + .3, b1: M[12] + .75, c0: M[12] + .8, c1: M[12] + 1.25 };
    for (var n = 3; n < NAA; n++) { var b = M[12] + 1 + (n - 3) * .95; C[n] = { a0: b, a1: b + .5, b0: b + .55, b1: b + .72, c0: b + .74, c1: b + .95 }; }
    return C;
  })();
  var TREL = M[13] + 2.2;          /* the chain is released after the stop codon has stood empty in its place */
  function trans(n, t) { return n >= 1 && n < NAA ? ease(seg(t, CYC[n].c0, CYC[n].c1)) : 0; }
  function ribX(t) {
    var x = t < M[8] ? RXL : lerp(RXL, RX0, ease(seg(loc(8, t), TZ + 2.9, TZ + 4.6)));
    for (var n = 1; n < NAA; n++) x += 3 * FB * trans(n, t);
    return x;
  }
  function apart(t) { return t < M[13] ? 0 : ease(seg(loc(13, t), 2.6, 5.6)); }
  function ssPos(t) {
    if (t < M[8] + TZ + 2.8) { var k = ease(seg(loc(8, t), TZ + .3, TZ + 2.8)), u = 1 - k, w = [u * u * u, 3 * k * u * u, 3 * k * k * u, k * k * k];
      return [0, 1].map(function (j) { return SSW.reduce(function (a, P, i) { return a + w[i] * P[j]; }, 0); }); }
    var k = apart(t); return [ribX(t) - 6 + 90 * k, 296 + 60 * k];
  }
  function lsPos(t) {
    if (t < M[8] + TZ + 7.6) return mix(LS0, [RX0 - 4, 168], ease(seg(loc(8, t), TZ + 5.2, TZ + 7.6)));
    var k = apart(t); return [ribX(t) - 4 + 120 * k, 168 - 100 * k];
  }
  /* a part of the ribosome: one smooth shape, a lighter centre for its depth (Daniel, 5 Nov 2026: the coiled RNA and the
     protein dots drawn inside it looked "very clunky … not very clear what those lines are … and the dots"); the step
     says what it is made of */
  function subunit(shape, c, cls, see) {
    var P = place(shape, c), cx = 0, cy = 0; P.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= P.length; cy /= P.length;
    var Q = P.map(function (p) { return [cx + (p[0] - cx) * .62, cy + (p[1] - cy) * .5 - 4]; });
    if (!see) return '<path class="' + cls + '" d="' + closed(P) + '"/><path class="pt__sheen" d="' + closed(Q) + '"/>';
    /* seen through (the step "Inside a ribosome"): its RNA, folded in layers into the part's shape, and its proteins on
       the surface (Daniel, 6 Nov 2026: "a temporary visualization of what the ribosome is") */
    var out = '<path class="' + cls + '" d="' + closed(P) + '"' + op(1 - .62 * see) + '/><path class="pt__sheen" d="' + closed(Q) + '"' + op(1 - see) + '/>';
    INSIDE(P, cx, cy).rna.forEach(function (R) { out += '<path class="pt__rrna2" d="' + closed(R) + '"' + op(see) + '/>'; });
    INSIDE(P, cx, cy).pro.forEach(function (q) { out += '<ellipse class="pt__rprot" cx="' + n1(q[0]) + '" cy="' + n1(q[1]) + '" rx="7" ry="5" transform="rotate(' + dg(q[2]) + ' ' + n1(q[0]) + ' ' + n1(q[1]) + ')"' + op(see) + '/>'; });
    return out;
  }
  /* a part's RNA: three folded layers, each the part's own outline drawn smaller with a gentle wave; its proteins: six
     small rounded bodies just inside the outline */
  function INSIDE(P, cx, cy) {
    var rna = [.8, .6, .4].map(function (sc, i) { return P.map(function (p) { var vx = p[0] - cx, vy = p[1] - cy, th = Math.atan2(vy, vx), f = sc * (1 + .07 * Math.sin(7 * th + i * 1.7)); return [cx + vx * f, cy + vy * f]; }); });
    var pro = []; for (var k = 0; k < 6; k++) { var p = P[Math.floor((k + .35) * P.length / 6)], vx = p[0] - cx, vy = p[1] - cy; pro.push([cx + vx * .9, cy + vy * .9, Math.atan2(vy, vx) + PI / 2]); }
    return { rna: rna, pro: pro };
  }
  /* how far the ribosome is seen through: in the step "Inside a ribosome", and fading back at the start of the next */
  function seeF(t) { return t < M[9] || t >= M[11] ? 0 : t < M[10] ? ease(seg(loc(9, t), .3, 2)) : 1 - ease(seg(loc(10, t), 0, 1.4)); }
  /* a tRNA (anticodon at the bottom, its three bases, the amino acid's place at the top), drawn with its anticodon's
     middle at (0, 0) */
  /* 35 wide at its base: two side by side, three bases apart (39), never touch (the audit, 6 Nov 2026) */
  var TRNA = 'M-17.5 -18 L-17.5 -29 Q-17.5 -36 -9 -38 L-9 -51 Q-15 -52 -15 -60 Q-15 -69 -6 -70 L-5 -92 Q0 -98 5 -92 L6 -70 Q15 -69 15 -60 Q15 -52 9 -51 L9 -38 Q17.5 -36 17.5 -29 L17.5 -18 Z';
  var TIP = [0, -106], DEG = PI / 180;
  function trnaPose(n, t) {
    var C = CYC[n]; if (!C || t < C.a0) return null;
    var xb = codonX(n), o = [xb, FYP];
    if (n === 0 && t < C.a1) return { o: add(ssPos(t), SST), a: 0, n: 0 };
    /* upright while it sits, so two side by side never touch (the audit, 6 Nov 2026); it leans only as it moves on */
    var tilt = 13 * DEG * trans(n + 1, t);
    var last = n === NAA - 1, e0 = last ? M[13] + 2.6 : CYC[n + 1].c1, e1 = e0 + (last ? 2.4 : n >= 3 ? .8 : 1.4);
    if (t > e1 && !last) return null;
    /* the first two come in from just outside the picture, so they are seen moving at once (the audit, 6 Nov 2026: a
       wait of 2 s with nothing moving); the fast ones later, from further away */
    var near = n <= 2, k = ease(seg(t, C.a0, C.a1)), st = near ? [xb + 210, -30] : [xb + 330, -60], cp = near ? [xb + 120, 110] : [xb + 150, 120];
    var p = [lerp(lerp(st[0], cp[0], k), lerp(cp[0], o[0], k), k), lerp(lerp(st[1], cp[1], k), lerp(cp[1], o[1], k), k)];
    var a = lerp(40 * DEG, tilt, k), x = ease(seg(t, e0, e1));
    /* the last one leaves to the left, above the mRNA and under the protein, and stays in view: it never passes through
       the mRNA (the audit, 6 Nov 2026) */
    if (x > 0) { p = mix(p, last ? [xb - 140, 222] : [xb - 330, -60], x); a = lerp(a, last ? -40 * DEG : 60 * DEG, x); }
    return { o: p, a: a, n: n };
  }
  function tipOf(q) { return add(q.o, rot(TIP, q.a)); }
  function trnaSvg(q, lo, box) {
    var ac = codon(q.n), out = '<g transform="translate(' + n1(q.o[0]) + ' ' + n1(q.o[1]) + ') rotate(' + dg(q.a) + ')"><path class="pt__trna" d="' + TRNA + '"/>';
    for (var i = 0; i < 3; i++) {
      var b = { A: 'U', U: 'A', C: 'G', G: 'C' }[ac.charAt(i)], x = (i - 1) * FB;
      out += '<rect class="pt__nb dna__fill--' + b + '" x="' + n1(x - 5.5) + '" y="-18" width="11" height="18" rx="2"/>';
      if (lo > 0) out += letter(x, -9, b, 11, lo);
    }
    if (box > 0) out += '<rect class="pt__box" x="-19.5" y="-20" width="39" height="22" rx="4"' + op(box) + '/>';
    return out + '</g>';
  }
  /* the chain's way: from the amino acid at the tRNA's tip, into the large part, along its tunnel and out of it, then
     coiled as it begins to fold */
  function chainPath(anchor, rx) {
    var P = [anchor, [rx - 2, 128], [rx - 10, 112], [rx - 18, 98], [rx - 26, 86]];
    for (var u = 6; u < 420; u += 6) P.push([rx - 26 - .32 * u + 8 * Math.sin(u / 6), 86 - .62 * u + 3 * Math.cos(u / 5)]);
    return track(P);
  }
  /* where every amino acid of the chain is at time t (before it is released) */
  function chainAt(t) {
    var nb = 0; for (var n = 1; n < NAA; n++) if (t >= CYC[n].b0) nb = n;
    var rx = ribX(t), out = [];
    if (!nb) { var q0 = trnaPose(0, t); return q0 ? [tipOf(q0)] : []; }
    var kb = ease(seg(t, CYC[nb].b0, CYC[nb].b1)), qa = trnaPose(nb, t), qp = trnaPose(nb - 1, t);
    var after = chainPath(tipOf(qa), rx), before = qp ? chainPath(tipOf(qp), rx) : after;
    for (var i = 0; i <= nb; i++) {
      var pa = after.at((nb - i) * SPC).p, pb = i === nb ? tipOf(qa) : before.at((nb - 1 - i) * SPC).p;
      out.push(mix(pb, pa, kb));
    }
    return out;
  }
  /* the folded protein: 20 amino acids packed close (two short coils and a turn), no two overlapping */
  var FOLD = (function () {
    var P = [];
    for (var i = 0; i < NAA; i++) {
      if (i < 3) P.push([-40 + i * 12, -50 + i * 6]);
      else if (i < 9) P.push([-20 + (i % 2 ? 7 : -7), -34 + (i - 3) * 13]);
      else if (i < 11) P.push([-6 + (i - 9) * 16, 48]);
      else if (i < 17) P.push([24 + (i % 2 ? -7 : 7), 36 - (i - 11) * 13]);
      else P.push([30 - (i - 17) * 15, -50 - (i - 17) * 3]);
    }
    for (var it = 0; it < 60; it++) for (var a = 0; a < NAA; a++) for (var b = a + 1; b < NAA; b++) {
      var d = dist(P[a], P[b]), want = b === a + 1 ? 15 : 16;
      if (d < want || (b === a + 1 && d > 16)) { var k = (want - d) / 2 / (d || 1); P[a] = [P[a][0] - (P[b][0] - P[a][0]) * k, P[a][1] - (P[b][1] - P[a][1]) * k]; P[b] = [P[b][0] + (P[b][0] - P[a][0]) * k, P[b][1] + (P[b][1] - P[a][1]) * k]; }
    }
    return P;
  })();
  var FROZEN = null;
  function released() { if (!FROZEN) FROZEN = chainAt(TREL); return FROZEN; }
  function protCentre() { var F = released(), c = [0, 0]; F.forEach(function (p) { c[0] += p[0] / F.length; c[1] += p[1] / F.length; }); return [c[0] - 10, c[1] + 10]; }
  function foldK(i, t) { return ease(seg(t, M[13] + 2.4 + .08 * i, M[13] + 5.6 + .08 * i)); }
  /* the folded protein is 3D: each amino acid also has a depth (FOLDZ); once folded the protein turns once round an
     upright line and then holds still, so a pupil sees a 3D shape, not a flat drawing; nearer amino acids are drawn
     larger and in front (Daniel, 6 Nov 2026: "add some 3D … depending on the sequence of amino acids, the 3D shape will
     be different") */
  var FOLDZ = FOLD.map(function (p, i) { return 22 * Math.sin(i * 1.1) + 8 * Math.cos(i * 2.3); });
  function turnF(t) { return t < M[13] ? 0 : 2 * PI * ease(seg(loc(13, t), 7.6, 11)); }
  function depthOf(i, t) { if (t < TREL) return 0; var th = turnF(t); return foldK(i, t) * (-FOLD[i][0] * Math.sin(th) + FOLDZ[i] * Math.cos(th)); }
  function chainNow(t) {
    if (t < TREL) return chainAt(t);
    var F = released(), pc = protCentre(), th = turnF(t), c = Math.cos(th), sn = Math.sin(th);
    return F.map(function (p, i) { var q = FOLD[i]; return mix(p, add(pc, [q[0] * c + FOLDZ[i] * sn, q[1]]), foldK(i, t)); });
  }
  function camF(t) {
    var rx = ribX(t), c = [lerp(CF0[0], rx, ease(seg(loc(8, t), TZ + 2.9, TZ + 4.9))), CF0[1]], s = 1;
    if (t >= M[12]) { var k = ease(seg(loc(12, t), 0, 3)); s = lerp(1, .62, k); c = [rx - 30 * k, lerp(CF0[1], 160, k)]; }
    if (t >= M[13]) { var k2 = ease(seg(loc(13, t), 2.4, 7)), pc = protCentre(); s = lerp(.62, .7, k2); c = mix([rx - 30, 160], [(pc[0] + rx + 60) / 2, (pc[1] + 250) / 2], k2); }
    return { s: s, c: c };
  }
  function frameF(t) {
    var cam = camF(t), s = cam.s, c = cam.c, lo = seg(s, .55, .8), rx = ribX(t);
    var xl = c[0] - (CX + 30) / s, xr = c[0] + (CX + 30) / s;
    var out = ground('zm__cyto') + '<g transform="translate(' + CX + ' ' + CY + ') scale(' + r4(s) + ') translate(' + n1(-c[0]) + ' ' + n1(-c[1]) + ')">';
    var ss = ssPos(t), ls = lsPos(t);
    var see = seeF(t);
    out += subunit(SSH, ss, 'pt__ss', see);
    out += subunit(LSH, ls, 'pt__ls', see);
    if (t >= M[8] + TZ + 7.6 && apart(t) < 1) out += '<path class="pt__tun" d="M' + n1(rx - 2) + ' 136 L' + n1(rx - 10) + ' 112 L' + n1(rx - 18) + ' 98 L' + n1(ls[1] < 168 ? rx - 26 : rx - 26) + ' 90"' + op(1 - apart(t)) + '/>';
    /* the mRNA: the groups of three bases (shaded in turn) once tRNA is shown, its bases and their letters, its backbone */
    var ck = t < M[10] ? 0 : seg(loc(10, t), 2.6, 3.6), mr = '';
    var m0 = Math.max(0, Math.floor(xl / FB)), m1 = Math.min(MRNA.length - 1, Math.ceil(xr / FB));
    if (ck > 0) for (var n = 0; n <= NAA; n++) { var cx = codonX(n); if (cx < xl - 40 || cx > xr + 40) continue; mr += '<rect class="pt__cod pt__cod--' + (n % 2) + '" x="' + n1(cx - 19.5) + '" y="' + (FYP - 3) + '" width="39" height="26" rx="5"' + op(ck) + '/>'; }
    mr += '<path class="pt__mrF" d="M' + FREF[0] + ' ' + FYB + ' L' + n1(Math.max(FB * MRNA.length, xr + 20)) + ' ' + FYB + '"/>';
    for (var m = m0; m <= m1; m++) {
      var b = MRNA.charAt(m), x = FB * m;
      mr += '<rect class="pt__nb dna__fill--' + b + '" x="' + n1(x - 5.5) + '" y="' + FYP + '" width="11" height="18" rx="2"/>';
      if (lo > 0) mr += letter(x, FYP + 9.2, b, 11, lo);
    }
    out += mr;
    /* the tRNAs, the amino acids they carry, the chain */
    var qs = [];
    for (var i = 0; i < NAA; i++) { var q = trnaPose(i, t); if (q) qs.push(q); }
    var bk = t >= M[10] && t < M[11] ? seg(loc(10, t), 4.8, 5.6) : 0;
    if (bk > 0) out += '<rect class="pt__box" x="' + n1(codonX(1) - 20.5) + '" y="' + (FYP - 2) + '" width="41" height="23" rx="4"' + op(bk) + '/>';
    if (t >= M[13]) out += '<rect class="pt__box" x="' + n1(codonX(NAA) - 20.5) + '" y="' + (FYP - 2) + '" width="41" height="23" rx="4"' + op(seg(loc(13, t), .2, 1)) + '/>';
    /* the start of the code, AUG, boxed as the first small RNA pairs with it (the audit, 6 Nov 2026: GCC, the first three
       bases of the mRNA, could be read as "the first three bases of the code") */
    if (t >= M[8] && t < M[9]) { var ak = seg(loc(8, t), TZ + 4.6, TZ + 5.4); if (ak > 0) out += '<rect class="pt__box" x="' + n1(codonX(0) - 20.5) + '" y="' + (FYP - 2) + '" width="41" height="23" rx="4"' + op(ak) + '/>'; }
    qs.forEach(function (q) { out += trnaSvg(q, lo, q.n === 1 ? bk : 0); });
    var ch = chainNow(t), nb = 0; for (var j = 1; j < NAA; j++) if (t >= CYC[j].b0) nb = j;
    if (ch.length > 1) {
      var links = '';
      for (var a = 0; a + 1 < ch.length; a++) links += 'M' + n1(ch[a][0]) + ' ' + n1(ch[a][1]) + ' L' + n1(ch[a + 1][0]) + ' ' + n1(ch[a + 1][1]) + ' ';
      out += '<path class="pt__pep" d="' + links + '"/>';
    }
    if (nb && t < CYC[nb].b1 + .5 && ch.length > nb) {
      var fl = Math.sin(PI * seg(t, CYC[nb].b0, CYC[nb].b1 + .5)), bm = mix(ch[nb - 1], ch[nb], .5);
      out += '<circle class="pt__bond" cx="' + n1(bm[0]) + '" cy="' + n1(bm[1]) + '" r="11"' + op(fl) + '/>';
    }
    if (t >= M[13] + 6) {
      var pf = chainNow(t), hk = seg(loc(13, t), 6, 8);
      out += '<path class="pt__prot" d="' + hull(pf) + '"' + op(hk) + '/>';
    }
    /* each amino acid a small ball: a light spot for its roundness; once the chain folds, the far ones drawn first,
       smaller and a little darker */
    ch.map(function (p, i) { return { p: p, i: i, z: depthOf(i, t) }; }).sort(function (a, b) { return a.z - b.z; }).forEach(function (q) {
      var r = 6.5 * (1 + q.z / 110), p = q.p;
      out += '<circle class="aa ' + AAK[codon(q.i)] + '" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="' + n1(r) + '"/>' +
        (q.z < -2 ? '<circle class="aa__dk" cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" r="' + n1(r) + '"' + op(Math.min(.4, -q.z / 70)) + '/>' : '') +
        '<circle class="aa__hi" cx="' + n1(p[0] - r * .32) + '" cy="' + n1(p[1] - r * .32) + '" r="' + n1(r * .34) + '"/>';
    });
    /* amino acids still on their tRNA, not yet joined */
    qs.forEach(function (q) { if (q.n > nb && q.n < NAA) { var tp = tipOf(q); out += '<circle class="aa ' + AAK[codon(q.n)] + '" cx="' + n1(tp[0]) + '" cy="' + n1(tp[1]) + '" r="6.5"/><circle class="aa__hi" cx="' + n1(tp[0] - 2.1) + '" cy="' + n1(tp[1] - 2.1) + '" r="2.2"/>'; } });
    return out + '</g>';
  }
  /* a rounded outline round points: the protein's surface */
  function hull(P) {
    var c = [0, 0]; P.forEach(function (p) { c[0] += p[0] / P.length; c[1] += p[1] / P.length; });
    var Q = [];
    for (var i = 0; i < 40; i++) {
      var a = i / 40 * 2 * PI, u = [Math.cos(a), Math.sin(a)], r = 0;
      P.forEach(function (p) { r = Math.max(r, (p[0] - c[0]) * u[0] + (p[1] - c[1]) * u[1]); });
      Q.push([c[0] + u[0] * (r + 12), c[1] + u[1] * (r + 12)]);
    }
    return closed(D.smooth(Q.concat([Q[0], Q[1]])));
  }
  function toF(t, p) { var cm = camF(t); return [CX + cm.s * (p[0] - cm.c[0]), CY + cm.s * (p[1] - cm.c[1])]; }
  function labelsF(t) {
    var out = [], rx = ribX(t), k = 0; for (var i = 0; i < M.length - 1; i++) if (t >= M[i] - 1e-6) k = i;
    function it(id, text, p, side, alts) { var q = toF(t, p); out.push({ id: id, text: text, x: q[0], y: q[1], side: side, alts: (alts || []).map(function (a) { return toF(t, a); }) }); }
    var cm = camF(t), left = cm.c[0] - (CX - 18) / cm.s;
    if (k === 8) {
      if (loc(8, t) < TZ + 7.8) return [];
      var ls = lsPos(t), ss = ssPos(t), q00 = trnaPose(0, t);
      it('ls', 'the large part of a ribosome (IB: large subunit)', [ls[0] + 104, ls[1] - 6], 'R');
      it('ss', 'the small part (IB: small subunit)', [ss[0] + 92, ss[1] + 2], 'R');
      it('met', 'the first amino acid, on a small RNA (IB: tRNA)', add(tipOf(q00), [0, -6.5]), 'T');
      it('mr', 'mRNA', [FREF[0] + 3, FYB], 'L');
      it('aug', 'AUG: the start of the code (IB: start codon)', [codonX(0), FYP + 21], 'B');
      return out;
    }
    if (k === 9) {
      /* seen through: its RNA (in the large part) and its proteins (on the small part), each named from the left */
      if (loc(9, t) < 2.1) return [];
      var Pl = place(LSH, lsPos(t)), Ps = place(SSH, ssPos(t));
      function ctr(P) { var x = 0, y = 0; P.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / P.length, y / P.length]; }
      var cl = ctr(Pl), cs = ctr(Ps), rl = INSIDE(Pl, cl[0], cl[1]).rna[1], ps = INSIDE(Ps, cs[0], cs[1]).pro;
      var r0 = rl.reduce(function (a, p) { return p[0] < a[0] ? p : a; }, rl[0]), p0 = ps.reduce(function (a, p) { return p[0] < a[0] ? p : a; }, ps[0]);
      it('rrna', 'its RNA (IB: rRNA), folded: most of the ribosome', r0, 'L');
      it('pro', 'proteins, on its surface', [p0[0], p0[1]], 'L');
      return out;
    }
    if (k === 10) {
      if (loc(10, t) < 5.6) return [];
      var q1 = trnaPose(1, t), q0 = trnaPose(0, t);
      it('aa', 'an amino acid, carried by the small RNA', add(tipOf(q1), [0, -6.5]), 'T');
      it('trna', 'a small RNA (IB: tRNA)', add(q1.o, rot([16, -58], q1.a)), 'R', [add(q1.o, rot([15, -50], q1.a)), add(q1.o, rot([15, -66], q1.a)), add(q1.o, rot([9, -42], q1.a))]);
      it('anti', 'its three bases (IB: anticodon)', add(q1.o, rot([21, -9], q1.a)), 'R', [add(q1.o, rot([21, -4], q1.a)), add(q1.o, rot([21, -15], q1.a))]);
      it('cod', 'three bases of the mRNA (IB: codon)', [codonX(1), FYP + 21], 'B');
      it('met', 'the first amino acid', add(tipOf(q0), [-6.5, 0]), 'L');
      return out;
    }
    if (k === 11) {
      if (loc(11, t) < 7.8) return [];
      var ch = chainAt(t), q2 = trnaPose(2, t);
      it('pep', 'the bond between two amino acids (IB: peptide bond)', mix(ch[0], ch[1], .5), 'T');
      it('next', 'the next amino acid, carried by a small RNA', add(tipOf(q2), [6.5, 0]), 'R', [add(tipOf(q2), [5.5, -3]), add(tipOf(q2), [5.5, 3])]);
      it('mr', 'the mRNA, passing through the ribosome', [cm.c[0] + (CX - 34) / cm.s, FYB + 3], 'B');
      return out;
    }
    if (k === 12) {
      if (loc(12, t) < 17.6) return [];
      var c2 = chainAt(t), lf = c2.reduce(function (a, p) { return p[0] < a[0] ? p : a; }, c2[0]);
      it('ch', 'the chain grows: one amino acid for each three bases', add(lf, [-6.5, 0]), 'L');
      it('tun', 'a tunnel in the large part: the chain leaves through it', [rx - 12, 106], 'R');
      return out;
    }
    if (k === 13) {
      if (loc(13, t) < 11.2) return [];
      var pf = chainNow(t), lt = pf.reduce(function (a, p) { return p[0] < a[0] ? p : a; }, pf[0]), l2 = lsPos(t), s2 = ssPos(t);
      it('prot', 'the protein: a chain of amino acids, folded into its 3D shape', add(lt, [-12, 0]), 'L');
      it('ls', 'the large part of the ribosome, apart', [l2[0] + 104, l2[1] - 6], 'R');
      it('ss', 'the small part, apart', [s2[0] + 92, s2[1] + 2], 'R');
      it('stop', 'the end of the code (IB: stop codon)', [codonX(NAA), FYP + 21], 'B');
      return out;
    }
    return out;
  }
  /* the mapping between the pore picture and the ribosome picture: the 5' end of the mRNA in both */
  (function () {
    var g = ETR.at(ETR.sF1), g2 = ETR.at(ETR.sF1 - 15);
    EF.ref = g.p; EF.ang = Math.atan2(g.p[1] - g2.p[1], g.p[0] - g2.p[0]) + PI;
  })();

  var FR = [frameA, frameB, frameC, frameD, frameD, frameC, frameB, frameE, frameF, frameF, frameF, frameF, frameF, frameF];
  var LB = [labelsA, labelsB, labelsC, labelsD, labelsD, labelsC, labelsB, labelsE, labelsF, labelsF, labelsF, labelsF, labelsF, labelsF];
  /* how each step comes out of the one before. `in`: from the point F of the old picture, z times enlarged, turning so the
     part at F (at angle ang there) lies along the new picture; `out`: the old picture shrinking into the point F of the new
     one, where it lies at angle ang. null: the same picture goes on. Every z is the real ratio of the two widths. */
  var ZM = [null,
    { z: Z1, F: function () { return { p: [NU1[0], NU1[1]], ang: 0 }; } },
    { z: ZBC, F: function () { var g = geneB(M[2] * .5); return { p: g.p, ang: g.ang }; } },
    { z: .4 * KD / KC, F: function () { var s0 = CTR.s0 + 60 * KDC, g = CTR.at(s0), a = CTR.at(s0 - 10).p, b = CTR.at(s0 + 10).p; return { p: g.p, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) }; } },
    null,
    /* out of the close-up of the copying: its camera settles at CAMD (scale .84, over the middle of the enzyme's way),
       so the close-up shrinks into the point of the gene under CAMD.c, .84 KD/KC times; with the camera of before (on the
       enzyme, scale 1) the window landed 85 units off and the gene's enzyme lay round it 1.19 times too large (Daniel,
       7 Nov 2026: "When you leave, it feels like the enzyme is broken"). Off the DNA square to it, as helixC draws it */
    { z: CAMD.s * KD / KC, out: true, F: function () { var g = CTR.at(CTR.s0 + CAMD.c[0] * KDC), d = (CAMD.c[1] - DY) * KDC; return { p: [g.p[0] - d * Math.sin(g.ang), g.p[1] + d * Math.cos(g.ang)], ang: g.ang }; } },
    { z: ZBC, out: true, F: function () { var g = geneB(M[6] * .5); return { p: g.p, ang: g.ang }; } },
    { z: 33.3, F: function () { return { p: PORE.p, ang: PORE.ang }; } },
    { z: 7.5, F: function () { return { p: fToE(CF0), ang: EF.ang }; } },
    null, null, null, null, null];
  /* the close-up during a zoom is a window in the wider picture, cut to its own view (INSET, the clip of the widget being
     drawn): never a part floating on an empty ground, never a blank ground over the other picture (the audit, 6 Nov 2026:
     "cut pieces", cross-fades that "wash the picture out") */
  var INSET = null;
  function grp(svg, P, a, s, Q, o, win) {
    if (o <= .01) return '';
    /* the point Q of the enlarged picture to 0.0001 of a unit: to 0.1, enlarged 70 times, it moved the picture 3.5 px */
    return '<g' + op(o) + ' transform="translate(' + n1(P[0]) + ' ' + n1(P[1]) + ') rotate(' + dg(a) + ') scale(' + r4(s) + ') translate(' + r4(-Q[0]) + ' ' + r4(-Q[1]) + ')">' +
      (win && INSET ? '<g clip-path="url(#' + INSET + ')">' + svg + '</g>' : svg) + '</g>';
  }
  function stepOf(t) { var k = 0; for (var i = 0; i < M.length - 1; i++) if (t >= M[i] - 1e-6) k = i; return k; }
  function scene(t) {
    var k = stepOf(t), Z = ZM[k], e = Z ? ease(seg(t, M[k], M[k] + TZ)) : 1, cur = FR[k](t, { k: k, e: e });
    if (e >= 1) return { k: k, e: 1, svg: cur };
    var f = Z.F(), F = f.p, a = f.ang || 0, prev = FR[k - 1](M[k] - .001, { k: k, e: e, old: true }), P, svg;
    /* the turn, the short way round: an angle near a whole turn spun the picture round once in 0.7 s (the audit, 6 Nov 2026) */
    a = Math.atan2(Math.sin(a), Math.cos(a));
    /* out: the wider picture at once, under; the close-up a window in it, shrinking into its place, then fading.
       in: the wider picture stays; the close-up a window in it, growing from its place until it fills the view */
    if (Z.out) { P = mix([CX, CY], F, e); svg = grp(cur, P, -a * (1 - e), Math.pow(Z.z, 1 - e), F, 1) + grp(prev, P, a * e, Math.pow(Z.z, -e), [CX, CY], 1 - seg(e, .45, .85), true); }
    else { P = mix(F, [CX, CY], e); svg = grp(prev, P, -a * e, Math.pow(Z.z, e), F, 1) + grp(cur, P, a * (1 - e), Math.pow(Z.z, e - 1), [CX, CY], seg(e, .12, .45), true); }
    return { k: k, e: e, svg: svg };
  }

  /* the frame: WKit.frameOf's margins for the names beside the drawing, and a band above and below it for the names
     that stand over or under their part, each with one upright line (sides 'T' and 'B' of CircLearn.labels, 5 Nov
     2026: a line from a side would have run over the DNA, the enzyme or another fold) */
  function frameOf(svg, bg, model, clipRect, Dw, narrow) {
    var m = K.margins(narrow, 16, 16, 88, 88), ft = K.fitType(Dw, W, m[0], m[1], m[2], m[3], 14.5), f = ft.f;
    var band = narrow ? f * .72 * 2 + 8 : 3 * f * 1.18 + f * .6, pad = 10 + band, padE = narrow ? pad : Math.max(pad, 5 + f * 4.64);   /* three lines of names and 10 px of the edge above them (tools/edge-names.mjs, 9 Dec 2026) */
    var vb = { x: -ft.mL, y: -padE, w: W + ft.mL + ft.mR, h: H + 2 * padE, bw: W, bh: H };
    svg.setAttribute('viewBox', n1(vb.x) + ' ' + n1(vb.y) + ' ' + n1(vb.w) + ' ' + n1(vb.h));
    bg.setAttribute('x', n1(vb.x)); bg.setAttribute('y', n1(vb.y)); bg.setAttribute('width', n1(vb.w)); bg.setAttribute('height', n1(vb.h)); bg.setAttribute('rx', 18);
    clipRect.setAttribute('x', 0); clipRect.setAttribute('y', 0); clipRect.setAttribute('width', W); clipRect.setAttribute('height', H);
    model.setAttribute('transform', 'translate(0 0)');
    return { f: f, mL: ft.mL, mR: ft.mR, vb: vb, bandT: -5, bandB: H + 5, to: function (x, y) { return [x, y]; } };
  }
  /* the names: beside the drawing on ruled level lines, or above and below it; on a phone, numbered pins and their key */
  function names(lay, items, narrow, key) {
    /* every name 10 px (E) inside the picture's edges, wrapped by its real width; a band holds three lines at most */
    var vb = lay.vb, E = lay.f * 10 / 14, o = { font: lay.f, top: vb.y + E + lay.f * .13, bottom: vb.y + vb.h - E, left: -8, right: vb.bw + 8, bandT: lay.bandT, bandB: lay.bandB, bandL: Math.max(4, vb.x + E), bandR: Math.min(W - 4, vb.x + vb.w - E), gap: 6, lines: 3, measure: K.nameW };
    function only(f) { return items.filter(f); }
    if (!narrow) {
      key.hidden = true;
      return L.labels(Object.assign({}, o, { items: only(function (q) { return q.side !== 'R'; }), width: Math.max(40, lay.mL - 21 - E) })) +
             L.labels(Object.assign({}, o, { items: only(function (q) { return q.side === 'R'; }), width: Math.max(40, lay.mR - 21 - E) }));
    }
    var P = L.pinLabels(Object.assign({}, o, { items: items, left: -4, right: vb.bw + 4, gap: 4 }));
    key.hidden = !P.order.length;
    key.innerHTML = P.order.map(function (q) { return '<li><b>' + q.n + '</b> ' + L.esc(q.text) + '</li>'; }).join('');
    return P.svg;
  }

  function protein(spec) {
    var S = K.shell(spec, 'pt', 'How a protein is made', 'A body cell; its nucleus; one gene, thousands of base pairs long; an enzyme copying the start of the gene into mRNA, base by base; the mRNA leaving the nucleus through a pore; a ribosome forming on it; tRNAs bringing amino acids, three bases for each; the chain of amino acids growing and folding into a protein.',
      [['see', 'You see:'], ['where', 'Where:'], ['size', 'Across the picture:']]);
    var svg = S.svg, NSV = K.NS, uid = 'pt' + Math.random().toString(36).slice(2, 7);
    var defs = document.createElementNS(NSV, 'defs'), cp = document.createElementNS(NSV, 'clipPath'), cr = document.createElementNS(NSV, 'rect');
    cp.setAttribute('id', uid); cr.setAttribute('rx', 14); cp.appendChild(cr); defs.appendChild(cp); svg.appendChild(defs);
    var cw = document.createElementNS(NSV, 'clipPath'), cwr = document.createElementNS(NSV, 'rect');
    cw.setAttribute('id', uid + 'w'); cwr.setAttribute('width', W); cwr.setAttribute('height', H); cw.appendChild(cwr); defs.appendChild(cw);
    var bg = document.createElementNS(NSV, 'rect'); bg.setAttribute('class', 'zm__bg'); svg.appendChild(bg);
    var model = document.createElementNS(NSV, 'g'); svg.appendChild(model);
    var gLab = document.createElementNS(NSV, 'g'); svg.appendChild(gLab);
    var lay = null, narrow = false, key = K.pinKey(S);
    /* each step: its motion, then the reading of the names new at its end (WKit.timeline) */
    var TL = K.timeline(M, 1, MOTION, 'How a protein is made', function (m) { var sc = scene(m); return sc.e > .95 ? LB[sc.k](m).map(function (q) { return q.text; }) : []; }, K.readAt(K.readerSteps(STEPS, M, spec.cards))),
        R = TL.R, clock = TL.clock;
    function draw(tt) {
      INSET = uid + 'w';
      var t = clock(tt), sc = scene(t);
      model.innerHTML = '<g clip-path="url(#' + uid + ')">' + PANE + sc.svg + '</g><rect class="zm__pane pt__edge" x="0" y="0" width="' + W + '" height="' + H + '" rx="14"/>';
      var items = sc.e > .95 ? LB[sc.k](t).map(function (q) { var p = lay.to(q.x, q.y); return { id: q.id, text: q.text, x: p[0], y: p[1], side: q.side, alts: q.alts || [] }; }) : [];
      gLab.innerHTML = names(lay, items, narrow, key);
      S.pill('see', SEE[sc.k], 'ok'); S.pill('where', WHERE[sc.k], 'ok'); S.pill('size', SIZE[sc.k], 'ok');
    }
    var sp = L.stepper({ steps: K.readerSteps(STEPS.map(function (s, i) { return { t: M[i], h: s.h, p: s.p }; }), R, spec.cards), end: TL.end, render: draw, flow: TL.flow });
    S.box.__end = TL.end;
    /* under it only the key, drawn (Daniel, 5 Nov 2026: "I hate when you actually, below steps, provide so much text";
       "Why don't you show them instead of writing about them?") */
    return K.mount(S, sp, 'pt', [
      /* each name only in the steps whose picture shows its part (the steps from 0), and only what the first station's
         animations have not keyed: the chromosomes from the mother and the father, the others, mitochondria, DNA, the
         gene, its proteins, the four bases of DNA and an enzyme are keyed there (Daniel, 7 Nov 2026: "They already learned
         the different colors … minimize the key to show the new things"; tools/keys.mjs) */
      { key: [['bases', 'the bases (U: in RNA only)', [4], 'ATCGU'], ['bases', 'the bases of RNA', [8, 9, 10, 11, 12, 13], 'ACGU'],
              ['mrna', 'mRNA', [4, 5, 6, 7, 8, 9, 10, 11, 12, 13]], ['rib', 'a ribosome', [7, 8, 9, 10, 11, 12, 13]],
              ['trna', 'small RNAs (IB: tRNA)', [8, 9, 10, 11, 12, 13]], ['aa', 'amino acids', [8, 9, 10, 11, 12, 13]],
              /* each amino acid with its three bases, from the step it first arrives (Daniel, 6 Nov 2026: "AGU equals, and
                 then the name of the amino acid … so for them to understand that they're coding for different amino acids") */
              ['aa4', 'AUG = methionine', [8, 9, 10, 11, 12, 13]], ['aa1', 'GCU = alanine', [10, 11, 12, 13]],
              ['aa2', 'UCA = serine', [11, 12, 13]], ['aa3', 'GGU = glycine', [12, 13]]] }
    ], function (Dw, nar) {
      narrow = nar; lay = frameOf(svg, bg, model, cr, Dw, nar);
    });
  }
  L.add('protein', protein);
})(window);
