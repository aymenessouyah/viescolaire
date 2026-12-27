const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function loadData(file) {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  return sandbox.STI_DATA;
}

const fiches = loadData('data/fiches.js').fiches4SI2;
const plan = loadData('data/repartition4SI2.js').repartition4SI2;

test('les fiches 23 à 28 ont le domaine JavaScript et trois objectifs cohérents', () => {
  const dates = ['2027-01-04', '2027-01-08', '2027-01-11', '2027-01-15', '2027-01-18', '2027-01-22'];
  for (let n = 23; n <= 28; n++) {
    const f = fiches[n];
    const p = plan.find(s => s.num === n);
    assert.ok(f && p, `séance ${n} présente dans les deux fichiers`);
    assert.equal(f.date, dates[n - 23]);
    assert.equal(f.tri, 2);
    assert.equal(f.domaines, 'JavaScript');
    assert.equal(p.d, `JavaScript — ${f.pages}`);
    assert.equal(p.t, f.titre);
    assert.equal(f.objectifs.length, 3);
    assert.equal(f.axes.length, 3);
    assert.equal(f.objectifs_cours.length, 3);
    assert.deepEqual(f.axes, f.objectifs.map(o => o.titre));
    assert.equal(f.contenuRevision, 1);
    const contenu = JSON.stringify(f);
    for (const ancien of ['SQL / BD', 'Bac théorique', 'Contraintes de domaine', 'Représentation graphique', 'COUNT, SUM', 'XAMPP', 'phpMyAdmin']) {
      assert.ok(!contenu.includes(ancien), `séance ${n} : résidu « ${ancien} »`);
    }
  }
});

test('la répartition ne conserve pas d’ancien résumé SQL dans les séances corrigées', () => {
  for (let n = 23; n <= 28; n++) {
    const p = plan.find(s => s.num === n);
    assert.ok(p.t.startsWith('JavaScript'));
    assert.ok(!/SQL|BD|Contraintes de domaine|Représentation graphique/.test(p.det), `résumé ${n}`);
  }
});

test('les séances des 23, 27 et 30 novembre 2026 sont marquées PHP', () => {
  const attendues = [
    [18, '2026-11-23'],
    [19, '2026-11-27'],
    [20, '2026-11-30']
  ];
  for (const [n, date] of attendues) {
    const f = fiches[n];
    const p = plan.find(s => s.num === n);
    assert.equal(f.date, date);
    assert.equal(f.domaines, 'PHP');
    assert.equal(p.iso, date);
    assert.equal(p.d, 'PHP');
  }
});

function node() {
  return {
    innerHTML: '', textContent: '', value: '', hidden: false, dataset: {}, style: {},
    classList: { add() {}, remove() {}, toggle() { return false; }, contains() { return false; } },
    appendChild() {}, insertAdjacentHTML() {}, setAttribute() {}, getAttribute() { return ''; },
    addEventListener() {}, removeEventListener() {}, querySelector() { return null; },
    querySelectorAll() { return []; }, focus() {}, isConnected: true
  };
}

function bootWithLocalEdit() {
  const els = {};
  const document = {
    readyState: 'complete', hidden: false,
    getElementById: id => els[id] || (els[id] = node()),
    querySelector: () => null, querySelectorAll: () => [],
    createElement: () => node(), addEventListener() {},
    body: { style: {}, appendChild() {}, insertAdjacentHTML() {} },
    head: { appendChild() {} }
  };
  const customTitle = 'JavaScript — mon titre personnalisé';
  const edits = {
    '4SI2|23': {
      titre: customTitle,
      objectifs: [{ titre: 'Ancien objectif SQL', items: ['Ancien contenu'] }],
      prerequis: ['Ancien prérequis'],
      criteres: ['Ancien critère'],
      etapes: [],
      methode: 'Ancienne méthode',
      maison: 'Ancien travail',
      version: 1
    }
  };
  const localStorage = {
    data: { sti_fiches_edits_v1: JSON.stringify(edits) },
    getItem(k) { return Object.prototype.hasOwnProperty.call(this.data, k) ? this.data[k] : null; },
    setItem(k, v) { this.data[k] = String(v); }
  };
  const root = {
    STI_DATA: { fiches4SI2: fiches, fiches3SI1: {} },
    SESSIONS: { '3SI1': [], '4SI2': [] },
    store: { seances: {} }, localStorage, document,
    save() {}, toast() {}, addEventListener() {}
  };
  root.window = root;
  const sandbox = {
    window: root, document, localStorage, Date, Promise, console, setTimeout, clearTimeout,
    requestAnimationFrame: fn => fn(), fetch: () => Promise.reject(new Error('hors ligne')),
    MutationObserver: function () { this.observe = () => {}; }
  };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync('assets/fiches.js', 'utf8'), sandbox, { filename: 'assets/fiches.js' });
  return { root, sandbox, customTitle };
}

test('une ancienne fiche locale est actualisée sans effacer son titre personnalisé', () => {
  const { root, sandbox, customTitle } = bootWithLocalEdit();
  const texte = vm.runInContext('window.STI_FICHES.prepText(23)', sandbox);
  assert.ok(texte.includes(customTitle));
  assert.match(texte, /Notions de base et types/);
  assert.match(texte, /Entrées et sorties/);
  assert.doesNotMatch(texte, /Ancien objectif SQL/);
  assert.equal(root.STI_FICHES.edits()['4SI2|23'].contenuRevision, 1);
  assert.equal(root.STI_FICHES.edits()['4SI2|23'].domaines, 'JavaScript');
});
