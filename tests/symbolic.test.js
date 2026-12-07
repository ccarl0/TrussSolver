// Symbolic results, checked on the solved exercises 19-24 of the course (results given only in symbols)
// and on an exam sheet with numeric loads. Fields hold symbols such as "q", "-δ", "K"; model.values gives
// the numbers used by the numeric solver.
const test = require('node:test');
const assert = require('node:assert/strict');
const api = require('../src/api');
const {renameNode} = require('../src/examples');
const near = (a, b, what = '') => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), `${what} ${a} ≠ ${b}`);
const t = Math.SQRT1_2, S2 = Math.SQRT2;
// Pseudo-random values that repeat from run to run.
let seed = 7;
const pick = (lo, hi) => {
  seed = (seed * 16807) % 2147483647;
  return Math.round((lo + (seed / 2147483647) * (hi - lo)) * 4) / 4 || 0.75;
};
const solve = (model, values) => {
  const r = api.solve({...model, values});
  assert.ok(r.ok, JSON.stringify(r.errors));
  assert.ok(r.result.symbolic && !r.result.symbolic.error, JSON.stringify(r.result.symbolic));
  return r.result;
};
// The value of a symbolic result at the given values equals the numeric solver with the same values.
const same = (symbolicValue, numericValue, what) => near(symbolicValue, numericValue, what);

const es19 = {
  nodes: [{id: 'A', x: 0, y: 1, supports: ['rollerY', {type: 'rollerX', kx: 'k'}]}, {id: 'B', x: 1, y: 1}, {id: 'C', x: 1, y: 0},
          {id: 'D', x: 2, y: 1, supports: [{type: 'pin', uy: '-δ'}]}],
  members: [{a: 'A', b: 'B', eps: 'ε', slideJ: 'incl', slideJdx: 1, slideJdy: 1}, {a: 'B', b: 'C', qx: 'q', springJ: 'K'},
            {a: 'C', b: 'D', kappa: 'θ'}],
  displacements: [{name: 'δBB', loads: [{member: 'A/B', end: 'B', fx: t, fy: t}, {member: 'B/C', end: 'B', fx: -t, fy: -t}]}]
};
const es20 = {
  nodes: [{id: 'A', x: 0, y: 0, supports: ['pin', {type: 'rotation', kr: 'K'}]}, {id: 'B', x: 1, y: 0}, {id: 'C', x: 1, y: 1},
          {id: 'D', x: 2, y: 1, supports: ['rollerY']}],
  members: [{a: 'A', b: 'B'}, {a: 'B', b: 'C', qx: 'q'}, {a: 'C', b: 'D', kappa: 'θ'}],
  displacements: ['φ_D']
};
const es21 = {
  release: 'r/A/2',
  nodes: [{id: 'A', x: 0, y: 1, supports: [{type: 'fixed', ur: '-φ'}]}, {id: 'B', x: 1, y: 1}, {id: 'D', x: 2, y: 1},
          {id: 'C', x: 0, y: 0, supports: ['rollerX', {type: 'rollerY', ky: 'k'}]}],
  members: [{a: 'A', b: 'B', kappa: 'θ'}, {a: 'B', b: 'D', qy: '-q'}, {a: 'C', b: 'B', type: 'bar', eps: 'ε'}],
  displacements: [{name: 'vD', loads: [{node: 'D', fy: -1}]}]
};
// Truss of exercises 22-24: M panels of side b, pinned at the two left nodes, every bar with the same EA.
function truss(M, loads, displacements) {
  const nodes = [], members = [];
  for (let i = 0; i <= M; i++)
    nodes.push({id: 'T' + i, x: i, y: 1, supports: i ? [] : ['pin']}, {id: 'B' + i, x: i, y: 0, supports: i ? [] : ['pin']});
  for (let i = 0; i < M; i++)
    for (const [a, b] of [['T' + i, 'T' + (i + 1)], ['B' + i, 'B' + (i + 1)], ['T' + i, 'B' + (i + 1)], ['T' + (i + 1), 'B' + (i + 1)]])
      members.push({a, b, type: 'bar', ea: 'EA'});
  for (const [id, field, value] of loads)
    nodes.find(n => n.id === id)[field] = value;
  return {axial: true, nodes, members, displacements};
}

