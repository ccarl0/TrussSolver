// Exam sheets used as models: results are compared with the published solutions.
const test = require('node:test');
const assert = require('node:assert/strict');
const {solve, evaluate} = require('../src/solver');
const {examples} = require('../src/examples');
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);
const exam = number => examples.find(m => m.title.startsWith('Tema ' + number + ' '));
// Checks N at the start and M at both ends of every listed member a/b.
function check(r, table) {
  for (const [key, n, m0, mL] of table) {
    const k = r.elements.findIndex(e => e.key === key), f = r.final.fields[k];
    assert.ok(k >= 0, key);
    near(evaluate(f.N, 0), n);
    near(evaluate(f.M, 0), m0);
    near(evaluate(f.M, r.elements[k].L), mL);
  }
}
const unknown = r => r.descriptors[r.free[0]].label;

const r5 = Math.sqrt(5);
// Each model is a sheet of "Esercizi vari su PLV 2009-2026": unknown, virtual work terms and the member
// table of AZIONI INTERNE (N at the start, M at both ends) are those of the published solution.

test('Tema 1, a1905a.053: telaio chiuso con biella BE e carichi autoequilibrati', () => {
  const r = solve(exam(1));
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'W_BC');
  near(r.X[0], -13 / 16);
  near(r.delta[0], 13 / 6);
  near(r.flexibility[0][0], 8 / 3);
  // The elongation 2b²F/EJ of BE enters the known term with N′εL = −4Fb²/EJ.
  near(r.work0[0][3].imposed, -4);
  check(r, [
    ['A/B', -1 / 4, -1 / 4, 13 / 16], ['B/C', -1 / 4, 13 / 16, 0], ['A/D', -17 / 32, 1 / 4, 0], ['B/E', -33 / 16, 0, 0],
    ['C/F', 51 / 32, 0, -9 / 4], ['D/G', -17 / 32, 0, 9 / 4], ['F/H', 51 / 32, 19 / 4, 0], ['G/E', -19 / 4, 9 / 4, 51 / 16],
    ['E/H', -19 / 4, 51 / 16, 0]
  ]);
});

test('Tema 2, a1904a.059: carrello interno inclinato in E, molla rotazionale in B e carichi su un lato', () => {
  const r = solve(exam(2));
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'W_CD');
  near(r.X[0], -1 / 14);
  near(r.delta[0], 1 / 6);
  near(r.flexibility[0][0], 7 / 3);
  check(r, [
    ['A/B', -1 / 14, 0, 1 / 14], ['C/D', 43 / 14, 1 / 14, 0], ['E/F', -1, 0, 1 / 2], ['F/G', -1, 1 / 2, 1 / 2],
    ['B/D', -1 / 28, 1 / 14, 0], ['D/G', 0, 0, -1 / 2], ['A/C', -27 / 28, 0, 15 / 14], ['C/E', -1, 2, 0]
  ]);
  near(r.final.vector[r.descriptors.findIndex(d => d.label === 'H_D')], 7 / 2);
});

test('Tema 11, a1601a.001: pattini interni, carico sul lato dell’asta e molla rotazionale', () => {
  const r = solve(exam(11));
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'W_AD');
  near(r.X[0], 57 / 31);
  near(r.delta[0], -19 / 4);
  near(r.flexibility[0][0], 31 / 12);
  check(r, [
    ['A/B', 7 / 2, 57 / 31, 0], ['B/C', 7 / 2, 0, 1], ['D/E', -1, 165 / 62, 5 / 2], ['F/G', -7 / 2, 0, 3],
    ['G/H', -7 / 2, 6, 6], ['A/D', -5 / 62, -57 / 31, 103 / 62], ['B/E', -181 / 62, 0, 0],
    ['C/H', 0, 1, -6], ['E/G', -3, 5 / 2, 3]
  ]);
  // The sliders leave no shear in EG at G and no axial force in CH.
  const eg = r.final.fields[8];
  near(evaluate(eg.T, 1), 0);
  near(evaluate(eg.T, 0), 1);
});

