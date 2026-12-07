// The virtual work sheet is compared with the text of the published solution sheets.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = vm.createContext({Intl});
for (const file of ['solver', 'examples', 'numbers', 'section', 'drawing', 'report'])
  vm.runInContext(fs.readFileSync(require.resolve('../src/' + file), 'utf8'), context, {filename: file + '.js'});
const {Mechanics, Models, NumericDisplay, Report} = vm.runInContext('({Mechanics, Models, NumericDisplay, Report})', context);
const exam = number => Models.examples.find(m => m.title.startsWith('Tema ' + number + ' '));

// Renders one tab into a stand-in host and returns its rows as plain text, cells separated by |.
function sheet(number, tab, decimals = false) {
  const model = exam(number), r = Mechanics.solve(model);
  NumericDisplay.learn(model);
  const plot = id => ({id, clientWidth: 420, clientHeight: 320, setAttribute() {}});
  const host = {innerHTML: '', querySelectorAll: () => [], querySelector: q => /plot|plv/.test(q) ? plot(q.slice(1)) : null};
  Report.render(host, model, r, {tab, stage: 'final', comp: 'all', decimals}, () => {});
  return host.innerHTML.replace(/<\/tr>/g, '\n').replace(/<br>/g, '\n').replace(/<\/t[dh]>/g, '|').replace(/<[^>]+>/g, '');
}
const row = (text, start) => text.split('\n').find(line => line.startsWith(start));

test('Quadro PLV del tema 1 (a1905a.053): stessi polinomi e stessi integrali della soluzione', () => {
  const text = sheet(1, 'plv');
  assert.match(text, /Quadro contributi PLV per iperstatica X=WBC/);
  assert.equal(row(text, 'AB 2b'), 'AB 2b|-1/2x/b|-1/4Fb+1/8Fx|1/8Fx-1/16Fx²/b|1/4x²/b²|1/12Fb²/EJ|2/3Xb/EJ|');
  assert.equal(row(text, 'BA 2b'), 'BA 2b|1-1/2x/b|1/8Fx|1/8Fx-1/16Fx²/b|1-x/b+1/4x²/b²|');
  assert.equal(row(text, 'GE 2b'), 'GE 2b|1/2x/b|9/4Fb+7/8Fx|9/8Fx+7/16Fx²/b|1/4x²/b²|41/12Fb²/EJ|2/3Xb/EJ|');
  assert.equal(row(text, 'CF b'), 'CF b|0|1/4Fx-5/2qx²|0|0|0|0|');
  assert.equal(row(text, 'FC b'), 'FC b|0|9/4Fb-19/4Fx+5/2qx²|0|0|');
  assert.equal(row(text, 'BE|'), 'BE|elongazione asta N1BEεBELBE|-4Fb²/EJ||');
  assert.equal(row(text, '|totali'), '|totali|13/6Fb²/EJ|8/3Xb/EJ|');
  assert.equal(row(text, '|iperstatica'), '|iperstatica X=WBC|-13/16Fb||');
  assert.match(text, /LXXBC = ∫02b \(1-x\/b\+1\/4x²\/b²\) 1\/EJ dx = \[x-1\/2x²\/b\+1\/12x³\/b²\]02b 1\/EJ = 2\/3b\/EJ/);
  assert.match(text, /LXoEH = ∫02b \(4Fb-4Fx\+Fx²\/b\) 1\/EJ dx = \[4Fbx-2Fx²\+1\/3Fx³\/b\]02b 1\/EJ = 8\/3Fb²\/EJ/);
});

test('Quadro PLV del tema 2 (a1904a.059): molla rotazionale ed elongazione termica', () => {
  const text = sheet(2, 'plv');
  assert.equal(row(text, 'AC b'), 'AC b|-x/b|Fx|-Fx²/b|x²/b²|-1/3Fb²/EJ|1/3Xb/EJ|');
  assert.equal(row(text, 'EF b'), 'EF b|0|Fx-1/2qx²|0|0|0|0|');
  assert.equal(row(text, 'AC|'), 'AC|elongazione asta N1ACεACLAC|1/2Fb²/EJ||');
  assert.equal(row(text, 'BD|'), 'BD|molla asta W1BD(WoBD+XWxBD)/kBD||1/3Xb/EJ|');
  assert.equal(row(text, '|totali'), '|totali|1/6Fb²/EJ|7/3Xb/EJ|');
  assert.equal(row(text, '|iperstatica'), '|iperstatica X=WCD|-1/14Fb||');
});

