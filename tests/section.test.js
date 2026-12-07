// Section checks of the exam sheets, compared with the published values.
const test = require('node:test');
const assert = require('node:assert/strict');
const {solve} = require('../src/solver');
const {examples} = require('../src/examples');
const Section = require('../src/section');
// Models by sheet: the five themes and the frame with the diagonal AB.
const exam = number => number === 'a2001a' ? examples.find(m => m.release === 'F/I/mi') :
    examples.find(m => m.title.startsWith('Tema ' + number + ' '));
const near = (a, b, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);
const rounded = (value, digits) => Number(value.toFixed(digits));

// [tema, A, Ju, Jv, yg, N, T, M, xm, ym, σm, σc, τc, σ von Mises, S*] of the published solutions:
// a1905a.053, a1904a.059, a1803a.061 (T printed as 4078), a1601a.001, a1603a.094, a2001a.148.
const published = [
  [1, 973, 502361, 90409, 36.06, 2040, -6080, 3161600, 14, 0, 229.0, 134.6, 15.03, 137.1, 8695],
  [2, 996, 312739, 49968, 24.73, -1660, -3320, 2622800, 30, 53, -238.8, -129.7, 5.842, 130.1, 6603],
  [8, 840, 261182, 78120, 18.55, 8621, 4077.5, -1467900, 30, 54, 209.5, 158.9, 11.33, 160.1, 4355],
  [11, 612, 225968, 40716, 32.65, 0, -1925, -1452000, 12, 0, -209.8, -158.4, 4.983, 158.6, 3510],
  [13, 1044, 366752, 76464, 25.73, 0, -3360, -2956800, 36, 55, 236.0, -151.0, 5.174, 151.3, 6777],
  ['a2001a', 1190, 572929, 139315, 24.42, 0, -3570, 3320100, 35, 64, -229.4, -142.5, 8.683, 143.2, 9755],
  // a2103a.002, a2204a.040, a2302b.199, a2504a.020, a2506b.041 (Ju printed as 1736410).
  [14, 980, 449357, 95240, 40.42, 12120, -4040, 2302800, 14, 0, 219.5, 163.2, 8.102, 163.8, 6308],
  [15, 1736, 616553, 251533, 35.68, 6060, -12120, 3393600, 14, 0, 199.9, 117.3, 16.2, 120.6, 11540],
  [16, 972, 321252, 77328, 31.31, 1320, -1760, -2455200, 12, 0, -238.0, -161.5, 2.372, 161.6, 5196],
  [17, 1463, 646313, 155436, 34.89, 0, 2985, 3701400, 14, 0, 199.8, 113.9, 3.7, 114.1, 11216],
  [18, 2934, 1736410, 720738, 34.84, -3944, 8255, -7912100, 54, 81, 209.0, 117.9, 6.75, 118.4, 25557]
];
for (const [number, area, ju, jv, yg, n, t, m, xm, ym, sm, sc, tc, vm, s] of published)
  test('Sezione del tema ' + number + ': proprietà e tensioni come nella soluzione', () => {
    const model = exam(number), h = Section.evaluate(model, solve(model));
    near(h.area, area);
    // The sheets print the moments of inertia with six significant digits.
    near(h.inertia, ju, 5e-6);
    near(h.inertiaV, jv, 5e-6);
    assert.equal(rounded(h.centroid, 2), yg);
    assert.equal(Math.round(h.n), n);
    near(h.t, t);
    near(h.m, m);
    assert.deepEqual([h.xMax, h.yMax], [xm, ym]);
    assert.equal(rounded(h.maxStress, 1), sm);
    assert.equal(rounded(h.stress, 1), sc);
    assert.equal(Number(h.shear.toPrecision(4)), tc);
    assert.equal(rounded(h.vonMises, 1), vm);
    assert.equal(Math.round(h.firstMoment), s);
  });

test('Profilo della sezione: tratti inclinati, corda e momento statico', () => {
  // Triangle of base 48 and height 6 above a 48 × 13 flange, as on the roof of the section of tema 2.
  const roof = [[0, 48], [13, 48], [19, 0]], p = Section.properties(roof);
  near(p.area, 48 * 13 + 48 * 6 / 2);
  near(p.centroid, (48 * 13 * 6.5 + 144 * 15) / (48 * 13 + 144));
  near(Section.chord(roof, 16), 24);
  near(Section.chord([[0, 20], [10, 20], [10, 4], [30, 4]], 10), 4);
  // The parts above and below any quota have opposite first moments about the centroid.
  near(Section.firstMoment(roof, 0, p.centroid), 0, 1e-9);
  assert.ok(Section.firstMoment(roof, 10, p.centroid) > 0);
  assert.equal(Section.outline(roof).length, 6);
  assert.ok(!Section.valid([[0, 10], [5]]) && !Section.valid([[5, 10], [0, 10]]) && Section.valid(roof));
  // Seen from the other end of the member the moment changes sign and the shear does not.
  const model = structuredClone(exam(1)), r = solve(model), direct = Section.actions(model, r);
  model.section = {...model.section, from: 'H', to: 'F'};
  const turned = Section.actions(model, r);
  near(turned.m, -direct.m);
  near(turned.t, direct.t);
  near(turned.n, direct.n);
});
