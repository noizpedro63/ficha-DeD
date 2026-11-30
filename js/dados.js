// Rolador de dados — trecho separado do script original, sem alterar sua lógica.
let rolagem = null;
const opcao = nome => document.querySelector(`input[name="${nome}"]:checked`).value;
function somar() {
    if (!rolagem) {
        $('total').textContent = '–';
        $('conta').textContent = 'Toque em um dado para rolar';
        return;
    }
    const atr = opcao('atr'), p = opcao('usaProf') === 'sim' ? bonusProf(f.nv || 1) : 0, m = atr ? mod(f[atr] ?? 10) : 0;
    const soma = rolagem.valores.reduce((a, b) => a + b, 0), n = rolagem.valores.length;
    const partes = [`${n > 1 ? n : ''}d${rolagem.lados}: ${rolagem.valores.join(' + ')}`];
    if (atr)
        partes.push(`${atr} ${sinal(m)}`);
    if (p)
        partes.push(`Proficiência +${p}`);
    $('total').textContent = soma + m + p;
    $('conta').textContent = partes.join('  |  ');
}
function sortear(lados) { const a = new Uint32Array(1), lim = Math.floor(4294967296 / lados) * lados; do
    crypto.getRandomValues(a);
while (a[0] >= lim); return a[0] % lados + 1; }
let qtd = 1;
const QMAX = 20;
function rolar(lados) {
    rolagem = { lados, valores: Array.from({ length: qtd }, () => sortear(lados)) };
    document.querySelectorAll('[data-dado]').forEach(o => o.setAttribute('aria-pressed', +o.dataset.dado === lados));
    somar();
}
function mudarQtd(n) {
    qtd = Math.min(QMAX, Math.max(1, n));
    $('qtd').textContent = qtd;
    $('qMenos').disabled = qtd <= 1;
    $('qMais').disabled = qtd >= QMAX;
    if (rolagem)
        rolar(rolagem.lados);
}
$('qMenos').onclick = () => mudarQtd(qtd - 1);
$('qMais').onclick = () => mudarQtd(qtd + 1);
document.querySelectorAll('[data-dado]').forEach(b => b.addEventListener('click', () => rolar(+b.dataset.dado)));
document.querySelectorAll('#rolador input').forEach(i => i.addEventListener('change', somar));
$('tDados').onclick = () => { somar(); $('rolador').showModal(); };