test('Quadro PLV del tema 13 (a1603a.094): incognita forza, curvatura, cedimento e radici', () => {
  const text = sheet(13, 'plv');
  assert.equal(row(text, 'GH 2b'), 'GH 2b|-1/4x|-9Fb+13/8Fx|Fb/EJ|9/4Fbx-13/32Fx²|-1/4Fbx/EJ|1/16x²|(41/12-1/2)Fb³/EJ|1/6Xb³/EJ|');
  assert.equal(row(text, 'HG 2b'), 'HG 2b|1/2b-1/4x|23/4Fb+13/8Fx|-Fb/EJ|23/8Fb²-5/8Fbx-13/32Fx²|-1/2Fb²/EJ+1/4Fbx/EJ|1/4b²-1/4bx+1/16x²|');
  assert.equal(row(text, 'FI 2b'), 'FI 2b|1/2b-1/4x|-7/4Fb+7/8Fx|0|-7/8Fb²+7/8Fbx-7/32Fx²|0|1/4b²-1/4bx+1/16x²|(-7/12+0)Fb³/EJ|1/6Xb³/EJ|');
  assert.equal(row(text, 'FE √5b'), 'FE √5b|0|3√5/10Fx|0|0|0|0|0+0|0|');
  assert.equal(row(text, 'I|'), 'I|cedimento nodo −V1I vI|-2Fb³/EJ||');
  assert.equal(row(text, '|totali'), '|totali|1/3Fb³/EJ|5/12Xb³/EJ|');
  assert.equal(row(text, '|iperstatica'), '|iperstatica X=HI|-4/5F||');
});

test('Quadro PLV del tema 8 (a1803a.061): curvatura termica su asta inclinata', () => {
  const text = sheet(8, 'plv');
  assert.equal(row(text, 'AB 5b'), 'AB 5b|1/10x/b|9/10Fx|-Fb/EJ|9/100Fx²/b|-1/10Fx/EJ|1/100x²/b²|(15/4-5/4)Fb²/EJ|5/12Xb/EJ|');
  assert.equal(row(text, 'BA 5b'), 'BA 5b|-1/2+1/10x/b|-9/2Fb+9/10Fx|Fb/EJ|9/4Fb-9/10Fx+9/100Fx²/b|-1/2Fb/EJ+1/10Fx/EJ|1/4-1/10x/b+1/100x²/b²|');
  assert.equal(row(text, 'CD 2b'), 'CD 2b|3/4+1/8x/b|3/4Fb-17/8Fx|0|9/16Fb-3/2Fx-17/64Fx²/b|0|9/16+3/16x/b+1/64x²/b²|(-31/12+0)Fb²/EJ|37/24Xb/EJ|');
  assert.equal(row(text, '|totali'), '|totali|73/24Fb²/EJ|11/4Xb/EJ|');
  assert.equal(row(text, '|iperstatica'), '|iperstatica X=WD|-73/66Fb||');
});

test('Reazioni: azioni dei nodi sulle aste e reazioni vincolari', () => {
  const text = sheet(1, 'reactions');
  // As on the REAZIONI sheet of a1905a.053.
  assert.equal(row(text, 'AB|A'), 'AB|A|-17/32 F|1/4 F|1/4 Fb|');
  assert.equal(row(text, 'BE|B'), 'BE|B|33/16 F|0|0|');
  // W_BC is the unknown of the sheet: the couple of node B on member BC.
  assert.equal(row(text, 'BC|B'), 'BC|B|13/32 F|1/4 F|-13/16 Fb|');
  assert.match(text, /Corpo libero in equilibrio/);
  assert.equal(row(sheet(13, 'reactions'), 'HI'), 'HI|-4/5 F|');
  // Every member is in equilibrium under its end actions and its own loads.
  for (const model of Models.examples) {
    const r = Mechanics.solve(model);
    Report.endActions(r, r.final).forEach(([a, b], k) => {
      const e = r.elements[k];
      assert.ok(Math.abs(a.h + b.h + e.qx * e.L + e.endLoads[0][0] + e.endLoads[1][0]) < 1e-9, model.title + ' ' + e.key);
      assert.ok(Math.abs(a.v + b.v + e.qy * e.L + e.endLoads[0][1] + e.endLoads[1][1]) < 1e-9, model.title + ' ' + e.key);
    });
  }
});