test('Tema 8, a1803a.061: doppio pendolo a terra, carrello con molla traslazionale e asta inclinata', () => {
  const r = solve(exam(8));
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'W_D');
  near(r.X[0], -73 / 66);
  near(r.delta[0], 73 / 24);
  near(r.flexibility[0][0], 11 / 4);
  near(r.elements[0].L, 5);
  check(r, [
    ['A/B', 3879 / 880, 0, 521 / 132], ['B/C', 4, 521 / 132, -7 / 88], ['C/D', 37 / 10, -7 / 88, -152 / 33],
    ['D/E', 37 / 10, -7 / 2, 0], ['F/C', 1 / 4, 3 / 2, 0], ['F/G', 3 / 10, -1 / 2, 0], ['G/H', 3 / 10, 0, -3 / 2],
    ['H/E', 7 / 4, -3 / 2, 0]
  ]);
  // The roller in E pushes on its spring with 4F.
  near(r.final.vector[r.descriptors.findIndex(d => d.label === 'H_E')], 4);
  near(r.final.vector[r.descriptors.findIndex(d => d.label === 'V_A')], -1063 / 528);
});

test('Tema 13, a1603a.094: cedimento imposto in I, carrello interno in F e asta lunga √5 b', () => {
  const r = solve(exam(13));
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'H_I');
  near(r.X[0], -4 / 5);
  near(r.delta[0], 1 / 3);
  near(r.flexibility[0][0], 5 / 12);
  // The settlement 8b³F/EJ enters the known term with −V_I′ v_I = −2Fb³/EJ.
  near(r.support0[0].find(p => p.label === 'V_I').settle, -2);
  near(r.elements[4].L, r5);
  check(r, [
    ['A/B', 0, 0, -12], ['B/C', 3 / 4, 0, 3 / 2], ['C/D', 0, 3 / 2, 0], ['D/E', 0, 0, -3 / 2],
    ['F/E', -3 * r5 / 20, 0, 3 / 2], ['B/G', -21 / 4, -12, -9], ['G/H', -3, -9, -107 / 20],
    ['H/F', -73 / 40, -27 / 20, -43 / 20], ['F/I', -4 / 5, -43 / 20, 0]
  ]);
  near(evaluate(r.final.fields[4].T, 0), 3 * r5 / 10);
  near(evaluate(r.final.fields[8].T, 0), 43 / 40);
});

// A sheet that is not among the models: three internal rollers, a rotational spring beside a roller,
// a double pendulum on the ground, loads on one side of two rollers and a member √5 b long.
test('Tema di controllo: carrelli interni, molla, doppio pendolo e asta √5 b insieme', () => {
  const {node, beam} = require('../src/examples');
  const model = {
    axial: false,
    release: 'B/C/mi',
    nodes: [
      node('A', 0, 2, 'pin'), node('B', 0, 1), node('C', 0, 0), node('D', 3, 0), node('E', 4, 0, 'sliderX'),
      node('F', 2, 1, 'free', {m: -1}), node('G', 3, 1)
    ],
    members: [
      beam('A', 'B'), beam('B', 'C', {springI: 2}), beam('C', 'D', {eps: -1}), beam('D', 'E'),
      beam('C', 'F', {hi: true, slideI: 'incl', slideIdx: 0, slideIdy: 1, fyI: -1}),
      beam('B', 'F', {qy: -1, hi: true, slideI: 'incl', slideIdx: 1, slideIdy: 0}), beam('F', 'G'),
      beam('G', 'D', {hj: true, slideJ: 'incl', slideJdx: 1, slideJdy: 0, fxJ: -1})
    ]
  };
  const r = solve(model);
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'W_BC');
  near(r.X[0], 108 / 115);
  near(r.delta[0], -18);
  near(r.flexibility[0][0], 115 / 6);
  near(r.work0[0][2].bend, -9);
  near(r.work0[0][2].imposed, -3);
  near(r.workX[0][0][1].spring, 1 / 2);
  // Primary moments of the sheet: CF from the roller in C, BF under the distributed load.
  near(evaluate(r.primary.fields[4].M, Math.sqrt(5)), -3);
  near(evaluate(r.primary.fields[5].M, 1), 3 / 2);
  near(evaluate(r.primary.fields[5].M, 2), 2);
});

