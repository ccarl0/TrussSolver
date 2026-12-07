/* Symbolic results of the force method, as on the solved exercises: qb⁴/(3EJ), √2 εb, qb³/K, ...
 * Loads, settlements, imposed strains and stiffnesses of springs and bars may be written as symbols:
 * "q", "-2δ", "3/2 W" for loads, "K", "4k", "EA" for stiffnesses. The numeric solver runs unchanged with a
 * value for each symbol (model.values, 1 by default). The symbolic results come from two facts of the
 * force method: they are linear in the loads, so each load symbol is solved on its own, and stiffnesses
 * enter only the virtual work, as compliances EJ/(bK), EJ/(kb³), EJ/(b²EA). The compatibility equations
 * are solved here with polynomial entries in those compliances: every result is a sum, one term per load
 * symbol, of a rational function of the compliances times the symbol and its powers of b and EJ. */
const Symbolic = (() => {
  /* eslint-disable no-undef */
  const M = typeof Mechanics !== 'undefined' ? Mechanics : require('./solver');
  const Numbers = typeof NumericDisplay !== 'undefined' ? NumericDisplay : require('./numbers');
  /* eslint-enable no-undef */
  // Units as powers of [F, b, EJ].
  const U = {
    F: [1, 0, 0], Fb: [1, 1, 0], q: [1, -1, 0], eps: [1, 2, -1], kappa: [1, 1, -1], move: [1, 3, -1], turn: [1, 2, -1],
    kLin: [0, -3, 1], kRot: [0, -1, 1], kAx: [0, -2, 1]
  };
  const nodeLoads = {fx: U.F, fy: U.F, m: U.Fb};
  const supportLoads = {ux: U.move, uy: U.move, ur: U.turn, un: U.move};
  const supportStiff = {kx: U.kLin, ky: U.kLin, kr: U.kRot, kn: U.kLin};
  const memberLoads = {qx: U.q, qy: U.q, eps: U.eps, kappa: U.kappa, fxI: U.F, fyI: U.F, mI: U.Fb, fxJ: U.F, fyJ: U.F, mJ: U.Fb};
  const memberStiff = {springI: U.kRot, springJ: U.kRot, ea: U.kAx};
  const units = {F: U.F, Fb: U.Fb, 'Fb³/EJ': U.move, 'Fb²/EJ': U.turn};

  // Keys of the symbols map: A.fx, A.supports[0].kr, A/B.qy.
  const nodeKey = (id, field) => id + '.' + field;
  const supportKey = (id, s, field) => id + '.supports[' + s + '].' + field;
  const memberKey = (a, b, field) => a + '/' + b + '.' + field;
  // Every field that may hold a symbol, in a fixed order, with its unit and role.
  function places(model) {
    const out = [];
    const add = (key, obj, field, unit, role) => out.push({key, obj, field, unit, role});
    for (const n of Array.isArray(model.nodes) ? model.nodes : []) {
      if (!n || typeof n !== 'object')
        continue;
      for (const [f, unit] of Object.entries(nodeLoads))
        add(nodeKey(n.id, f), n, f, unit, 'load');
      (Array.isArray(n.supports) ? n.supports : []).forEach((item, s) => {
        if (!item || typeof item !== 'object')
          return;
        for (const [f, unit] of Object.entries(supportLoads))
          add(supportKey(n.id, s, f), item, f, unit, 'load');
        for (const [f, unit] of Object.entries(supportStiff))
          add(supportKey(n.id, s, f), item, f, unit, 'stiff');
      });
    }
    for (const e of Array.isArray(model.members) ? model.members : []) {
      if (!e || typeof e !== 'object')
        continue;
      for (const [f, unit] of Object.entries(memberLoads))
        add(memberKey(e.a, e.b, f), e, f, unit, 'load');
      for (const [f, unit] of Object.entries(memberStiff))
        add(memberKey(e.a, e.b, f), e, f, unit, 'stiff');
    }
    return out;
  }
  // Fields that accept a symbol, for the editor.
  const symbolFields = new Set([...Object.keys(nodeLoads), ...Object.keys(supportLoads), ...Object.keys(supportStiff),
                                ...Object.keys(memberLoads), ...Object.keys(memberStiff)]);

  // A symbol with an optional rational coefficient: q, -q, 2q, 3/2 q, q/2, 2·q, -δ̄, EA.
  const NUM = '(?:\\d+(?:[.,]\\d*)?|[.,]\\d+)';
  const NAME = '[A-Za-z\\u0370-\\u03ff][A-Za-z0-9_\'\\u0370-\\u03ff\\u0300-\\u036f]*';
  const TERM = new RegExp(`^([+-])?(${NUM})?(?:/(${NUM}))?[*·]?(${NAME})(?:/(${NUM}))?$`, 'u');
  const reserved = new Set(['b', 'EJ', 'x', 's', 'L']);
  function parseTerm(text) {
    if (typeof text !== 'string')
      return null;
    const m = text.replace(/\s+/g, '').replace(/−/g, '-').match(TERM);
    if (!m || reserved.has(m[4]))
      return null;
    const num = s => Number(s.replace(',', '.'));
    let coef = m[2] ? num(m[2]) : 1;
    if (m[3])
      coef /= num(m[3]);
    if (m[5])
      coef /= num(m[5]);
    if (m[1] === '-')
      coef = -coef;
    return Number.isFinite(coef) && coef !== 0 ? {coef, name: m[4]} : null;
  }
  const isNumber = value => typeof value === 'number' || (typeof value === 'string' && Number.isFinite(Numbers.parse(value)));
  const valueOf = (values, name) => name === 'F' ? 1 : values && Number.isFinite(values[name]) ? values[name] : 1;

  // Moves the symbols of a model, written in its fields or in model.symbols, into model.symbols and puts in each
  // field its numeric value. Returns {model, errors}: the model is a copy.
  function extract(source) {
    const model = JSON.parse(JSON.stringify(source)), errors = [];
    const given = model.symbols && typeof model.symbols === 'object' && !Array.isArray(model.symbols) ? model.symbols : {};
    if (model.symbols !== undefined && given !== model.symbols)
      errors.push({path: 'symbols', message: 'Expected an object {"A/B.qy": "-q", "C.supports[0].kr": "K"}.'});
    const values = model.values && typeof model.values === 'object' && !Array.isArray(model.values) ? model.values : {};
    if (model.values !== undefined && values !== model.values)
      errors.push({path: 'values', message: 'Expected an object of numbers, such as {"q": 1, "K": 3}.'});
    for (const [name, v] of Object.entries(values))
      if (!Number.isFinite(v) || v === 0)
        errors.push({path: 'values.' + name, message: 'Expected a number other than 0.'});
    const symbols = {}, list = places(model), byKey = new Map(list.map(p => [p.key, p]));
    for (const [key, text] of Object.entries(given)) {
      if (!byKey.has(key))
        errors.push({path: 'symbols.' + key, message: `No field "${key}". Write node.field (A.fx), node.supports[i].field (A.supports[0].kr) or a/b.field (A/B.qy).`});
      else
        symbols[key] = text;
    }
    for (const p of list) {
      const raw = p.obj[p.field];
      if (typeof raw === 'string' && !isNumber(raw))
        symbols[p.key] = raw.trim();
      else if (raw !== undefined && Object.hasOwn(given, p.key) && Number(raw) === 0)
        delete symbols[p.key];
    }
    const roles = new Map();
    for (const [key, text] of Object.entries(symbols)) {
      const p = byKey.get(key), t = parseTerm(text), path = key;
      if (!t) {
        errors.push({path, message: `Not a number or a symbol: ${JSON.stringify(text)}. Write 2, "3/2", "q", "-2q", "q/2" or "K".`});
        continue;
      }
      const seen = roles.get(t.name);
      if (p.role === 'stiff') {
        if (t.name === 'F')
          errors.push({path, message: 'F is the unit of the loads: give the stiffness another symbol, such as K.'});
        else if (t.coef < 0)
          errors.push({path, message: 'A stiffness must be positive.'});
        else if (!(valueOf(values, t.name) > 0))
          errors.push({path: 'values.' + t.name, message: 'A stiffness needs a positive value.'});
      }
      if (seen && seen.role !== p.role)
        errors.push({path, message: `"${t.name}" is used both as a load and as a stiffness.`});
      else if (seen && p.role === 'stiff' && seen.unit.join() !== p.unit.join())
        errors.push({path, message: `"${t.name}" is the stiffness of springs with different units: use two symbols.`});
      if (!seen)
        roles.set(t.name, {role: p.role, unit: p.unit});
      p.obj[p.field] = t.coef * valueOf(values, t.name);
    }
    delete model.symbols;
    delete model.values;
    if (Object.keys(symbols).length) {
      model.symbols = symbols;
      const used = Object.fromEntries(Object.entries(values).filter(([name]) => roles.has(name)));
      if (Object.keys(used).length)
        model.values = used;
    }
    return {model, errors};
  }
  // Puts in each symbolic field of a normalized model its numeric value, after a change of model.values.
  function refresh(model) {
    const byKey = new Map(places(model).map(p => [p.key, p]));
    for (const [key, text] of Object.entries(model.symbols || {})) {
      const p = byKey.get(key), t = parseTerm(text);
      if (p && t)
        p.obj[p.field] = t.coef * valueOf(model.values, t.name);
    }
  }
  // Names of the symbols of a model, with their role and numeric value.
  function names(model) {
    const byKey = new Map(places(model).map(p => [p.key, p])), out = new Map();
    for (const [key, text] of Object.entries(model.symbols || {})) {
      const t = parseTerm(text), p = byKey.get(key);
      if (t && p && t.name !== 'F' && !out.has(t.name))
        out.set(t.name, p.role);
    }
    return [...out].map(([name, role]) => ({name, role, value: valueOf(model.values, name)}));
  }
  // A field of the editor written as a symbol: stored in model.symbols, with its numeric value in the field.
  function assign(model, key, obj, field, text) {
    const t = parseTerm(text);
    if (!t)
      return false;
    model.symbols = {...(model.symbols || {}), [key]: text.trim()};
    obj[field] = t.coef * valueOf(model.values, t.name);
    return true;
  }
  // Drops the symbols of fields that no longer exist or hold 0: a removed member, a hinge in place of a spring.
  function prune(model) {
    if (!model.symbols)
      return;
    const byKey = new Map(places(model).map(p => [p.key, p]));
    for (const key of Object.keys(model.symbols)) {
      const p = byKey.get(key);
      if (!p || !p.obj[p.field])
        delete model.symbols[key];
    }
    if (!Object.keys(model.symbols).length)
      delete model.symbols;
  }
  // Support s of a node removed: the symbols of the supports after it move down by one place.
  function dropSupport(model, id, s) {
    if (!model.symbols)
      return;
    const prefix = id + '.supports[';
    model.symbols = Object.fromEntries(Object.entries(model.symbols).flatMap(([key, text]) => {
      if (!key.startsWith(prefix))
        return [[key, text]];
      const at = parseInt(key.slice(prefix.length), 10);
      return at === s ? [] : [[at > s ? prefix + (at - 1) + key.slice(key.indexOf(']')) : key, text]];
    }));
  }
  function clear(model, key) {
    if (model.symbols && Object.hasOwn(model.symbols, key)) {
      delete model.symbols[key];
      if (!Object.keys(model.symbols).length)
        delete model.symbols;
    }
  }

  // Polynomials in the compliances: Map from the exponents, joined by commas, to the coefficient.
  function algebra(count) {
    const zeroKey = Array(count).fill(0).join(',');
    const constant = c => c ? new Map([[zeroKey, c]]) : new Map();
    const variable = (i, c) => {
      const e = Array(count).fill(0);
      e[i] = 1;
      return new Map([[e.join(','), c]]);
    };
    const add = (a, b) => {
      const out = new Map(a);
      for (const [k, v] of b)
        out.set(k, (out.get(k) || 0) + v);
      return out;
    };
    const scale = (a, s) => new Map([...a].map(([k, v]) => [k, v * s]));
    const mul = (a, b) => {
      const out = new Map();
      for (const [ka, va] of a)
        for (const [kb, vb] of b) {
          const ea = ka.split(',').map(Number), eb = kb.split(',').map(Number);
          const k = ea.map((x, i) => x + eb[i]).join(',');
          out.set(k, (out.get(k) || 0) + va * vb);
        }
      return out;
    };
    const size = a => Math.max(0, ...[...a.values()].map(Math.abs));
    const clean = (a, reference = size(a)) =>
        new Map([...a].filter(([, v]) => Math.abs(v) > 1e-11 * Math.max(reference, 1e-300)));
    const evaluate = (a, x) => [...a].reduce((s, [k, v]) => s + v * k.split(',').reduce((p, e, i) => p * x[i] ** Number(e), 1), 0);
    function det(A) {
      const n = A.length;
      if (!n)
        return constant(1);
      if (n === 1)
        return A[0][0];
      let out = new Map();
      for (let j = 0; j < n; j++) {
        if (!A[0][j].size)
          continue;
        const minor = A.slice(1).map(row => row.filter((_, c) => c !== j));
        out = add(out, scale(mul(A[0][j], det(minor)), j % 2 ? -1 : 1));
      }
      return out;
    }
    return {zeroKey, constant, variable, add, scale, mul, clean, size, evaluate, det};
  }

  function fail(message) {
    const error = new Error(message);
    error.template = message;
    error.args = [];
    throw error;
  }

  // Symbolic results of a normalized model. r is the numeric solution of the same model.
  function analyze(model, r = M.solve(model)) {
    Numbers.learn(model);
    const symbols = model.symbols || {}, values = model.values || {};
    const all = places(model), byKey = new Map(all.map(p => [p.key, p]));
    // Compliance variables, one per stiffness symbol.
    const vars = [], index = new Map(), stiff = new Map();
    for (const [key, text] of Object.entries(symbols)) {
      const p = byKey.get(key), t = parseTerm(text);
      if (!p || !t || p.role !== 'stiff')
        continue;
      if (!index.has(t.name)) {
        index.set(t.name, vars.length);
        vars.push({name: t.name, unit: p.unit});
      }
      stiff.set(key, t);
    }
    const P = algebra(vars.length);
    const compliance = (key, numeric) => {
      const t = stiff.get(key);
      if (t)
        return P.variable(index.get(t.name), 1 / t.coef);
      return numeric ? P.constant(1 / numeric) : null;
    };
    // Load groups: one per symbol and unit, and one, F, for the numeric loads.
    const groups = new Map();
    all.forEach((p, at) => {
      if (p.role !== 'load')
        return;
      const t = symbols[p.key] !== undefined ? parseTerm(symbols[p.key]) : null, value = p.obj[p.field];
      let name, unit, coef;
      if (t && t.name !== 'F')
        [name, unit, coef] = [t.name, p.unit, t.coef];
      else if (t)
        [name, unit, coef] = ['F', U.F, t.coef];
      else if (value)
        [name, unit, coef] = ['F', U.F, value];
      else
        return;
      const key = name + '|' + unit.join();
      if (!groups.has(key))
        groups.set(key, {name, unit, items: []});
      groups.get(key).items.push({at, coef});
    });
    const blank = JSON.parse(JSON.stringify(model));
    delete blank.displacements;
    places(blank).forEach(p => {
      if (p.role === 'load' && p.obj[p.field])
        p.obj[p.field] = 0;
    });
    const ids = list => list.map(d => d.id).join();
    const list = [...groups.values()].map(g => {
      const m = JSON.parse(JSON.stringify(blank)), slots = places(m);
      for (const {at, coef} of g.items)
        slots[at].obj[slots[at].field] = coef;
      m.release = r.release || '';
      let solved;
      try {
        solved = M.solve(m);
      } catch (error) {
        if (/autoequilibrati/.test(error.message))
          fail('Sul corpo libero ogni simbolo di carico deve essere autoequilibrato per il calcolo simbolico.');
        throw error;
      }
      if (ids(solved.descriptors) !== ids(r.descriptors) || solved.free.join() !== r.free.join())
        fail('Il calcolo simbolico non riconosce la stessa struttura rilasciata.');
      return {...g, r: solved};
    });
    // Virtual work of two states: bending, axial, springs of members and supports.
    function bilinear(u, v, where = j => j) {
      let out = new Map();
      r.elements.forEach((e, k) => {
        const a = u.fields[k], b = v.fields[k];
        out = P.add(out, P.constant(M.integral(a.M, b.M, e.L) / e.ei));
        if (model.axial)
          out = P.add(out, P.scale(compliance(memberKey(e.a, e.b, 'ea'), e.ea), M.integral(a.N, b.N, e.L)));
        for (const [end, field] of [['mi', 'springI'], ['mj', 'springJ']]) {
          const c = compliance(memberKey(e.a, e.b, field), e[field]);
          if (c)
            out = P.add(out, P.scale(c, u.end[k][end] * v.end[k][end]));
        }
      });
      r.descriptors.forEach((d, j) => {
        if (d.kind !== 'r' || d.artificial)
          return;
        const c = compliance(supportKey(d.node, d.s, M.springKeys[d.d]), d.stiffness);
        if (c)
          out = P.add(out, P.scale(c, u.vector[where(j)] * v.vector[j]));
      });
      return out;
    }
    // Work of a state on the imposed strains and settlements of one load group.
    function imposed(u, g, where = j => j) {
      let s = 0;
      g.r.elements.forEach((e, k) => {
        s += M.integral(u.fields[k].N, [e.eps], e.L) + M.integral(u.fields[k].M, [e.kappa], e.L);
      });
      g.r.descriptors.forEach((d, j) => {
        if (d.kind === 'r' && !d.artificial && d.moved)
          s -= u.vector[where(j)] * d.moved;
      });
      return s;
    }
    const n = r.free.length, services = r.service;
    const F = services.map(u => services.map(v => bilinear(u, v)));
    const den = P.clean(P.det(F));
    if (n && !den.size)
      fail('Compatibilità singolare. Attiva la deformabilità assiale e verifica le rigidezze.');
    const numerators = list.map(g => {
      const delta = services.map(u => P.add(bilinear(u, g.r.primary), P.constant(imposed(u, g))));
      return services.map((_, i) => P.det(F.map((row, a) => row.map((entry, b) => b === i ? P.scale(delta[a], -1) : entry))));
    });
    const cvalues = vars.map(v => 1 / valueOf(values, v.name));
    function build(terms, unit) {
      // Round-off of the solves, far below the largest coefficient of any term, is dropped.
      const reference = Math.max(...terms.map(t => P.size(t.num)), 1e-300);
      const out = {unit, den, terms: terms.map(t => ({group: t.group, num: P.clean(t.num, reference)}))};
      const d = P.evaluate(den, cvalues);
      out.value = out.terms.reduce((s, t) => s + valueOf(values, t.group.name) * P.evaluate(t.num, cvalues) / d, 0);
      out.text = format(out, vars, P);
      return out;
    }
    // A result that is linear in the state: value(state) for the primary state of each group and for the services.
    function linear(value, unit) {
      return build(list.map((g, gi) => {
        let num = P.scale(den, value(g.r.primary));
        services.forEach((s, i) => {
          num = P.add(num, P.scale(numerators[gi][i], value(s)));
        });
        return {group: g, num};
      }), unit);
    }
    const unitOf = d => units[d.unit] || U.F;
    const unknowns = r.free.map((j, i) => ({symbol: n > 1 ? 'X' + (i + 1) : 'X', id: r.descriptors[j].id, label: r.descriptors[j].label,
                                            ...linear(s => s.vector[j], unitOf(r.descriptors[j]))}));
    const reactions = r.descriptors.flatMap((d, j) => d.kind !== 'r' || d.artificial ? [] :
        [{id: d.id, label: d.label, node: d.node, ...linear(s => s.vector[j], unitOf(d))}]);
    const members = r.elements.map((e, k) => {
      const flip = model.members[k] && model.members[k].fiberSide === 'left' ? -1 : 1;
      const at = (part, x) => linear(s => (part === 'M' ? flip : 1) * M.evaluate(s.fields[k][part], x), part === 'M' ? U.Fb : U.F);
      const ends = part => ({[e.a]: at(part, 0), [e.b]: at(part, e.L)});
      return {name: e.a + e.b, a: e.a, b: e.b, N: ends('N'), T: ends('T'), M: ends('M')};
    });
    // Displacement by virtual work: the unit state u of the released structure works on the final state.
    function displacement(request) {
      const d = M.displacement(model, request, r), u = d.virtual.primary;
      const position = new Map(d.virtual.descriptors.map((x, j) => [x.id, j]));
      const where = j => position.get(r.descriptors[j].id);
      const unit = d.kind === 'translation' ? U.move : U.turn;
      return {name: request.name, kind: d.kind, ...build(list.map((g, gi) => {
        let num = P.mul(P.add(bilinear(u, g.r.primary, where), P.constant(imposed(u, g, where))), den);
        services.forEach((s, i) => {
          num = P.add(num, P.mul(bilinear(u, s, where), numerators[gi][i]));
        });
        return {group: g, num};
      }), unit)};
    }
    const displacements = (model.displacements || []).map(request => {
      try {
        return displacement(request);
      } catch (error) {
        return {name: request.name, error: error.message};
      }
    });
    return {
      variables: vars.map(v => ({name: v.name, compliance: render(1, compliancePowers(vars, vars.map(x => x === v ? 1 : 0)))})),
      loads: list.map(g => g.name), unknowns, reactions, members, displacements, displacement
    };
  }

  // ---- Text of the results ----
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = p => p === 1 ? '' : String(p).split('').map(ch => ch === '-' ? '⁻' : SUP[Number(ch)]).join('');
  const degree = key => key.split(',').reduce((s, e) => s + Number(e), 0);
  // Powers of F, b, EJ and of the stiffness symbols of one monomial of compliances.
  function compliancePowers(vars, exps) {
    const powers = new Map([['F', 0], ['b', 0], ['EJ', 0]]);
    vars.forEach((v, i) => {
      if (!exps[i])
        return;
      powers.set('F', powers.get('F') + exps[i] * v.unit[0]);
      powers.set('b', powers.get('b') + exps[i] * v.unit[1]);
      powers.set('EJ', powers.get('EJ') + exps[i] * v.unit[2]);
      powers.set(v.name, (powers.get(v.name) || 0) - exps[i]);
    });
    return powers;
  }
  // Coefficient split as on paper: numerator and denominator, or a whole term in parentheses.
  function coefficient(c) {
    const s = Numbers.fraction(Math.abs(c));
    let m = s.match(/^(\d+)(?:\/(\d+))?$/);
    if (m)
      return {top: m[1] === '1' ? '' : m[1], bottom: m[2] || ''};
    m = s.match(/^(\d*)√(\d+)(?:\/(\d+))?$/);
    if (m)
      return {top: (m[1] || '') + '√' + m[2], bottom: m[3] || '', spaced: true};
    return {top: '(' + s + ')', bottom: '', spaced: true};
  }
  // One monomial: |c| times the powers, as 13/16 Fb, qb⁴/(3EJ), √2 qb³/(2K). The sign is left out.
  function render(c, powers, first = []) {
    const {top, bottom, spaced} = coefficient(c);
    const order = [...first, 'F', 'b', 'EJ', ...[...powers.keys()].filter(k => !['F', 'b', 'EJ', ...first].includes(k))];
    const up = [], down = [];
    for (const name of order) {
      const p = powers.get(name) || 0;
      if (p > 0)
        up.push(name + sup(p));
      else if (p < 0)
        down.push(name + sup(-p));
    }
    const letters = up.join(''), head = top + (spaced && letters ? ' ' : '') + letters;
    if (!down.length)
      return bottom ? (top || '1') + '/' + bottom + (letters ? ' ' + letters : '') : head || '1';
    const under = [bottom, ...down].filter(Boolean);
    return (head || '1') + '/' + (under.length > 1 ? '(' + under.join('') + ')' : under[0]);
  }
  // A polynomial of compliances, multiplied by the powers of one load symbol and of the result unit.
  function series(poly, vars, base, first) {
    const items = [...poly].filter(([, v]) => v).sort((a, b) => degree(a[0]) - degree(b[0]));
    if (!items.length)
      return '0';
    return items.map(([key, v], i) => {
      const powers = compliancePowers(vars, key.split(',').map(Number));
      for (const [name, p] of base)
        powers.set(name, (powers.get(name) || 0) + p);
      return (v < 0 ? (i ? ' − ' : '−') : (i ? ' + ' : '')) + render(v, powers, first);
    }).join('');
  }
  // Integer coefficients with no common factor when they are rational, otherwise a constant term of 1.
  function tidy(num, den) {
    const sorted = [...den].sort((a, b) => degree(a[0]) - degree(b[0]));
    const fractions = sorted.map(([, v]) => Numbers.fraction(v).match(/^(-?\d+)(?:\/(\d+))?$/));
    let s;
    if (fractions.every(Boolean)) {
      const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
      const lcm = fractions.reduce((l, m) => {
        const q = Number(m[2] || 1);
        return l * q / gcd(l, q);
      }, 1);
      const g = fractions.reduce((acc, m) => gcd(acc, Math.round(Math.abs(Number(m[1])) * lcm / Number(m[2] || 1))), 0) || 1;
      s = lcm / g;
    } else
      s = 1 / Math.abs(sorted[0][1]);
    if (sorted[0][1] * s < 0)
      s = -s;
    const scale = a => new Map([...a].map(([k, v]) => [k, v * s]));
    return [scale(num), scale(den)];
  }
  function format(expression, vars, P) {
    const {den, terms, unit} = expression;
    const parts = [];
    for (const {group, num} of terms) {
      if (!num.size)
        continue;
      // Powers of the symbol and of F, b, EJ that turn the unit of the load into the unit of the result.
      const base = new Map([['F', unit[0] - group.unit[0]], ['b', unit[1] - group.unit[1]], ['EJ', unit[2] - group.unit[2]]]);
      const first = group.name === 'F' ? [] : [group.name];
      if (group.name === 'F')
        base.set('F', unit[0]);
      else
        base.set(group.name, 1);
      // A denominator that cancels: a constant, or the numerator proportional to it.
      let ratio = null;
      const dkeys = [...den.keys()];
      if (dkeys.length === 1 && dkeys[0] === P.zeroKey)
        ratio = P.scale(num, 1 / den.get(P.zeroKey));
      else {
        const [key] = dkeys.sort((a, b) => Math.abs(den.get(b)) - Math.abs(den.get(a)));
        const lambda = (num.get(key) || 0) / den.get(key);
        const rest = P.clean(P.add(num, P.scale(den, -lambda)), P.size(num) || 1);
        if (!rest.size && lambda)
          ratio = P.constant(lambda);
      }
      if (ratio) {
        parts.push(series(P.clean(ratio), vars, base, first));
        continue;
      }
      const [top, bottom] = tidy(num, den);
      const negative = [...top.values()].every(v => v < 0), plus = negative ? P.scale(top, -1) : top;
      const lower = series(bottom, vars, new Map(), []);
      // One term above the line joins the symbol: (3θEJ/(2b))/(11 + 12EJ/(bK)); more terms stay apart.
      parts.push((negative ? '−' : '') + (top.size === 1 ? '(' + series(plus, vars, base, first) + ')' :
          render(1, base, first) + ' · (' + series(plus, vars, new Map(), []) + ')') + '/(' + lower + ')');
    }
    if (!parts.length)
      return '0';
    return parts.map((p, i) => i === 0 ? p : p.startsWith('−') ? ' − ' + p.slice(1) : ' + ' + p).join('');
  }

  return {parseTerm, extract, refresh, names, assign, clear, prune, dropSupport, analyze, places, symbolFields,
          keys: {node: nodeKey, support: supportKey, member: memberKey}};
})();
if (typeof module !== 'undefined')
  module.exports = Symbolic;
