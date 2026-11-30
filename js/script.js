const IDX = 'ficha-dnd-idx', ATUAL = 'ficha-dnd-atual';
let fichas = [], atual = null;
try {
    fichas = JSON.parse(localStorage.getItem(IDX)) || [];
    const leg = localStorage.getItem('ficha-dnd-v1');
    if (!fichas.length && leg) {
        fichas = ['c0'];
        localStorage.setItem('ficha-dnd-c0', leg);
        localStorage.setItem(IDX, JSON.stringify(fichas));
    }
    atual = localStorage.getItem(ATUAL);
}
catch (e) { }
if (!fichas.includes(atual))
    atual = null;
const CHAVE = 'ficha-dnd-' + atual;
let f = { nv: 1, FOR: 10, INT: 10, SAB: 10, CAR: 10, AGI: 10, CON: 10, pericias: {} };
try {
    Object.assign(f, JSON.parse(localStorage.getItem(CHAVE)) || {});
}
catch (e) { }
const $ = id => document.getElementById(id);
const salvar = () => { if (!atual)
    return; try {
    localStorage.setItem(CHAVE, JSON.stringify(f));
}
catch (e) { } };
const mod = v => Math.floor((v - 10) / 2);
const bonusProf = n => 2 + Math.floor((n - 1) / 4);
const sinal = n => n > 0 ? '+' + n : String(n);
function calcular() {
    const p = bonusProf(f.nv || 1);
    for (const k of ['FOR', 'INT', 'SAB', 'CAR', 'AGI', 'CON'])
        $('m' + k).textContent = sinal(mod(f[k] ?? 10));
    const agi = mod(f.AGI ?? 10);
    $('prof').textContent = '+' + p;
    $('ini').textContent = sinal(agi);
    if (document.activeElement !== $('ac'))
        $('ac').value = f.ac ?? 10 + agi;
    document.querySelectorAll('.sk').forEach(el => {
        const on = !!f.pericias[el.dataset.n];
        if (el.tagName === 'BUTTON')
            el.setAttribute('aria-pressed', on);
        el.querySelector('b').textContent = sinal(mod(f[el.dataset.a] ?? 10) + (on ? p : 0));
    });
}
document.querySelectorAll('input[data-k]').forEach(el => {
    const k = el.dataset.k, num = el.dataset.min !== undefined;
    el.value = f[k] ?? '';
    el.addEventListener('input', () => {
        if (num) {
            el.value = el.value.replace(/\D/g, '').slice(0, 3);
            if (el.value !== '') {
                const n = +el.value;
                if (n >= +el.dataset.min)
                    f[k] = Math.min(n, +el.dataset.max);
            }
            else if (k === 'pv' || k === 'pvtemp')
                delete f[k];
        }
        else
            f[k] = el.value;
        calcular();
        salvar();
    });
    if (num)
        el.addEventListener('change', () => { el.value = f[k] ?? ''; });
    if (num)
        el.addEventListener('focus', () => el.select());
});
// AC: calculada (10 + mod. de AGI); um valor digitado substitui, apagar volta ao automático
$('ac').addEventListener('input', e => { const v = e.target.value.replace(/\D/g, '').slice(0, 2); e.target.value = v; if (v)
    f.ac = +v;
else
    delete f.ac; salvar(); });
$('ac').addEventListener('focus', e => e.target.select());
$('ac').addEventListener('blur', calcular);
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT')
    e.target.blur(); });
document.querySelectorAll('button.sk').forEach(el => el.addEventListener('click', () => { f.pericias[el.dataset.n] = !f.pericias[el.dataset.n]; calcular(); salvar(); }));
const painel = $('painel');
document.querySelectorAll('[data-info]').forEach(b => b.addEventListener('click',
    () => { $('titulo').textContent = b.dataset.info; const dv = b.dataset.info.startsWith('Dado de vida'); $('tabelaDV').hidden = $('textoDV').hidden = !dv; painel.classList.add('dv'); const tipo = { 'Raça': 'raca',
    'Talento': 'talento',
    'Antecedente': 'antecedente',
    'Informações de Classe': 'classe',
    'Classe': 'classe' }[b.dataset.info]; $('info').hidden = !tipo; if (tipo)
    verInfo(tipo); painel.showModal(); painel.scrollTop = 0; }));
const fecharFora = d => d.addEventListener('click', e => { if (e.target !== d)
    return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    d.close(); });
fecharFora(painel);
fecharFora($('rolador'));