test('a2001a.148, telaio con diagonale AB: scorrimenti, carico su DE e molla in I', () => {
  const model = structuredClone(examples.find(m => m.release === 'F/I/mi'));
  const r = solve(model);
  assert.equal(r.X.length, 1);
  assert.equal(unknown(r), 'W_FI');
  assert.deepEqual(model.ref, {b: 930, F: 3570});
  near(r.elements[0].L, r5);
  near(r.delta[0], 31 / 3);
  near(r.flexibility[0][0], 21);
  near(r.X[0], -31 / 63);
  // The vertical roller at B passes a horizontal force only, the D slider releases the shear on CD,
  // the G slider the axial force on IG.
  check(r, [['A/B', 2 / r5, -1, 0], ['A/C', -1, 0, 1 / 2], ['C/D', -1, 1 / 2, 1 / 2], ['D/E', 0, 1 / 2, 0],
            ['A/F', -1 / 2, 1, 0], ['D/B', 0, 1, 0], ['G/E', 10 / 21, 0, 0], ['H/F', -1, 0, 31 / 63],
            ['F/I', 0, 31 / 63, 10 / 21], ['I/G', 0, 10 / 21, 0]]);
  const fi = model.members.findIndex(e => e.a === 'F' && e.b === 'I');
  near(r.work0[0][fi].imposed, 4);
  // A stiffer spring changes the unknown.
  model.members.find(e => e.a === 'I' && e.b === 'G').springI = 4;
  near(solve(model).X[0], -97 / 171);
});

// Sheets added from the most recent years: unknown, virtual work terms and the AZIONI INTERNE table
// (N at the start, M at both ends) of the published solutions.
const r2 = Math.SQRT2;
const recent = [
  [14, 'a2103a.002', 'W_AC', 42 / 31, -7 / 2, 31 / 12, [
    ['A/B', -3, 42 / 31, 0], ['C/A', 10 / 31, -20 / 31, 42 / 31], ['D/B', 21 / 31, 0, 0], ['C/D', 3, 20 / 31, 0],
    ['E/F', 1 / 2, 0, -1 / 2], ['B/F', -1 / 2, 0, -1 / 2], ['B/E', -5 * r2 / 2, 0, 0], ['D/E', 3, 1, 0]]],
  [15, 'a2204a.040', 'H_B', 171 / 275, -57 / 4, 275 / 12, [
    ['A/B', 0, 892 / 275, 0], ['C/D', 2, 4, 0], ['D/B', 2, 0, 0], ['E/A', -669 / 275, 0, 0], ['F/G', 394 / 275, 312 / 275, 0],
    ['G/H', 394 / 275, 0, -104 / 275], ['F/E', -104 / 275, -312 / 275, 0], ['H/A', 0, -104 / 275, 892 / 275], ['E/C', -104 / 275, 0, 4]]],
  [16, 'a2302b.199', 'V_G', -27 / 2, 171 / 20, 19 / 30, [
    ['A/B', -1, -2, -2], ['C/B', 0, 0, 2], ['D/C', 0, -6, 0], ['E/D', 3, -2, -6], ['F/A', -31 / 4, 0, -2], ['G/A', -2, -27 / 4, 0],
    ['H/G', -2, 0, -27 / 4], ['E/H', -2, 27 / 4, 0], ['I/E', -15 / 4, 15 / 4, 7 / 4], ['I/J', -2, -15 / 4, 0]]],
  [17, 'a2504a.020', 'W_FI', 13 / 54, -13 / 6, 9, [
    ['A/B', 3 / 4, -14 / 27, 0], ['C/A', -55 / 108, 13 / 27, 0], ['B/D', 0, 0, 3 / 4], ['E/A', 0, 20 / 27, -14 / 27],
    ['C/F', 0, -13 / 27, -13 / 54], ['D/G', 0, 3 / 4, 3 / 2], ['E/H', 0, 7 / 27, -1], ['F/I', 0, -13 / 54, 0], ['H/G', -55 / 54, 0, -3 / 2],
    ['I/H', 13 / 54, 0, 1]]],
  [18, 'a2506b.041', 'V_A', -40 / 19, 10 / 3, 19 / 12, [
    ['A/B', 15 / 2, 0, 1], ['B/C', 15 / 2, 1, 2], ['D/A', -59 / 19, -7, 0], ['E/C', 0, -1, -2], ['D/F', -395 / 38, 59 / 19, 0],
    ['G/D', 0, 0, -74 / 19], ['H/F', -78 / 19, -74 / 19, 0], ['I/E', 0, 0, -1], ['G/H', 74 / 19, 0, 2 / 19], ['H/I', 0, 4, 0]]]
];
for (const [number, code, label, x, delta, flexibility, table] of recent)
  test(`Tema ${number}, ${code}: incognita, quadro PLV e azioni interne della soluzione`, () => {
    const r = solve(exam(number));
    assert.equal(r.X.length, 1);
    assert.equal(unknown(r), label);
    near(r.X[0], x);
    near(r.delta[0], delta);
    near(r.flexibility[0][0], flexibility);
    check(r, table);
  });