test('Es. 19: δBB′ = √2 εb − θb² − (1/√2 + 1) qb⁴/(3EJ) − qb³/(√2 K) + qb/(2√2 k), senza il cedimento δ', () => {
  for (let i = 0; i < 5; i++) {
    const v = {q: pick(-3, 3), ε: pick(-2, 2), θ: pick(-2, 2), K: pick(0.5, 5), k: pick(0.5, 5), δ: pick(-2, 2)};
    const r = solve(es19, v), d = r.symbolic.displacements[0];
    near(d.value, S2 * v.ε - v.θ - (t + 1) * v.q / 3 - v.q / (S2 * v.K) + v.q / (2 * S2 * v.k), 'δBB');
    same(d.value, r.displacements[0].value, 'numerico');
  }
  const text = solve(es19).symbolic.displacements[0].text;
  assert.equal(text, '√2 εb − (1/3+√2/6) qb⁴/EJ − √2 qb³/(2K) + √2 qb/(4k) − θb²');
});

test('Es. 20: R_D = qb/4 − (EJ/2b) θ/(11/3 + 4EJ/(bK)) e la rotazione φ_D', () => {
  for (let i = 0; i < 5; i++) {
    const v = {q: pick(-3, 3), θ: pick(-2, 2), K: pick(0.5, 5)};
    const r = solve(es20, v), RD = v.q / 4 - 0.5 / (11 / 3 + 4 / v.K) * v.θ;
    near(r.symbolic.unknowns[0].value, RD, 'R_D');
    // φ_D of the sheet is clockwise, the solver counts anticlockwise.
    near(-r.symbolic.displacements[0].value, v.q * (2 / 3 + 1 / (2 * v.K)) - RD * (3 + 2 / v.K) - v.θ, 'φ_D');
    same(r.symbolic.displacements[0].value, r.displacements[0].value, 'numerico');
  }
  const r = solve(es20);
  assert.equal(r.symbolic.unknowns[0].text, '1/4 qb − (3θEJ/(2b))/(11 + 12EJ/(bK))');
  assert.equal(r.symbolic.displacements[0].text, 'qb³/(12EJ) + θb · (13/2 + 9EJ/(bK))/(11 + 12EJ/(bK))');
  assert.deepEqual(r.symbolic.compliances, [{name: 'K', compliance: 'EJ/(bK)'}]);
});

test('Es. 21: W_A e v_D con β = EJ/(kb³)', () => {
  for (let i = 0; i < 5; i++) {
    const v = {q: pick(-3, 3), φ: pick(-2, 2), θ: pick(-2, 2), ε: pick(-2, 2), k: pick(0.5, 5)}, be = 1 / v.k;
    const r = solve(es21, v);
    // W_A of the sheet is clockwise.
    near(-r.symbolic.unknowns[0].value, (1 - 18 * be) / (1 + 3 * be) * v.q / 4 + 3 * v.φ / (1 + 3 * be) + 3 / (1 + 3 * be) * (2 * v.ε - v.θ / 2), 'W_A');
    near(r.symbolic.displacements[0].value, (2 + 41 * be) / (2 + 6 * be) * v.q / 4 - (1 - 12 * be) / (1 + 3 * be) * v.φ / 2 -
        5 * v.ε / (1 + 3 * be) - (1 + 18 * be) / (1 + 3 * be) * v.θ / 4, 'v_D');
    same(r.symbolic.displacements[0].value, r.displacements[0].value, 'numerico');
  }
  assert.match(solve(es21).symbolic.displacements[0].text, /qb⁴\/EJ · \(1\/4 \+ 41EJ\/\(8b³k\)\)\/\(1 \+ 3EJ\/\(b³k\)\)/);
});

test('Es. 22-24: reticolari con EA simbolico, per M da 1 a 6 campate', () => {
  for (let M = 1; M <= 6; M++) {
    const ea = pick(0.5, 4);
    const r22 = solve(truss(M, [['T' + M, 'fx', 'F'], ['B' + M, 'fx', '-F']],
                            [{name: 'δ1+δ2', loads: [{node: 'T' + M, fx: 1}, {node: 'B' + M, fx: -1}]}]), {EA: ea});
    near(r22.symbolic.displacements[0].value, 2 * M / ea, '22');
    assert.equal(r22.symbolic.displacements[0].text, (2 * M) + 'Fb/EA');
    const r23 = solve(truss(M, [['B' + M, 'fy', '-F']], ['v_B' + M]), {EA: ea});
    near(-r23.symbolic.displacements[0].value, 2 * M ** 3 / 3 * (1 + (2 + 3 * S2) / M ** 2 - 3 / (2 * M ** 3)) / ea, '23');
    const tops = Array.from({length: M}, (_, i) => ['T' + (i + 1), 'fy', '-F']);
    const r24 = solve(truss(M, tops, ['v_B' + M]), {EA: ea});
    near(-r24.symbolic.displacements[0].value,
         M ** 4 / 4 * (1 + 4 / (3 * M) + (3 + 4 * S2) / M ** 2 + (8 + 12 * S2) / (3 * M ** 3) - 4 / M ** 4) / ea, '24');
  }
  assert.equal(solve(truss(4, [['B4', 'fy', '-F']], ['v_B4'])).symbolic.displacements[0].text, '−(47+8√2) Fb/EA');
});