test('Con Mostra decimali il quadro usa numeri decimali', () => {
  assert.equal(row(sheet(1, 'plv', true), '|iperstatica'), '|iperstatica X=WBC|-0,8125Fb||');
});

test('Più incognite: un quadro per ciascuna, con i termini misti', () => {
  const {node, beam} = Models;
  const model = {title: 'Trave incastrata e appoggiata in mezzeria', ref: {b: 1000, F: 1000}, axial: false, release: '',
    nodes: [node('A', 0, 0, 'fixed'), node('B', 2, 0, 'rollerY'), node('C', 4, 0, 'rollerY')],
    members: [beam('A', 'B', {qy: -1}), beam('B', 'C', {qy: -1})]};
  const r = Mechanics.solve(model);
  assert.equal(r.X.length, 2);
  NumericDisplay.learn(model);
  const plot = id => ({id, clientWidth: 420, clientHeight: 320, setAttribute() {}});
  const host = {innerHTML: '', querySelectorAll: () => [], querySelector: q => /plot|plv/.test(q) ? plot(q.slice(1)) : null};
  for (const tab of ['diagrams', 'reactions', 'equilibrium', 'plv'])
    Report.render(host, model, r, {tab, stage: 'final', comp: 'all'}, () => {});
  const text = host.innerHTML.replace(/<[^>]+>/g, '');
  assert.match(text, /Quadro contributi PLV per iperstatica X1=/);
  assert.match(text, /Quadro contributi PLV per iperstatica X2=/);
  assert.match(text, /∫X2M1M2\/EJdx/);
  // The three vertical reactions carry the whole distributed load.
  const value = label => r.final.vector[r.descriptors.findIndex(d => d.label === label)];
  assert.ok(Math.abs(value('V_A') + value('V_B') + value('V_C') - 4) < 1e-9);
});

test('Equazioni di un’asta: N, T e M su principale, servizio e finale', () => {
  // Same stand-in host as above, with the member chosen in the picker.
  const equations = (number, key) => {
    const model = exam(number), r = Mechanics.solve(model);
    NumericDisplay.learn(model);
    const plot = id => ({id, clientWidth: 420, clientHeight: 320, setAttribute() {}});
    const host = {innerHTML: '', querySelectorAll: () => [], querySelector: q => /plot/.test(q) ? plot(q.slice(1)) : null};
    Report.render(host, model, r, {tab: 'diagrams', stage: 'final', comp: 'all', member: r.elements.findIndex(e => e.key === key)}, () => {});
    const html = host.innerHTML, start = html.indexOf('<table class="equations">');
    return html.slice(start, html.indexOf('</table>', start)).replace(/<\/tr>/g, '\n').replace(/<\/t[dh]>/g, '|').replace(/<[^>]+>/g, '');
  };
  const ab = equations(1, 'A/B');
  assert.equal(row(ab, 'Principale'), 'Principale|-1/4F|1/8F|-1/4Fb+1/8Fx|carichi assegnati, X = 0|');
  assert.equal(row(ab, 'Servizio'), 'Servizio|0|-1/2X/b|-1/2Xx/b|effetto di X = WBC|');
  assert.equal(row(ab, 'Finale'), 'Finale|-1/4F|17/32F|-1/4Fb+17/32Fx|X = -13/16 Fb|');
  // A loaded member, a bar and an unknown force.
  assert.equal(row(equations(1, 'C/F'), 'Principale'), 'Principale|2F|1/4F-5qx|1/4Fx-5/2qx²|carichi assegnati, X = 0|');
  assert.equal(row(equations(1, 'B/E'), 'Servizio'), 'Servizio|-X/b|0|0|effetto di X = WBC|');
  assert.equal(row(equations(1, 'B/E'), 'Finale'), 'Finale|-33/16F|0|0|X = -13/16 Fb|');
  assert.equal(row(equations(13, 'G/H'), 'Servizio'), 'Servizio|0|-1/4X|-1/4Xx|effetto di X = HI|');
  assert.equal(row(equations(13, 'F/E'), 'Finale'), 'Finale|-3√5/20F|3√5/10F|3√5/10Fx|X = -4/5 F|');
});
