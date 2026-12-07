// Models are written in the units of the exam sheets: lengths in b, forces in F,
// couples in W = Fb, distributed loads in q = F/b and stiffnesses in EJ.
const Models = (() => {
  // A node with its list of external supports. The fourth argument is one support name ('pin'),
  // one support with its springs and settlements ({type: 'rollerX', kx: 4}) or a list of them.
  const node = (id, x, y, supports = [], loads = {}) => ({
    id, x, y,
    supports: (Array.isArray(supports) ? supports : [supports])
        .filter(item => item && item !== 'free')
        .map(item => typeof item === 'string' ? {type: item} : {...item}),
    fx: 0, fy: 0, m: 0, ...loads
  });
  // An a → b member is named ab on the sheets. Its dashed side is on the right of that direction.
  const beam = (a, b, data = {}) => ({
    a,
    b,
    type: 'beam',
    fiberSide: 'right',
    hi: false,
    hj: false,
    ea: 1000,
    ei: 1,
    qx: 0,
    qy: 0,
    eps: 0,
    kappa: 0,
    ...data
  });
  // Gives a node the letter it has on the exam sheet. Members, the chosen unknown and the section
  // follow the new name. Returns a message when the name cannot be used.
  function renameNode(model, from, to) {
    if (!/^[A-Za-z0-9_-]{1,14}$/.test(to))
      return 'Il nome usa da 1 a 14 lettere o cifre, senza spazi.';
    if (to === from)
      return '';
    if (model.nodes.some(n => n.id === to))
      return 'Esiste già un nodo con questo nome.';
    const node = model.nodes.find(n => n.id === from);
    if (!node)
      return 'Nodo non trovato.';
    const swap = id => id === from ? to : id;
    node.id = to;
    for (const e of model.members)
      Object.assign(e, {a: swap(e.a), b: swap(e.b)});
    // Unknowns are named r/node/component for reactions and a/b/kind for member actions.
    // The second support of a node adds its index: r/node/component/1.
    const parts = (model.release || '').split('/');
    if (parts[0] === 'r' && parts.length >= 3)
      model.release = ['r', swap(parts[1]), ...parts.slice(2)].join('/');
    else if (parts.length === 3)
      model.release = [swap(parts[0]), swap(parts[1]), parts[2]].join('/');
    if (model.section)
      Object.assign(model.section, {from: swap(model.section.from), to: swap(model.section.to), at: swap(model.section.at)});
    // Symbols are kept by field: A.fx, A.supports[0].kr, A/B.qy.
    if (model.symbols)
      model.symbols = Object.fromEntries(Object.entries(model.symbols).map(([key, text]) => {
        const [head, ...rest] = key.split('.');
        return [[head.split('/').map(swap).join('/'), ...rest].join('.'), text];
      }));
    return '';
  }
  // The six models are exam sheets of "Esercizi vari su PLV 2009-2026", with the letters, loads, unknown
  // and section check of the sheet, so that every result can be compared with the published solution.
  // Tema 1, a1905a.053: telaio chiuso senza vincoli a terra, biella BE con elongazione termica.
  const firstExam = {
    title: 'Tema 1 · Telaio con biella BE',
    note: 'Traccia a1905a.053. Soluzione: X = W_BC = −13/16 Fb.',
    ref: {b: 520, F: 1280},
    // Section of beam FH at F, lower edge on the dashed side: width profile in mm and quota of point *.
    section: {from: 'F', to: 'H', at: 'F', cut: 15, profile: [[0, 21], [14, 21], [14, 7], [55, 7], [55, 49], [63, 49]]},
    grid: 1 / 2,
    axial: false,
    // W_BC, the couple that node B applies to the end B of member BC.
    release: 'B/C/mi',
    nodes: [
      node('A', 0, 0), node('D', 1, 0), node('G', 2, 0, 'free', {fx: -1}), node('B', 0, 2, 'free', {fx: 3}),
      node('E', 2, 2), node('C', 0, 4, 'free', {fx: -2}), node('F', 1, 4, 'free', {m: -7}), node('H', 2, 4)
    ],
    members: [
      beam('A', 'B'), beam('B', 'C', {hj: true}), beam('A', 'D', {hj: true}), beam('B', 'E', {type: 'bar', eps: 2}),
      beam('C', 'F', {qy: -5}), beam('D', 'G', {qy: 5}), beam('F', 'H'), beam('G', 'E'), beam('E', 'H', {hj: true})
    ]
  };
  // Tema 2, a1904a.059: carrello interno su piano inclinato in E, molla rotazionale in B, carichi su un lato del nodo.
  const inclinedRoller = {
    title: 'Tema 2 · Carrello inclinato e molla rotazionale',
    note: 'Traccia a1904a.059. Soluzione: X = W_CD = −1/14 Fb.',
    ref: {b: 790, F: 1660},
    section: {from: 'C', to: 'E', at: 'C', cut: 40, profile: [[0, 36], [6, 36], [12, 12], [41, 12], [41, 24], [53, 24]]},
    grid: 1 / 2,
    axial: false,
    release: 'C/D/mi',
    nodes: [
      node('A', 0, 0, 'rollerY'), node('B', 2, 0), node('C', 0, 1, 'free', {m: -1}), node('D', 2, 1, 'rollerX'),
      node('E', 0, 2), node('F', 1, 2), node('G', 2, 2, 'rollerX')
    ],
    members: [
      beam('A', 'B', {hi: true}), beam('C', 'D', {hj: true}),
      beam('E', 'F', {qy: -1, hi: true, slideI: 'incl', slideIdx: 1, slideIdy: -1}), beam('F', 'G'),
      beam('B', 'D', {springI: 3, hj: true}), beam('D', 'G', {hi: true}), beam('A', 'C', {hi: true, eps: -1, fxI: -1}),
      beam('C', 'E', {fxJ: -1})
    ]
  };
  // Tema 11, a1601a.001: pattini interni in C e in G, carico V_CB sul lato dell'asta, molla rotazionale in A.
  const internalSliders = {
    title: 'Tema 11 · Pattini interni e carico su un lato',
    note: 'Traccia a1601a.001. Soluzione: X = W_AD = 57/31 Fb.',
    ref: {b: 440, F: 550},
    section: {from: 'C', to: 'H', at: 'H', cut: 8, profile: [[0, 18], [6, 18], [6, 6], [48, 6], [48, 42], [54, 42]]},
    grid: 1 / 2,
    axial: false,
    release: 'A/D/mi',
    nodes: [
      node('A', 0, 2), node('B', 2, 2), node('C', 3, 2), node('D', 0, 1, 'rollerX'), node('E', 2, 1),
      node('F', 1, 0, 'pin'), node('G', 2, 0), node('H', 3, 0)
    ],
    members: [
      beam('A', 'B', {qy: -1, springI: 4, hj: true}), beam('B', 'C', {hi: true, fyJ: -1}),
      beam('D', 'E', {mI: -1}), beam('F', 'G'), beam('G', 'H'), beam('A', 'D'),
      beam('B', 'E', {type: 'bar', eps: -1}), beam('C', 'H', {slideI: 'axis'}), beam('E', 'G', {qx: -1, slideJ: 'normal'})
    ]
  };
  // Tema 8, a1803a.061: doppio pendolo a terra in D, carrello con molla traslazionale in E, asta inclinata AB.
  const springSupport = {
    title: 'Tema 8 · Doppio pendolo e molla traslazionale',
    note: 'Traccia a1803a.061. Soluzione: X = W_D = −73/66 Fb.',
    ref: {b: 180, F: 2330},
    section: {from: 'D', to: 'E', at: 'D', cut: 45, profile: [[0, 42], [12, 42], [12, 6], [47, 6], [47, 18], [54, 18]]},
    grid: 1,
    axial: false,
    // W_D, the couple of the double pendulum in D.
    release: 'r/D/2',
    nodes: [
      node('A', 0, 2, 'rollerY'), node('B', 4, 5), node('C', 6, 5), node('D', 8, 5, 'sliderY'),
      node('E', 10, 5, {type: 'rollerX', kx: 4}), node('F', 6, 0, 'free', {m: -1}), node('G', 8, 0), node('H', 10, 0)
    ],
    members: [
      beam('A', 'B', {kappa: -1, fxI: -4}), beam('B', 'C'), beam('C', 'D'), beam('D', 'E', {hj: true}),
      beam('F', 'C', {hj: true}), beam('F', 'G', {hj: true}), beam('G', 'H', {qy: -1}), beam('H', 'E', {hj: true})
    ]
  };
  // Tema 13, a1603a.094: cedimento verticale imposto in I, carrello interno in F, asta inclinata FE lunga √5 b.
  const settlement = {
    title: 'Tema 13 · Cedimento imposto e asta inclinata',
    note: 'Traccia a1603a.094. Soluzione: X = H_I = −4/5 F.',
    ref: {b: 440, F: 560},
    section: {from: 'A', to: 'B', at: 'B', cut: 7, profile: [[0, 48], [6, 48], [6, 12], [41, 12], [41, 24], [55, 24]]},
    grid: 1,
    axial: false,
    release: 'r/I/0',
    nodes: [
      node('A', 0, 1, 'free', {fy: -6}), node('B', 2, 1), node('C', 2, 2), node('D', 4, 2), node('E', 6, 2),
      node('F', 4, 1), node('G', 2, 0, 'rollerY'), node('H', 4, 0, 'rollerX', {m: -4}),
      node('I', 6, 1, {type: 'pin', uy: 8})
    ],
    members: [
      beam('A', 'B'), beam('B', 'C', {qx: 3, hi: true}), beam('C', 'D'), beam('D', 'E'),
      beam('F', 'E', {hi: true, slideI: 'incl', slideIdx: 1, slideIdy: 0}), beam('B', 'G'),
      beam('G', 'H', {kappa: 1}), beam('H', 'F'), beam('F', 'I')
    ]
  };
  // a2001a.148: diagonale AB con carrello verticale in B, pattino in D, molla rotazionale in I.
  const photographedFrame = {
    title: 'Telaio con diagonale AB e molla in I',
    note: 'Traccia a2001a.148. Soluzione: X = W_FI = −31/63 Fb.',
    ref: {b: 930, F: 3570},
    section: {from: 'D', to: 'B', at: 'D', cut: 49, profile: [[0, 49], [13, 49], [13, 7], [50, 7], [50, 21], [64, 21]]},
    grid: 1 / 2,
    axial: false,
    release: 'F/I/mi',
    nodes: [
      node('H', 0, 0, 'pin'), node('F', 1, 0), node('I', 3, 0, 'rollerY'), node('G', 4, 0),
      node('A', 1, 1, 'free', {fx: -1}), node('C', 2, 1, 'rollerY'),
      node('D', 3, 1, 'free', {m: -1}), node('E', 4, 1, 'rollerY'), node('B', 3, 2)
    ],
    members: [
      beam('A', 'B', {hj: true, slideJ: 'incl', slideJdx: 0, slideJdy: 1}),
      beam('A', 'C', {hi: true}), beam('C', 'D', {slideJ: 'normal'}), beam('D', 'E', {hj: true, qy: -1}),
      beam('A', 'F', {hj: true}), beam('D', 'B'), beam('G', 'E', {hj: true}),
      beam('H', 'F', {hi: true}), beam('F', 'I', {kappa: -1}), beam('I', 'G', {springI: 1, slideJ: 'axis'})
    ]
  };
  // Tema 14, a2103a.002: molla traslazionale sotto il carrello in E, carrello interno inclinato in F, bielle BD e BE.
  const springRoller = {
    title: 'Tema 14 · Molla in E e carrello inclinato in F',
    note: 'Traccia a2103a.002. Soluzione: X = W_AC = 42/31 Fb.',
    ref: {b: 570, F: 4040},
    section: {from: 'D', to: 'E', at: 'D', cut: 11, profile: [[0, 21], [7, 21], [7, 7], [49, 7], [56, 49], [63, 49]]},
    grid: 1 / 2,
    axial: false,
    // W_AC, the couple of node A on the end A of member CA.
    release: 'C/A/mj',
    nodes: [
      node('A', 0, 0, 'rollerX'), node('B', 2, 0, 'rollerY'), node('F', 3, 0, 'free', {m: -1}), node('C', 0, 1, 'free', {fx: -1}),
      node('D', 2, 1), node('E', 3, 1, {type: 'rollerY', ky: 4})
    ],
    members: [
      beam('A', 'B', {qy: -1, hj: true}), beam('C', 'A', {springI: 4, kappa: -1}), beam('D', 'B', {type: 'bar'}), beam('C', 'D', {hj: true}),
      beam('E', 'F', {hi: true}), beam('B', 'F', {hi: true, slideJ: 'incl', slideJdx: 1, slideJdy: 1}), beam('B', 'E', {type: 'bar'}),
      beam('D', 'E', {hi: true, hj: true, mI: -1})
    ]
  };
  // Tema 15, a2204a.040: carrello su piano inclinato in H, molle traslazionali in C e in F, curvatura su FE.
  const twoSprings = {
    title: 'Tema 15 · Carrello inclinato in H e due molle',
    note: 'Traccia a2204a.040. Soluzione: X = H_B = 171/275 F.',
    ref: {b: 280, F: 3030},
    section: {from: 'C', to: 'D', at: 'C', cut: 15, profile: [[0, 28], [14, 28], [14, 14], [42, 14], [42, 56], [55, 56], [63, 0]]},
    grid: 1 / 2,
    axial: false,
    release: 'r/B/0',
    nodes: [
      node('B', 0, 0, 'rollerX'), node('D', 3, 0, 'free', {fy: -4}), node('C', 4, 0, {type: 'rollerY', ky: 4}), node('A', 0, 2),
      node('E', 4, 2, 'free', {fx: -1}), node('H', 0, 4, {type: 'roller', dx: 1, dy: 1}), node('G', 1, 4),
      node('F', 4, 4, {type: 'rollerX', kx: 4})
    ],
    members: [
      beam('A', 'B', {qx: -1, hj: true}), beam('C', 'D', {hj: true}), beam('D', 'B', {type: 'bar'}), beam('E', 'A', {type: 'bar'}),
      beam('F', 'G', {hj: true}), beam('G', 'H', {hi: true}), beam('F', 'E', {kappa: -1, hj: true}), beam('H', 'A'), beam('E', 'C', {hi: true})
    ]
  };
  // Tema 16, a2302b.199: cedimento imposto in F, carrello interno in C, molla rotazionale in I, curvatura su HG.
  const settledFrame = {
    title: 'Tema 16 · Cedimento in F e carrello interno in C',
    note: 'Traccia a2302b.199. Soluzione: X = V_G = −27/2 F.',
    ref: {b: 930, F: 440},
    section: {from: 'E', to: 'D', at: 'D', cut: 10, profile: [[0, 24], [6, 24], [6, 12], [47, 12], [47, 48], [54, 48]]},
    grid: 1 / 2,
    axial: false,
    release: 'r/G/1',
    nodes: [
      node('F', 0, 0, {type: 'pin', uy: 7}), node('J', 2, 0, 'pin'), node('I', 3, 0), node('A', 0, 1), node('G', 1, 1, 'rollerY'),
      node('H', 2, 1), node('E', 3, 1, 'free', {m: -3}), node('B', 0, 2), node('C', 1, 2), node('D', 3, 2, 'free', {fx: -4})
    ],
    members: [
      beam('A', 'B'), beam('C', 'B', {qy: 2, hi: true, slideI: 'incl', slideIdx: 1, slideIdy: 0}), beam('D', 'C', {hj: true}), beam('E', 'D'),
      beam('F', 'A', {hi: true}), beam('G', 'A', {hj: true}), beam('H', 'G', {hi: true, kappa: 9}), beam('E', 'H', {hj: true}), beam('I', 'E'),
      beam('I', 'J', {springI: 5, hj: true})
    ]
  };
  // Tema 17, a2504a.020: pattini interni in A, D e F, molle traslazionali in B e in H, elongazione e carico su HG.
  const threeSliders = {
    title: 'Tema 17 · Tre pattini interni e due molle',
    note: 'Traccia a2504a.020. Soluzione: X = W_FI = 13/54 Fb.',
    ref: {b: 620, F: 3980},
    section: {from: 'D', to: 'G', at: 'G', cut: 15, profile: [[0, 28], [14, 28], [14, 14], [49, 14], [56, 56], [62, 56]]},
    grid: 1 / 2,
    axial: false,
    release: 'F/I/mi',
    nodes: [
      node('I', 0, 0, 'free', {fx: -1}), node('F', 1, 0), node('C', 2, 0, 'pin'), node('H', 0, 1, {type: 'rollerX', kx: 4}), node('E', 1, 1),
      node('A', 2, 1), node('G', 0, 2, 'rollerY'), node('D', 1, 2), node('B', 2, 2, {type: 'rollerX', kx: 4})
    ],
    members: [
      beam('A', 'B', {hj: true}), beam('C', 'A', {hj: true, fxJ: -1}), beam('B', 'D', {hi: true, slideJ: 'axis'}),
      beam('E', 'A', {slideJ: 'axis'}), beam('C', 'F', {kappa: -1, slideJ: 'axis'}), beam('D', 'G'), beam('E', 'H', {mI: -1}),
      beam('F', 'I', {hj: true}), beam('H', 'G', {hi: true, qx: -1, eps: -1, fxJ: -1}), beam('I', 'H', {hi: true})
    ]
  };
  // Tema 18, a2506b.041: cedimento imposto in G, pattini in D, E e H, molle in F e in H, sezione con il fondo a punta.
  const pointedSection = {
    title: 'Tema 18 · Cedimento in G, pattini e sezione a punta',
    note: 'Traccia a2506b.041. Soluzione: X = V_A = −40/19 F.',
    ref: {b: 890, F: 1270},
    section: {from: 'D', to: 'A', at: 'D', cut: 61, profile: [[0, 0], [9, 72], [27, 72], [27, 18], [62, 18], [62, 36], [81, 36]]},
    grid: 1 / 2,
    axial: false,
    release: 'r/A/1',
    nodes: [
      node('G', 0, 0, {type: 'rollerY', uy: -1}), node('H', 1, 0), node('I', 2, 0, 'rollerX', {fy: 4}), node('D', 0, 1),
      node('F', 1, 1, {type: 'rollerX', kx: 4}, {fy: -1}), node('E', 2, 1), node('A', 0, 2, 'rollerY'), node('B', 1, 2),
      node('C', 2, 2, 'rollerX', {fy: -1})
    ],
    members: [
      beam('A', 'B', {hi: true}), beam('B', 'C'), beam('D', 'A', {qx: -1, hj: true}), beam('E', 'C', {slideI: 'axis'}), beam('D', 'F', {hj: true}),
      beam('G', 'D', {hi: true, kappa: -1, slideJ: 'axis'}), beam('H', 'F', {hj: true}), beam('I', 'E', {hi: true}),
      beam('G', 'H', {hi: true, eps: -1, springJ: 4}), beam('H', 'I', {slideI: 'axis', hj: true})
    ]
  };
  return {node, beam, renameNode, examples: [firstExam, inclinedRoller, springSupport, internalSliders, settlement, photographedFrame,
                                             springRoller, twoSprings, settledFrame, threeSliders, pointedSection]};
})();
if (typeof module !== 'undefined')
  module.exports = Models;