test('Tema d’esame a1601a: simboli e numeri insieme danno la soluzione della traccia', () => {
  const model = {
    release: 'A/D/mi',
    nodes: [{id: 'A', x: 0, y: 2}, {id: 'B', x: 2, y: 2}, {id: 'C', x: 3, y: 2}, {id: 'D', x: 0, y: 1, supports: ['rollerX']},
            {id: 'E', x: 2, y: 1}, {id: 'F', x: 1, y: 0, supports: ['pin']}, {id: 'G', x: 2, y: 0}, {id: 'H', x: 3, y: 0}],
    members: [{a: 'A', b: 'B', hj: true, springI: 'K', qy: '-q'}, {a: 'B', b: 'C', hi: true, fyJ: -1}, {a: 'D', b: 'E', mI: '-W'},
              {a: 'F', b: 'G'}, {a: 'G', b: 'H'}, {a: 'A', b: 'D'}, {a: 'B', b: 'E', type: 'bar', eps: '-ε'},
              {a: 'C', b: 'H', slideI: 'axis'}, {a: 'E', b: 'G', slideJ: 'normal', qx: '-q'}]
  };
  // q = F/b, W = Fb, ε = b²F/EJ and K = 4EJ/b as on the sheet: X = W_AD = 57/31 Fb.
  const r = solve(model, {K: 4});
  near(r.unknowns[0].value, 57 / 31);
  near(r.symbolic.unknowns[0].value, 57 / 31);
  assert.equal(r.symbolic.unknowns[0].text,
               '−(3/4 qb²)/(7 + 3EJ/(bK)) + (9Fb)/(7 + 3EJ/(bK)) + (15/2 W)/(7 + 3EJ/(bK)) − (3εEJ/(2b))/(7 + 3EJ/(bK))');
  // The ends of a member, in symbols, agree with the numbers.
  const ab = r.symbolic.members.find(m => m.name === 'AB'), numeric = r.members.find(m => m.name === 'AB');
  near(ab.M.A.value, numeric.M.A.value);
  near(ab.T.B.value, numeric.T.B.value);
});

test('Un modello senza simboli non ha risultati simbolici e resta uguale', () => {
  const r = api.solve(api.example(0));
  assert.ok(r.ok);
  assert.equal(r.result.symbolic, undefined);
  assert.equal(r.model.symbols, undefined);
});

test('I simboli passano nel campo symbols e tornano uguali dal file salvato', () => {
  const first = api.normalize(es20);
  assert.ok(first.ok);
  assert.deepEqual(first.model.symbols, {'B/C.qx': 'q', 'C/D.kappa': 'θ', 'A.supports[1].kr': 'K'});
  assert.equal(first.model.members[1].qx, 1);
  const again = api.normalize(JSON.parse(JSON.stringify(api.toFile({...first.model, values: {K: 3}}))));
  assert.ok(again.ok);
  assert.deepEqual(again.model.symbols, first.model.symbols);
  assert.equal(again.model.nodes[0].supports[1].kr, 3);
});

test('Simboli sbagliati hanno messaggi precisi', () => {
  const wrong = (patch, pattern) => {
    const r = api.normalize(patch(JSON.parse(JSON.stringify(es20))));
    assert.ok(!r.ok);
    assert.match(r.errors.map(e => e.path + ' ' + e.message).join('\n'), pattern);
  };
  wrong(m => { m.members[2].kappa = 'K'; return m; }, /both as a load and as a stiffness/);
  wrong(m => { m.nodes[0].supports[1].kr = '-K'; return m; }, /stiffness must be positive/);
  wrong(m => { m.members[1].qx = 'q + W'; return m; }, /Not a number or a symbol/);
  wrong(m => { m.symbols = {'Z.fx': 'P'}; return m; }, /No field "Z.fx"/);
  wrong(m => { m.values = {K: 0}; return m; }, /values.K/);
});

test('Rinominare un nodo sposta i suoi simboli', () => {
  const model = api.normalize(es20).model;
  assert.equal(renameNode(model, 'C', 'Q'), '');
  assert.deepEqual(model.symbols, {'B/Q.qx': 'q', 'Q/D.kappa': 'θ', 'A.supports[1].kr': 'K'});
  assert.ok(api.solve(model).ok);
});
