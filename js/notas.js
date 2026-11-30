// ---------- imagens e armazenamento ----------
if (!f.midias || typeof f.midias !== 'object')
    f.midias = {};
let tAviso;
function aviso(t) { const a = $('oAviso'); a.textContent = t; a.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => a.hidden = true, 3500); }
function gravarNotas() { if (!atual)
    return true; try {
    localStorage.setItem(CHAVE, JSON.stringify(f));
    return true;
}
catch (e) {
    aviso('Sem espaço para salvar neste navegador. Apague imagens ou notas que não usa.');
    return false;
} }
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const urlImg = id => Object.prototype.hasOwnProperty.call(f.midias, id) && /^data:image\//.test(f.midias[id]) ? f.midias[id] : '';
const semImg = '<span class="sem-img">Imagem não disponível</span>';
async function lerImagem(arq) {
    const img = await abrirFoto(arq), s = Math.min(1, 1000 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.width * s));
    c.height = Math.max(1, Math.round(img.height * s));
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0, c.width, c.height);
    let d = c.toDataURL('image/webp', .8);
    if (!d.startsWith('data:image/webp')) {
        x.globalCompositeOperation = 'destination-over';
        x.fillStyle = '#fff';
        x.fillRect(0, 0, c.width, c.height);
        d = c.toDataURL('image/jpeg', .8);
    }
    return { d, w: c.width, h: c.height };
}
async function guardarImagens(arqs) {
    const r = [];
    for (const a of arqs) {
        if (a.type && !a.type.startsWith('image/') && a.type !== 'application/octet-stream')
            continue;
        try {
            const m = await lerImagem(a), id = novoId();
            f.midias[id] = m.d;
            if (!gravarNotas()) {
                delete f.midias[id];
                break;
            }
            r.push({ id, w: m.w, h: m.h, nome: a.name.replace(/\.\w+$/, '') });
        }
        catch (e) {
            aviso(erroFoto(a));
        }
    }
    return r;
}
// ---------- markdown ----------
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function emLinha(txt) {
    const guarda = [], g = h => `\u0000${guarda.push(h) - 1}\u0000`;
    const figura = (src, alt, larg) => `<img src="${esc(src)}" alt="${esc(alt || 'Imagem')}"${larg ? ` style="width:${+larg}px"` : ''}>`;
    let s = txt.replace(/\u0000/g, '')
        .replace(/`([^`]+)`/g, (_, c) => g(`<code>${esc(c)}</code>`))
        .replace(/!\[\[img:(\w+)(?:\|(\d{1,4}))?\]\]/g, (_, id, l) => g(urlImg(id) ? figura(urlImg(id), '', l) : semImg))
        .replace(/!\[([^\]]*)\]\(((?:https?:\/\/|data:image\/)[^\s)]+)\)/g, (_, a, u) => g(figura(u, a)))
        .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, n, a) => g(`<a data-nota="${esc(n.trim())}" tabindex="0">${esc(a || n)}</a>`))
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, t, u) => g(`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`));
    s = esc(s)
        .replace(/\*\*\*(?=\S)(.*?\S)\*\*\*/g, '<strong><em>$1</em></strong>')
        .replace(/\*\*(?=\S)(.*?\S)\*\*/g, '<strong>$1</strong>')
        .replace(/(^|[^\p{L}\p{N}_])__(?=\S)(.*?\S)__(?![\p{L}\p{N}_])/gu, '$1<strong>$2</strong>')
        .replace(/\*(?=[^\s*])(.*?[^\s*])\*/g, '<em>$1</em>')
        .replace(/(^|[^\p{L}\p{N}_])_(?=\S)(.*?\S)_(?![\p{L}\p{N}_])/gu, '$1<em>$2</em>')
        .replace(/~~(?=\S)(.*?\S)~~/g, '<del>$1</del>')
        .replace(/==(?=\S)(.*?\S)==/g, '<mark>$1</mark>')
        .replace(/(^|\s)#((?=[\p{N}_\/-]*\p{L})[\p{L}\p{N}_\/-]+)/gu, '$1<span class="tag">#$2</span>');
    const volta = t => t.replace(/\u0000(\d+)\u0000/g, (_, i) => volta(guarda[i]));
    return volta(s);
}
function markdown(texto) {
    const L = texto.split('\n'), h = [];
    const celulas = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    for (let i = 0; i < L.length; i++) {
        const l = L[i];
        let m;
        if (/^\s*```/.test(l)) {
            const c = [];
            while (++i < L.length && !/^\s*```/.test(L[i]))
                c.push(L[i]);
            h.push(`<pre><code>${esc(c.join('\n'))}</code></pre>`);
            continue;
        }
        if (m = l.match(/^(#{1,6})\s+(.*)/)) {
            h.push(`<h${m[1].length}>${emLinha(m[2])}</h${m[1].length}>`);
            continue;
        }
        if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) {
            h.push('<hr>');
            continue;
        }
        if (/^>/.test(l)) {
            const q = [];
            while (i < L.length && /^>/.test(L[i]))
                q.push(L[i++].replace(/^>\s?/, ''));
            i--;
            const c = q[0].match(/^\[!(\w+)\][+-]?\s*(.*)/);
            if (c)
                h.push(`<div class="callout"><strong>${emLinha(c[2] || c[1][0].toUpperCase() + c[1].slice(1))}</strong>${q.slice(1).map(emLinha).join('<br>')}</div>`);
            else
                h.push(`<blockquote>${q.map(emLinha).join('<br>')}</blockquote>`);
            continue;
        }
        if (l.includes('|') && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(L[i + 1] || '') && (L[i + 1] || '').includes('|')) {
            let t = `<div class="o-tabela"><table><tr>${celulas(l).map(c => `<th>${emLinha(c)}</th>`).join('')}</tr>`;
            i += 2;
            while (i < L.length && L[i].includes('|'))
                t += `<tr>${celulas(L[i++]).map(c => `<td>${emLinha(c)}</td>`).join('')}</tr>`;
            i--;
            h.push(t + '</table></div>');
            continue;
        }
        if (m = l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)/)) {
            const rec = `style="margin-left:${Math.min(m[1].replace(/\t/g, '    ').length, 16) * 9}px"`;
            const t = m[3].match(/^\[( |x|X)\](?:\s+(.*))?$/);
            if (t) {
                const ok = t[1] !== ' ';
                h.push(`<div class="item${ok ? ' feito' : ''}" ${rec}><input type="checkbox" data-linha="${i}" aria-label="Tarefa" ${ok ? 'checked' : ''}><span>${emLinha(t[2] || '')}</span></div>`);
            }
            else
                h.push(`<div class="item" ${rec}><i>${/\d/.test(m[2]) ? m[2] : '•'}</i><span>${emLinha(m[3])}</span></div>`);
            continue;
        }
        h.push(`<p>${emLinha(l)}</p>`);
    }
    return h.join('');
}
// ---------- notas ----------
if (!Array.isArray(f.notas) || !f.notas.length) {
    f.notas = [{ id: 1, titulo: 'Exemplo', texto: '# Diário da campanha\nUse **negrito**, *itálico*, ~~riscado~~ e ==destaque==. #sessão\n\n## Missões\n- [ ] Falar com o taverneiro\n- [x] Chegar à vila\n\n> [!note] Pista\n> Ligue notas assim: [[NPCs]]' }];
    f.notaAtual = 1;
}
const nota = () => f.notas.find(n => n.id === f.notaAtual) || f.notas[0];
const ehQuadro = n => !!n.quadro;
const proxId = () => Math.max(0, ...f.notas.map(n => n.id)) + 1;
let editando = false;
const ICONE = { ler: '<svg viewBox="0 0 24 24"><path d="M3 5h6a3 3 0 013 3v12a2 2 0 00-2-2H3zM21 5h-6a3 3 0 00-3 3v12a2 2 0 012-2h7z"/></svg>', editar: '<svg viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/></svg>' };
function mostrar() {
    const n = nota(), q = ehQuadro(n);
    f.notaAtual = n.id;
    $('oTitulo').value = n.titulo;
    $('obs').classList.toggle('quadro', q);
    $('oEditor').hidden = q || !editando;
    $('oLeitura').hidden = q || editando;
    $('oBarra').hidden = q || !editando;
    $('oQuadro').hidden = !q;
    $('qBarra').hidden = !q;
    $('oModo').hidden = q;
    $('qFolha').hidden = true;
    if (q) {
        $('oEditor').value = '';
        abrirQuadro();
        return;
    }
    $('qSel').hidden = true;
    $('oEditor').value = n.texto;
    if (!editando)
        $('oLeitura').innerHTML = n.texto ? markdown(n.texto) : '<p style="color:#999">Nota vazia. Toque para escrever.</p>';
    $('oModo').innerHTML = editando ? ICONE.ler : ICONE.editar;
    $('oModo').setAttribute('aria-label', editando ? 'Ver formatado' : 'Editar');
    $('oModo').dataset.dica = editando ? 'Mostra a nota formatada, com imagens, tabelas e links.' : 'Volta a escrever na nota e mostra os comandos de formatação.';
    conta();
    historico();
}
function conta() {
    const n = nota();
    if (ehQuadro(n)) {
        const c = n.quadro.nos.length, l = n.quadro.lig.length;
        $('oConta').textContent = c + (c === 1 ? ' cartão' : ' cartões') + ' · ' + l + (l === 1 ? ' linha' : ' linhas') + ' · ' + Math.round(vista().z * 100) + '%';
        return;
    }
    const t = n.texto || '', p = t.trim() ? t.trim().split(/\s+/).length : 0;
    $('oConta').textContent = p + (p === 1 ? ' palavra' : ' palavras') + ' · ' + t.length + ' caracteres';
}
const textoDe = n => ehQuadro(n) ? n.quadro.nos.map(x => x.texto || '').join('\n') : n.texto;
function achouNota(n) { const q = $('oBusca').value.trim().toLowerCase(); return !q || (n.titulo + '\n' + textoDe(n)).toLowerCase().includes(q); }
function lista() {
    $('oLista').replaceChildren(...f.notas.filter(achouNota).sort((a,
        b) => !!b.fixa - !!a.fixa).map(n => { const b = document.createElement('button'); b.textContent = (n.fixa ? '★ ' : '') + (ehQuadro(n) ? '▦ ' : '') + (n.titulo || 'Sem título'); b.setAttribute('aria-current',
        n.id === f.notaAtual); b.onclick = () => abrirNota(n.id); return b; }));
    $('oFix').textContent = nota().fixa ? 'Desafixar' : 'Fixar no topo';
}
let confirmar = false;
function menu(aberto) { $('oLado').hidden = !aberto; $('oMenu').setAttribute('aria-expanded', aberto); confirmar = false; $('oApagar').textContent = 'Apagar'; if (aberto)
    lista(); }
function abrirNota(id, editar = false) { f.notaAtual = id; editando = editar; menu(false); mostrar(); $('oLeitura').scrollTop = $('oEditor').scrollTop = 0; gravarNotas(); }
function nomeLivre(base) { let t = base, i = 1; while (f.notas.some(n => n.titulo === t))
    t = base + ' ' + (++i); return t; }
function criar(titulo) {
    const id = proxId();
    f.notas.push({ id, titulo: titulo || nomeLivre('Sem título'), texto: '' });
    abrirNota(id, true);
    $('oEditor').focus();
}
function limparMidias() {
    const usadas = new Set();
    for (const n of f.notas) {
        for (const m of (n.texto || '').matchAll(/img:(\w+)/g))
            usadas.add(m[1]);
        if (n.quadro)
            for (const x of n.quadro.nos) {
                if (x.img)
                    usadas.add(x.img);
                for (const m of (x.texto || '').matchAll(/img:(\w+)/g))
                    usadas.add(m[1]);
            }
    }
    for (const id in f.midias)
        if (!usadas.has(id))
            delete f.midias[id];
}
$('tNotas').onclick = () => { limparMidias(); gravarNotas(); for (const k in hist)
    delete hist[k]; editando = false; $('obs').showModal(); menu(false); mostrar(); (ehQuadro(nota()) ? $('oTitulo') : $('oLeitura')).focus(); $('oTitulo').blur(); };
$('oFechar').onclick = () => $('obs').close();
$('oMenu').onclick = () => menu($('oLado').hidden);
$('oNova').onclick = () => criar();
$('oNovoQ').onclick = () => { const id = proxId(); f.notas.push({ id, titulo: nomeLivre('Quadro'), texto: '', quadro: { nos: [], lig: [], curva: false } }); abrirNota(id); };
$('oFix').onclick = () => { nota().fixa = !nota().fixa; gravarNotas(); lista(); };
$('oApagar').onclick = () => {
    if (!confirmar) {
        confirmar = true;
        $('oApagar').textContent = 'Toque de novo para apagar';
        return;
    }
    f.notas = f.notas.filter(n => n.id !== f.notaAtual);
    if (!f.notas.length)
        f.notas = [{ id: 1, titulo: 'Sem título', texto: '' }];
    abrirNota(f.notas[0].id);
};
$('oDup').onclick = () => { const c = JSON.parse(JSON.stringify(nota())); c.id = proxId(); c.titulo = (c.titulo || 'Sem título') + ' (cópia)'; delete c.fixa; f.notas.push(c); abrirNota(c.id); };
function baixar(blob, nome) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome.replace(/[\\\/:*?"<>|]/g, '_'); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
$('oExp').onclick = () => {
    const n = nota();
    menu(false);
    if (ehQuadro(n))
        return exportarQuadro();
    const md = n.texto.replace(/!\[\[img:(\w+)(?:\|\d+)?\]\]/g, (t, id) => urlImg(id) ? `![imagem](${urlImg(id)})` : t);
    baixar(new Blob([md], { type: 'text/markdown' }), (n.titulo || 'nota') + '.md');
};
$('oModo').onclick = () => { editando = !editando; menu(false); mostrar(); if (editando)
    $('oEditor').focus(); };
$('oTitulo').oninput = e => { nota().titulo = e.target.value; if (!$('oLado').hidden)
    lista(); gravarNotas(); };
$('oBusca').oninput = lista;
// ---------- desfazer e refazer ----------
const hist = {};
const estado = n => ehQuadro(n) ? JSON.stringify({ nos: n.quadro.nos, lig: n.quadro.lig, curva: n.quadro.curva }) : n.texto;
const H = () => hist[nota().id] || (hist[nota().id] = { a: [], r: [], t: 0 });
function historico() {
    const h = H(), q = ehQuadro(nota());
    for (const b of document.querySelectorAll(`#${q ? 'qBarra' : 'oBarra'} [data-a=desfazer]`))
        b.disabled = !h.a.length;
    for (const b of document.querySelectorAll(`#${q ? 'qBarra' : 'oBarra'} [data-a=refazer]`))
        b.disabled = !h.r.length;
}
function marcarPasso(antes, junta) { const h = H(), agora = Date.now(); if (!junta || agora - h.t > 700) {
    h.a.push(antes);
    if (h.a.length > 60)
        h.a.shift();
} h.t = junta ? agora : 0; h.r = []; historico(); }
function voltarPasso(de, para) {
    const h = H(), n = nota();
    if (!h[de].length)
        return;
    h[para].push(estado(n));
    const v = h[de].pop();
    h.t = 0;
    if (ehQuadro(n)) {
        Object.assign(n.quadro, JSON.parse(v));
        sel = null;
        ligando = null;
        desenharQuadro();
    }
    else {
        n.texto = v;
        $('oEditor').value = v;
        conta();
    }
    gravarNotas();
    historico();
}
// ---------- editor de texto ----------
$('oEditor').oninput = e => { const n = nota(); if (n.texto !== e.target.value)
    marcarPasso(n.texto, e.inputType === 'insertText' || e.inputType === 'deleteContentBackward'); n.texto = e.target.value; gravarNotas(); conta(); };
$('oEditor').onfocus = () => menu(false);
// Enter continua listas e tarefas; Enter em item vazio encerra a lista
$('oEditor').addEventListener('keydown', e => {
    const t = e.target;
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || t.selectionStart !== t.selectionEnd)
        return;
    const p = t.selectionStart, ini = t.value.lastIndexOf('\n', p - 1) + 1, linha = t.value.slice(ini, p);
    const m = linha.match(/^(\s*)([-*+]|\d+[.)]|>)(\s+)(\[[ xX]\]\s+)?/);
    if (!m)
        return;
    e.preventDefault();
    if (linha.length === m[0].length)
        t.setRangeText('', ini, p, 'end');
    else {
        const marca = /\d/.test(m[2]) ? (parseInt(m[2]) + 1) + m[2].slice(-1) : m[2];
        t.setRangeText('\n' + m[1] + marca + m[3] + (m[4] ? '[ ] ' : ''), p, p, 'end');
    }
    t.dispatchEvent(new Event('input'));
});
function marcarTarefa(texto, i, ok) { const L = texto.split('\n'); L[i] = L[i].replace(/\[[ xX]\]/, ok ? '[x]' : '[ ]'); return L.join('\n'); }
$('oLeitura').addEventListener('click', e => {
    if (!$('oLado').hidden)
        return menu(false);
    const c = e.target.closest('input[data-linha]');
    if (c) {
        const n = nota();
        marcarPasso(n.texto);
        n.texto = marcarTarefa(n.texto, +c.dataset.linha, c.checked);
        gravarNotas();
        mostrar();
        return;
    }
    const a = e.target.closest('a');
    if (a) {
        if (a.dataset.nota !== undefined)
            irPara(a.dataset.nota);
        return;
    }
    if (String(getSelection()))
        return;
    editando = true;
    mostrar();
    $('oEditor').focus();
});
function irPara(titulo) { const alvo = f.notas.find(n => n.titulo.toLowerCase() === titulo.toLowerCase()); alvo ? abrirNota(alvo.id) : criar(titulo); }
$('oLeitura').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.nota !== undefined)
    e.target.click(); });
function fim() { const t = $('oEditor'); t.focus(); t.dispatchEvent(new Event('input')); }
function envolver(a, b, padrao = '') { const t = $('oEditor'), i = t.selectionStart, j = t.selectionEnd, sel = t.value.slice(i, j) || padrao; t.setRangeText(a + sel + b, i, j, 'end'); if (i === j) {
    t.selectionStart = i + a.length;
    t.selectionEnd = i + a.length + padrao.length;
} fim(); }
function linhas(pre, teste) {
    const t = $('oEditor'), i = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1;
    let j = t.value.indexOf('\n', t.selectionEnd);
    if (j < 0)
        j = t.value.length;
    const L = t.value.slice(i, j).split('\n'), tirar = L.every(l => teste ? teste.test(l) : l.startsWith(pre));
    t.setRangeText(L.map((l, k) => tirar ? (teste ? l.replace(teste, '') : l.slice(pre.length)) : (typeof pre === 'function' ? pre(k) : pre) + l).join('\n'), i, j, 'end');
    fim();
}
function bloco(txt) { const t = $('oEditor'), i = t.selectionStart, antes = i && t.value[i - 1] !== '\n' ? '\n' : ''; t.setRangeText(antes + txt + '\n', i, t.selectionEnd, 'end'); fim(); }
function titulo() {
    const t = $('oEditor'), i = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1, m = t.value.slice(i).match(/^(#{1,6})\s+/), n = m ? m[1].length : 0;
    t.setRangeText(n >= 3 ? '' : '#'.repeat(n + 1) + ' ', i, i + (m ? m[0].length : 0), 'end');
    fim();
}
const pedirImagem = () => $('oArq').click();
async function receberImagens(arqs) {
    const n = nota(), imgs = await guardarImagens(arqs);
    if (!imgs.length || nota() !== n)
        return;
    if (ehQuadro(n))
        return imagensNoQuadro(imgs);
    if (!editando) {
        editando = true;
        mostrar();
        $('oEditor').selectionStart = $('oEditor').selectionEnd = $('oEditor').value.length;
    }
    bloco(imgs.map(m => `![[img:${m.id}|${Math.min(320, m.w)}]]`).join('\n'));
    aviso('Imagem inserida. Toque no livro, lá em cima, para ver.');
}
$('oArq').onchange = e => { const a = [...e.target.files]; e.target.value = ''; receberImagens(a); };
$('obs').addEventListener('paste', e => { const a = [...(e.clipboardData?.files || [])].filter(x => x.type.startsWith('image/')); if (a.length) {
    e.preventDefault();
    receberImagens(a);
} });
$('obs').addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files'))
    e.preventDefault(); });
$('obs').addEventListener('drop', e => { if (e.dataTransfer.files.length) {
    e.preventDefault();
    receberImagens([...e.dataTransfer.files]);
} });
// ---------- comandos do topo ----------
// [código, rótulo, nome, explicação, ação]
const CMD_TEXTO = [
    ['desfazer', '↶', 'Desfazer', 'Volta a última mudança. Atalho: Ctrl+Z.', () => voltarPasso('a', 'r')],
    ['refazer', '↷', 'Refazer', 'Repete a mudança que você desfez. Atalho: Ctrl+Y.', () => voltarPasso('r', 'a')], 0,
    ['img', '🖼', 'Imagem', 'Coloca uma imagem do aparelho na nota. Também dá para colar ou arrastar.', pedirImagem],
    ['quadro', '▦', 'Quadro de imagens', 'Cria um quadro com as imagens desta nota para você ligá-las com linhas.', () => quadroDaNota()], 0,
    ['n', '<b>N</b>', 'Negrito', 'Deixa o texto selecionado em negrito. Atalho: Ctrl+B.', () => envolver('**', '**')],
    ['i', '<i>I</i>', 'Itálico', 'Deixa o texto selecionado inclinado. Atalho: Ctrl+I.', () => envolver('*', '*')],
    ['r', '<s>R</s>', 'Riscado', 'Risca o texto selecionado.', () => envolver('~~', '~~')],
    ['d', '<mark>D</mark>', 'Destaque', 'Marca o texto como um marca-texto.', () => envolver('==', '==')],
    ['h', 'H', 'Título', 'Transforma a linha em título. Toque de novo para diminuir ou tirar.', titulo], 0,
    ['l', '•', 'Lista', 'Cria uma lista com marcadores.', () => linhas('- ')],
    ['num', '1.', 'Lista numerada', 'Numera as linhas selecionadas.', () => linhas(k => (k + 1) + '. ', /^\d+\.\s/)],
    ['t', '☐', 'Tarefa', 'Cria uma caixa para marcar quando a missão for cumprida.', () => linhas('- [ ] ')],
    ['q', '❝', 'Citação', 'Destaca o trecho como citação ou fala de personagem.', () => linhas('> ')],
    ['aviso', '❗', 'Caixa de aviso', 'Cria uma caixa em destaque para pistas e lembretes importantes.', () => bloco('> [!note] Atenção\n> Escreva aqui')], 0,
    ['wiki', '[[ ]]', 'Ligar nota', 'Cria um link para outra nota. Se ela não existir, é criada ao tocar.', () => envolver('[[', ']]', 'Nome da nota')],
    ['link', '🔗', 'Link da web', 'Insere um link para um site.', () => envolver('[', '](https://)', 'texto')],
    ['tab', '⊞', 'Tabela', 'Insere uma tabela, boa para inventário e dinheiro.', () => bloco('| Item | Qtd |\n| --- | --- |\n| Poção | 1 |')],
    ['cod', '&lt;/&gt;', 'Código', 'Mostra o texto exatamente como digitado.', () => envolver('`', '`')],
    ['sep', '―', 'Separador', 'Traça uma linha horizontal para separar assuntos.', () => bloco('\n---')],
    ['data', '📅', 'Data de hoje', 'Escreve a data de hoje, útil para o diário de sessões.', () => envolver('', ' ', new Date().toLocaleDateString('pt-BR'))]
];
const CMD_QUADRO = [
    ['desfazer', '↶', 'Desfazer', 'Volta a última mudança no quadro.', () => voltarPasso('a', 'r')],
    ['refazer', '↷', 'Refazer', 'Repete a mudança que você desfez.', () => voltarPasso('r', 'a')], 0,
    ['img', '+ Imagem', 'Adicionar imagem', 'Escolhe uma ou várias imagens do aparelho e coloca no quadro.', pedirImagem],
    ['cartao', '+ Cartão', 'Adicionar cartão de texto', 'Cria um cartão para escrever nomes, pistas ou descrições.', () => novoCartao()],
    ['nnota', '+ Nota', 'Adicionar nota', 'Coloca no quadro um cartão que abre uma das suas notas.', () => escolherNota()],
    ['ligar', '🔗 Ligar', 'Ligar com linha', 'Toque no primeiro cartão e depois no segundo para traçar uma linha entre eles. Toque aqui de novo para parar.', () => modoLigar()], 0,
    ['org', '⌗ Organizar', 'Organizar sozinho', 'Arruma os cartões em níveis, seguindo as linhas, sem sobrepor. Use Desfazer se não gostar.', () => organizar()],
    ['curva', '∿ Curvas', 'Tipo de linha', 'Alterna entre linhas em ângulo reto e linhas curvas.', () => mudarQuadro(q => q.curva = !q.curva)],
    ['menos', '−', 'Afastar', 'Diminui o zoom. Também funciona com dois dedos ou a roda do mouse.', () => zoom(.8)],
    ['mais', '+', 'Aproximar', 'Aumenta o zoom.', () => zoom(1.25)],
    ['ver', '⛶', 'Ver tudo', 'Centraliza e ajusta o zoom para o quadro inteiro aparecer.', () => enquadrar()]
];
const CMD_NO = [
    ['editar', '✎ Texto', 'Editar texto', 'Escreve ou muda o texto do cartão ou a legenda da imagem.', () => editarNo()],
    ['abrir', '↗ Abrir', 'Abrir nota', 'Abre a nota ligada a este cartão.', () => { const x = noSel(); if (x?.nota)
            irPara(x.nota); }],
    ['ligarDe', '🔗 Ligar daqui', 'Ligar a partir deste', 'Depois toque no outro cartão para traçar a linha.', () => { ligando = sel.id; sel = null; ligar = true; desenharQuadro(); aviso('Agora toque no outro cartão.'); }],
    ['menor', '▫ Menor', 'Diminuir', 'Deixa o cartão mais estreito.', () => comNo(x => x.w = Math.max(120, x.w - 40))],
    ['maior', '◻ Maior', 'Aumentar', 'Deixa o cartão mais largo.', () => comNo(x => x.w = Math.min(640, x.w + 40))],
    ['cor', '◐ Tom', 'Mudar tom', 'Deixa a borda mais clara ou mais escura, para separar aliados, inimigos, lugares…', () => comNo(x => x.cor = ((x.cor || 0) + 1) % CORES.length)],
    ['apagar', '🗑 Apagar', 'Apagar cartão', 'Remove o cartão e as linhas dele. Dá para desfazer.', () => apagarSel()]
];
const CMD_LINHA = [
    ['rotulo', '✎ Nome', 'Nomear linha', 'Escreve um texto no meio da linha, como “irmão de” ou “deve dinheiro”.', () => editarLinha()],
    ['seta', '→ Seta', 'Setas', 'Alterna entre seta no fim, nas duas pontas ou nenhuma.', () => comLinha(l => l.seta = ((l.seta ?? 1) + 1) % 3)],
    ['inverter', '⇄ Inverter', 'Inverter direção', 'Troca o começo e o fim da linha.', () => comLinha(l => [l.de, l.para] = [l.para, l.de])],
    ['trac', '┄ Tracejada', 'Linha tracejada', 'Alterna entre linha contínua e tracejada, boa para suspeitas.', () => comLinha(l => l.trac = !l.trac)],
    ['cor', '◐ Tom', 'Tom da linha', 'Deixa a linha mais clara ou mais escura.', () => comLinha(l => l.cor = ((l.cor || 0) + 1) % CORES.length)],
    ['apagar', '🗑 Apagar', 'Apagar linha', 'Remove só esta linha. Dá para desfazer.', () => apagarSel()]
];
function barra(el, cmds) {
    el.replaceChildren(...cmds.map(c => {
        if (!c) {
            const s = document.createElement('span');
            s.className = 'o-sep';
            return s;
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.a = c[0];
        b.innerHTML = c[1];
        b.setAttribute('aria-label', c[2]);
        b.dataset.dica = c[3];
        b.onclick = () => { menu(false); c[4](); };
        return b;
    }));
}
barra($('oBarra'), CMD_TEXTO);
barra($('qBarra'), CMD_QUADRO);
$('oBarra').addEventListener('pointerdown', e => e.preventDefault());
$('oEditor').addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey)
        return;
    const k = e.key.toLowerCase();
    const a = k === 'z' ? (e.shiftKey ? 'refazer' : 'desfazer') : k === 'y' ? 'refazer' : k === 'b' ? 'n' : k === 'i' ? 'i' : '';
    if (a) {
        e.preventDefault();
        CMD_TEXTO.find(c => c && c[0] === a)[4]();
    }
});
// ---------- balão de ajuda: segurar (toque) ou parar o mouse ----------
let tDica, tSome, alvoDica = null, segurou = null, inicio = null;
function mostrarDica(b) {
    const d = $('oDica'), nome = b.getAttribute('aria-label') || b.textContent;
    d.innerHTML = `<b>${esc(nome)}</b>${esc(b.dataset.dica)}<i></i>`;
    d.hidden = false;
    d.classList.remove('cima');
    d.style.left = d.style.top = '0px';
    const r = b.getBoundingClientRect(), w = d.offsetWidth, h = d.offsetHeight, x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2));
    let y = r.bottom + 9;
    if (y + h > innerHeight - 8) {
        y = r.top - h - 9;
        d.classList.add('cima');
    }
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    d.querySelector('i').style.left = Math.max(8, Math.min(w - 18, r.left + r.width / 2 - x - 5)) + 'px';
}
function sumirDica() { clearTimeout(tDica); clearTimeout(tSome); $('oDica').hidden = true; alvoDica = null; }
const comDica = e => e.target.closest?.('button[data-dica]');
$('obs').addEventListener('pointerdown', e => {
    sumirDica();
    segurou = null;
    const b = comDica(e);
    if (!b)
        return;
    alvoDica = b;
    inicio = [e.clientX, e.clientY];
    tDica = setTimeout(() => { segurou = b; mostrarDica(b); }, 450);
}, true);
$('obs').addEventListener('pointermove', e => { if (alvoDica && e.pointerType !== 'mouse' && Math.hypot(e.clientX - inicio[0], e.clientY - inicio[1]) > 10)
    sumirDica(); }, true);
addEventListener('pointerup', () => { clearTimeout(tDica); if (segurou) {
    tSome = setTimeout(sumirDica, 2500);
    setTimeout(() => segurou = null, 50);
} }, true);
addEventListener('pointercancel', () => { clearTimeout(tDica); if (segurou)
    tSome = setTimeout(sumirDica, 2500); }, true);
// segurar só explica: o clique que vem depois é descartado
$('obs').addEventListener('click', e => { const b = comDica(e); if (b && b === segurou) {
    e.preventDefault();
    e.stopImmediatePropagation();
    segurou = null;
}
else
    sumirDica(); }, true);
$('obs').addEventListener('contextmenu', e => { if (comDica(e))
    e.preventDefault(); });
$('obs').addEventListener('pointerover', e => { if (e.pointerType !== 'mouse')
    return; const b = comDica(e); if (b === alvoDica)
    return; sumirDica(); if (b) {
    alvoDica = b;
    tDica = setTimeout(() => mostrarDica(b), 600);
} });
$('obs').addEventListener('close', sumirDica);
// ---------- quadro ----------
const SVG = 'http://www.w3.org/2000/svg';
const CORES = ['#ffffff', '#d6cec3', '#ada398', '#857b70', '#625950'];
let sel = null, ligar = false, ligando = null, medidas = {};
const Q = () => nota().quadro;
const vista = () => nota().quadro.v || (nota().quadro.v = { x: 20, y: 20, z: 1 });
const snap = v => Math.round(v / 20) * 20;
const noPor = id => Q().nos.find(x => x.id === id);
const noSel = () => sel?.tipo === 'no' ? noPor(sel.id) : null;
function mudarQuadro(fn) { const antes = estado(nota()); fn(Q()); if (estado(nota()) !== antes)
    marcarPasso(antes); gravarNotas(); desenharQuadro(); }
const comNo = fn => { const x = noSel(); if (x)
    mudarQuadro(() => fn(x)); };
const comLinha = fn => { const l = sel?.tipo === 'linha' && Q().lig.find(x => x.id === sel.id); if (l)
    mudarQuadro(() => fn(l)); };
function abrirQuadro() { sel = null; ligar = false; ligando = null; const novo = !Q().v; desenharQuadro(); if (novo && Q().nos.length)
    enquadrar(); historico(); }
function aplicarVista() { const v = vista(); $('qMundo').style.transform = `translate(${v.x}px,${v.y}px) scale(${v.z})`; const g = $('oQuadro').style; g.backgroundSize = `${20 * v.z}px ${20 * v.z}px`; g.backgroundPosition = `${v.x}px ${v.y}px`; conta(); }
function desenharQuadro() {
    const q = Q();
    if (sel && !(sel.tipo === 'no' ? q.nos : q.lig).some(x => x.id === sel.id))
        sel = null;
    $('qVazio').hidden = !!q.nos.length;
    $('qNos').replaceChildren(...q.nos.map(x => {
        const d = document.createElement('div');
        d.className = 'no' + (sel?.id === x.id ? ' sel' : '') + (ligando === x.id ? ' origem' : '');
        d.dataset.id = x.id;
        d.style.cssText = `left:${x.x}px;top:${x.y}px;width:${x.w}px;--cor:${CORES[x.cor || 0] || CORES[0]}`;
        let h = '';
        if (x.img)
            h += urlImg(x.img) ? `<img src="${urlImg(x.img)}" alt="${esc(x.texto || 'Imagem')}" width="${+x.iw || 4}" height="${+x.ih || 3}" draggable="false">` : `<div class="corpo">${semImg}</div>`;
        if (x.nota)
            h += `<div class="corpo"><b>▤ ${esc(x.nota)}</b></div>`;
        if (x.texto)
            h += `<div class="corpo">${markdown(x.texto)}</div>`;
        else if (!x.img && !x.nota)
            h += '<div class="corpo" style="opacity:.5">Cartão vazio</div>';
        d.innerHTML = h + ['c', 'b', 'e', 'd'].map(p => `<span class="ponto ${p}" title="Arraste até outro cartão"></span>`).join('');
        return d;
    }));
    desenharLinhas();
    aplicarVista();
    const s = $('qSel');
    s.hidden = !sel;
    if (sel) {
        barra(s, sel.tipo === 'no' ? CMD_NO.filter(c => c[0] !== 'abrir' || noSel().nota) : CMD_LINHA);
    }
    const bl = $('qBarra').querySelector('[data-a=ligar]');
    bl.setAttribute('aria-pressed', ligar);
    $('qBarra').querySelector('[data-a=curva]').setAttribute('aria-pressed', !!q.curva);
    historico();
}
function medir() { medidas = {}; for (const d of $('qNos').children) {
    const x = noPor(d.dataset.id);
    if (x)
        medidas[x.id] = { x: x.x, y: x.y, w: d.offsetWidth, h: d.offsetHeight };
} }
// Roteamento: cada linha sai do lado voltado para o outro cartão; várias no mesmo lado ficam espaçadas e em ordem
const NORMAL = { c: [0, -1], b: [0, 1], e: [-1, 0], d: [1, 0] };
function rotas() {
    const portas = {}, R = [];
    for (const l of Q().lig) {
        const a = medidas[l.de], b = medidas[l.para];
        if (!a || !b)
            continue;
        const dx = (b.x + b.w / 2) - (a.x + a.w / 2), dy = (b.y + b.h / 2) - (a.y + a.h / 2);
        const vaoX = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w)), vaoY = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
        const vertical = vaoY >= 20 || (vaoX < 20 && Math.abs(dy) > Math.abs(dx));
        const r = { l, s1: vertical ? (dy > 0 ? 'b' : 'c') : (dx > 0 ? 'd' : 'e'), s2: vertical ? (dy > 0 ? 'c' : 'b') : (dx > 0 ? 'e' : 'd') };
        R.push(r);
        for (const [no, lado, outro, ponta] of [[l.de, r.s1, b, 'p1'], [l.para, r.s2, a, 'p2']])
            (portas[no + lado] || (portas[no + lado] = [])).push({ r, ponta, lado, no, k: lado === 'c' || lado === 'b' ? outro.x + outro.w / 2 : outro.y + outro.h / 2 });
    }
    for (const g of Object.values(portas)) {
        g.sort((a, b) => a.k - b.k);
        g.forEach((p, i) => {
            const m = medidas[p.no], t = (i + 1) / (g.length + 1);
            p.r[p.ponta] = p.lado === 'c' ? [m.x + m.w * t, m.y] : p.lado === 'b' ? [m.x + m.w * t, m.y + m.h] : p.lado === 'e' ? [m.x, m.y + m.h * t] : [m.x + m.w, m.y + m.h * t];
        });
    }
    return R;
}
function caminho(r, curva) {
    const [x1, y1] = r.p1, [x2, y2] = r.p2, v = r.s1 === 'c' || r.s1 === 'b';
    if (curva) {
        const d = Math.max(40, Math.hypot(x2 - x1, y2 - y1) / 3), n = NORMAL[r.s1], m = NORMAL[r.s2], c = [x1 + n[0] * d, y1 + n[1] * d, x2 + m[0] * d, y2 + m[1] * d];
        return { d: `M${x1} ${y1}C${c} ${x2} ${y2}`, meio: [(x1 + 3 * c[0] + 3 * c[2] + x2) / 8, (y1 + 3 * c[1] + 3 * c[3] + y2) / 8] };
    }
    if (v) {
        const y = (y1 + y2) / 2, k = Math.min(10, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2), sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
        return { d: `M${x1} ${y1}V${y - sy * k}Q${x1} ${y} ${x1 + sx * k} ${y}H${x2 - sx * k}Q${x2} ${y} ${x2} ${y + sy * k}V${y2}`, meio: [(x1 + x2) / 2, y] };
    }
    const x = (x1 + x2) / 2, k = Math.min(10, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2), sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
    return { d: `M${x1} ${y1}H${x - sx * k}Q${x} ${y1} ${x} ${y1 + sy * k}V${y2 - sy * k}Q${x} ${y2} ${x + sx * k} ${y2}H${x2}`, meio: [x, (y1 + y2) / 2] };
}
function ponta([x, y], lado) { const [nx, ny] = NORMAL[lado], px = -ny, py = nx; return `M${x} ${y}L${x + nx * 11 + px * 6} ${y + ny * 11 + py * 6}L${x + nx * 11 - px * 6} ${y + ny * 11 - py * 6}Z`; }
function el(tag, at) { const e = document.createElementNS(SVG, tag); for (const k in at)
    e.setAttribute(k, at[k]); return e; }
function desenharLinhas() {
    medir();
    const svg = $('qLinhas'), rot = [];
    svg.replaceChildren();
    for (const r of rotas()) {
        const l = r.l, c = caminho(r, Q().curva), cor = CORES[l.cor || 0] || CORES[0], on = sel?.id === l.id, seta = l.seta ?? 1, g = el('g', { 'data-id': l.id });
        if (on)
            g.append(el('path', { d: c.d, stroke: '#8c8278', 'stroke-width': 9, opacity: .7 }));
        const p = el('path', { d: c.d, stroke: cor, 'stroke-width': 2.5 });
        if (l.trac)
            p.setAttribute('stroke-dasharray', '8 7');
        g.append(p);
        for (const [ok, pt, lado] of [[seta > 0, r.p2, r.s2], [seta === 2, r.p1, r.s1]])
            if (ok) {
                const s = el('path', { d: ponta(pt, lado), stroke: cor, 'stroke-width': 1 });
                s.style.fill = cor;
                g.append(s);
            }
        g.append(el('path', { d: c.d, class: 'toque' }));
        svg.append(g);
        if (l.rot)
            rot.push([l, c.meio]);
    }
    for (const [l, [x, y]] of rot) {
        const g = el('g', { 'data-id': l.id }), t = el('text', { x, y });
        t.textContent = l.rot;
        g.append(t);
        svg.append(g);
        const w = t.getComputedTextLength() + 14;
        g.insertBefore(el('rect', { x: x - w / 2, y: y - 11, width: w, height: 22, rx: 6, stroke: CORES[l.cor || 0] || CORES[0] }), t);
    }
}
$('qNos').addEventListener('load', () => desenharLinhas(), true);
function naTela(cx, cy) { const r = $('oQuadro').getBoundingClientRect(), v = vista(); return [(cx - r.left - v.x) / v.z, (cy - r.top - v.y) / v.z]; }
function zoom(k, cx, cy) {
    const r = $('oQuadro').getBoundingClientRect(), v = vista();
    cx ??= r.left + r.width / 2;
    cy ??= r.top + r.height / 2;
    const [mx, my] = naTela(cx, cy), z = Math.max(.2, Math.min(2.5, v.z * k));
    v.z = z;
    v.x = cx - r.left - mx * z;
    v.y = cy - r.top - my * z;
    aplicarVista();
    gravarNotas();
}
function limites() {
    const m = Object.values(medidas);
    if (!m.length)
        return null;
    const x = Math.min(...m.map(a => a.x)), y = Math.min(...m.map(a => a.y));
    return { x, y, w: Math.max(...m.map(a => a.x + a.w)) - x, h: Math.max(...m.map(a => a.y + a.h)) - y };
}
function enquadrar() {
    medir();
    const b = limites(), r = $('oQuadro').getBoundingClientRect(), v = vista();
    if (!b) {
        Object.assign(v, { x: 20, y: 20, z: 1 });
    }
    else {
        v.z = Math.max(.2, Math.min(1, (r.width - 48) / b.w, (r.height - 48) / b.h));
        v.x = (r.width - b.w * v.z) / 2 - b.x * v.z;
        v.y = (r.height - b.h * v.z) / 2 - b.y * v.z;
    }
    aplicarVista();
    gravarNotas();
}
// coloca cartões novos no centro da tela, sem cobrir os que já existem
function colocar(novos) {
    const antes = estado(nota()), r = $('oQuadro').getBoundingClientRect();
    for (const x of novos) {
        medir();
        const [cx, cy] = naTela(r.left + r.width / 2, r.top + r.height / 2), alt = x.img ? x.w * x.ih / x.iw + 4 : 70;
        const x0 = snap(cx - x.w / 2), y0 = snap(cy - alt / 2), livre = (a, b) => Object.values(medidas).every(m => a + x.w + 20 <= m.x || a >= m.x + m.w + 20 || b + alt + 20 <= m.y || b >= m.y + m.h + 20);
        let achou = null;
        const passoX = snap(x.w + 40), passoY = snap(alt + 40);
        for (let anel = 0; anel < 12 && !achou; anel++)
            for (let j = -anel; j <= anel && !achou; j++)
                for (let i = -anel; i <= anel; i++) {
                    if (Math.max(Math.abs(i), Math.abs(j)) !== anel)
                        continue;
                    const a = x0 + i * passoX, b = y0 + j * passoY;
                    if (livre(a, b)) {
                        achou = [a, b];
                        break;
                    }
                }
        [x.x, x.y] = achou || [x0, y0];
        Q().nos.push(x);
        desenharQuadro();
    }
    marcarPasso(antes);
    sel = { tipo: 'no', id: novos.at(-1).id };
    if (!gravarNotas())
        return voltarPasso('a', 'r');
    desenharQuadro();
    const fora = novos.some(x => { const m = medidas[x.id], v = vista(); return m.x * v.z + v.x < 0 || m.y * v.z + v.y < 0 || (m.x + m.w) * v.z + v.x > $('oQuadro').clientWidth || (m.y + m.h) * v.z + v.y > $('oQuadro').clientHeight; });
    if (fora)
        enquadrar();
}
const imagensNoQuadro = imgs => colocar(imgs.map(m => ({ id: novoId(), img: m.id, iw: m.w, ih: m.h, w: 160, texto: '' })));
let aoSalvar = null;
function folha(valor, fn, opcoes) {
    const t = $('qTexto'), s = $('qNota');
    aoSalvar = fn;
    t.hidden = !!opcoes;
    s.hidden = !opcoes;
    if (opcoes)
        s.replaceChildren(...opcoes.map(o => new Option(o, o)));
    else
        t.value = valor;
    $('qFolha').hidden = false;
    (opcoes ? s : t).focus();
}
$('qCancela').onclick = () => $('qFolha').hidden = true;
$('qOk').onclick = () => { $('qFolha').hidden = true; aoSalvar($('qTexto').hidden ? $('qNota').value : $('qTexto').value.trim()); };
const novoCartao = () => folha('', t => { if (t)
    colocar([{ id: novoId(), w: 180, texto: t }]); });
function escolherNota() { const o = f.notas.filter(n => n !== nota()).map(n => n.titulo).filter(Boolean); if (!o.length)
    return aviso('Crie outra nota primeiro.'); folha('', t => colocar([{ id: novoId(), w: 180, nota: t, texto: '' }]), o); }
function editarNo() { const x = noSel(); if (x)
    folha(x.texto || '', t => mudarQuadro(() => x.texto = t)); }
function editarLinha() { const l = sel?.tipo === 'linha' && Q().lig.find(x => x.id === sel.id); if (l)
    folha(l.rot || '', t => mudarQuadro(() => l.rot = t.replace(/\s+/g, ' ').slice(0, 40))); }
function apagarSel() { if (!sel)
    return; const { tipo, id } = sel; sel = null; mudarQuadro(q => { if (tipo === 'no') {
    q.nos = q.nos.filter(x => x.id !== id);
    q.lig = q.lig.filter(l => l.de !== id && l.para !== id);
}
else
    q.lig = q.lig.filter(l => l.id !== id); }); }
function modoLigar() { ligar = !ligar; ligando = null; sel = null; desenharQuadro(); if (ligar)
    aviso(Q().nos.length < 2 ? 'Coloque pelo menos dois cartões no quadro.' : 'Toque no primeiro cartão e depois no segundo.'); }
function conectar(de, para) {
    if (de === para)
        return;
    if (Q().lig.some(l => (l.de === de && l.para === para) || (l.de === para && l.para === de)))
        return aviso('Esses dois já estão ligados.');
    mudarQuadro(q => q.lig.push({ id: novoId(), de, para, seta: 1 }));
}
// Organizar: níveis de cima para baixo seguindo as linhas; grupos lado a lado; soltos em grade abaixo
function organizar() {
    const q = Q();
    if (!q.nos.length)
        return;
    medir();
    const antes = estado(nota());
    const viz = {};
    q.nos.forEach(n => viz[n.id] = []);
    q.lig.forEach(l => { if (viz[l.de] && viz[l.para]) {
        viz[l.de].push(l.para);
        viz[l.para].push(l.de);
    } });
    const visto = new Set(), grupos = [], soltos = [];
    for (const n of q.nos) {
        if (visto.has(n.id))
            continue;
        if (!viz[n.id].length) {
            soltos.push(n);
            visto.add(n.id);
            continue;
        }
        const g = [n.id];
        visto.add(n.id);
        for (let i = 0; i < g.length; i++)
            for (const v of viz[g[i]])
                if (!visto.has(v)) {
                    visto.add(v);
                    g.push(v);
                }
        grupos.push(g);
    }
    let esq = 0, base = 0;
    for (const g of grupos) {
        const ids = new Set(g), lig = q.lig.filter(l => ids.has(l.de) && ids.has(l.para));
        const entra = id => lig.filter(l => l.para === id).length;
        let raizes = g.filter(id => !entra(id));
        if (!raizes.length)
            raizes = [g.slice().sort((a, b) => entra(a) - entra(b))[0]];
        // arestas que fecham ciclo são ignoradas; cada cartão fica abaixo de todos os que apontam para ele
        const marca = {}, ordem = [], frente = [];
        const visitar = a => { marca[a] = 1; for (const l of lig)
            if (l.de === a && marca[l.para] !== 1) {
                frente.push(l);
                if (!marca[l.para])
                    visitar(l.para);
            } marca[a] = 2; ordem.unshift(a); };
        [...raizes, ...g].forEach(id => { if (!marca[id])
            visitar(id); });
        const nivel = {};
        for (const a of ordem) {
            nivel[a] ??= 0;
            for (const l of frente)
                if (l.de === a)
                    nivel[l.para] = Math.max(nivel[l.para] ?? 0, nivel[a] + 1);
        }
        // quem não tem pai desce até logo acima do primeiro filho
        for (const a of [...ordem].reverse()) {
            const filhos = frente.filter(l => l.de === a).map(l => nivel[l.para]);
            if (!frente.some(l => l.para === a) && filhos.length)
                nivel[a] = Math.min(...filhos) - 1;
        }
        const camadas = [];
        g.forEach(id => (camadas[nivel[id]] || (camadas[nivel[id]] = [])).push(id));
        const C = camadas.filter(Boolean);
        const pos = {};
        C.forEach(c => {
            c.sort((a, b) => { const m = id => { const p = viz[id].filter(v => pos[v] !== undefined); return p.length ? p.reduce((s, v) => s + pos[v], 0) / p.length : medidas[id].x; }; return m(a) - m(b); });
            const larg = c.reduce((s, id) => s + medidas[id].w + 40, -40);
            let x = -larg / 2;
            for (const id of c) {
                pos[id] = x + medidas[id].w / 2;
                x += medidas[id].w + 40;
            }
        });
        const min = Math.min(...g.map(id => pos[id] - medidas[id].w / 2)), max = Math.max(...g.map(id => pos[id] + medidas[id].w / 2));
        let y = 0;
        for (const c of C) {
            for (const id of c) {
                const n = noPor(id);
                n.x = snap(esq + pos[id] - medidas[id].w / 2 - min);
                n.y = y;
            }
            y = snap(y + Math.max(...c.map(id => medidas[id].h)) + 80);
        }
        base = Math.max(base, y);
        esq = snap(esq + max - min + 80);
    }
    if (soltos.length) {
        const col = Math.ceil(Math.sqrt(soltos.length));
        let x = 0, y = base, alto = 0;
        soltos.forEach((n, i) => { if (i && i % col === 0) {
            x = 0;
            y = snap(y + alto + 40);
            alto = 0;
        } n.x = x; n.y = y; x = snap(x + medidas[n.id].w + 40); alto = Math.max(alto, medidas[n.id].h); });
    }
    if (estado(nota()) !== antes)
        marcarPasso(antes);
    sel = null;
    desenharQuadro();
    enquadrar();
}
function quadroDaNota() {
    const n = nota(), imgs = [...n.texto.matchAll(/!\[\[img:(\w+)(?:\|\d+)?\]\]/g)].map(m => m[1]).filter(urlImg);
    const id = proxId();
    f.notas.push({ id, titulo: nomeLivre('Quadro de ' + (n.titulo || 'nota')), texto: '', quadro: { nos: [], lig: [], curva: false } });
    abrirNota(id);
    const nos = [...new Set(imgs)].map((img, i) => { const t = new Image(); t.src = urlImg(img); return t.decode().catch(() => { }).then(() => ({ id: novoId(), img, iw: t.width || 4, ih: t.height || 3, w: 160, texto: '' })); });
    Promise.all(nos).then(l => { if (l.length && nota().id === id) {
        colocar(l);
        sel = null;
        organizar();
    } });
}
// gestos do quadro: arrastar cartão, mover a tela, pinça e puxar linha pelos pontos
const dedos = new Map();
let gesto = null;
$('oQuadro').addEventListener('pointerdown', e => {
    if (e.button > 0)
        return;
    menu(false);
    e.preventDefault();
    document.activeElement?.blur?.();
    $('oQuadro').setPointerCapture(e.pointerId);
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size === 2) {
        const [a, b] = [...dedos.values()];
        if (gesto?.tipo === 'no' && gesto.moveu)
            terminarArrasto();
        gesto = { tipo: 'pinca', d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
        return;
    }
    if (dedos.size > 2)
        return;
    const no = e.target.closest('.no'), lin = e.target.closest('#qLinhas [data-id]'), base = { x: e.clientX, y: e.clientY, moveu: false, alvo: e.target };
    if (no && e.target.classList.contains('ponto'))
        gesto = { ...base, tipo: 'fio', de: no.dataset.id };
    else if (no) {
        const n = noPor(no.dataset.id);
        gesto = { ...base, tipo: 'no', el: no, n, ox: n.x, oy: n.y, antes: estado(nota()) };
    }
    else if (lin)
        gesto = { ...base, tipo: 'linha', id: lin.dataset.id };
    else {
        const v = vista();
        gesto = { ...base, tipo: 'tela', ox: v.x, oy: v.y };
    }
});
$('oQuadro').addEventListener('pointermove', e => {
    if (!dedos.has(e.pointerId) || !gesto)
        return;
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (gesto.tipo === 'pinca') {
        if (dedos.size < 2)
            return;
        const [a, b] = [...dedos.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], v = vista();
        v.x += m[0] - gesto.m[0];
        v.y += m[1] - gesto.m[1];
        zoom(d / gesto.d, m[0], m[1]);
        gesto.d = d;
        gesto.m = m;
        return;
    }
    const dx = e.clientX - gesto.x, dy = e.clientY - gesto.y;
    if (!gesto.moveu && Math.hypot(dx, dy) < 6)
        return;
    gesto.moveu = true;
    const v = vista();
    if (gesto.tipo === 'no') {
        gesto.n.x = snap(gesto.ox + dx / v.z);
        gesto.n.y = snap(gesto.oy + dy / v.z);
        gesto.el.style.left = gesto.n.x + 'px';
        gesto.el.style.top = gesto.n.y + 'px';
        desenharLinhas();
    }
    else if (gesto.tipo === 'fio') {
        desenharLinhas();
        const m = medidas[gesto.de], [x, y] = naTela(e.clientX, e.clientY);
        $('qLinhas').append(el('path', { d: `M${m.x + m.w / 2} ${m.y + m.h / 2}L${x} ${y}`, stroke: '#e8e2d9', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }));
    }
    else {
        v.x = (gesto.ox ?? v.x) + dx;
        v.y = (gesto.oy ?? v.y) + dy;
        if (gesto.tipo === 'linha') {
            gesto.tipo = 'tela';
            gesto.ox = v.x - dx;
            gesto.oy = v.y - dy;
        }
        aplicarVista();
    }
});
function terminarArrasto() { if (estado(nota()) !== gesto.antes)
    marcarPasso(gesto.antes); gravarNotas(); }
function soltar(e) {
    if (!dedos.delete(e.pointerId))
        return;
    const g = gesto;
    if (!g)
        return;
    if (g.tipo === 'pinca') {
        if (!dedos.size)
            gesto = null;
        return;
    }
    const cancel = e.type === 'pointercancel';
    if (g.tipo === 'no') {
        if (g.moveu) {
            terminarArrasto();
            desenharQuadro();
        }
        else if (!cancel) {
            const id = g.n.id;
            if (g.alvo.matches('input[data-linha]'))
                mudarQuadro(() => g.n.texto = marcarTarefa(g.n.texto, +g.alvo.dataset.linha, !g.alvo.checked));
            else if (ligar) {
                if (!ligando) {
                    ligando = id;
                    desenharQuadro();
                }
                else {
                    const de = ligando;
                    ligando = null;
                    conectar(de, id);
                    desenharQuadro();
                }
            }
            else if (sel?.id === id && Date.now() - (sel.t || 0) < 450) {
                editarNo();
            }
            else {
                sel = { tipo: 'no', id, t: Date.now() };
                desenharQuadro();
            }
        }
    }
    else if (g.tipo === 'fio') {
        const alvo = document.elementFromPoint(e.clientX, e.clientY)?.closest('.no');
        if (!cancel && g.moveu && alvo)
            conectar(g.de, alvo.dataset.id);
        desenharQuadro();
    }
    else if (g.tipo === 'linha' && !cancel) {
        sel = { tipo: 'linha', id: g.id };
        desenharQuadro();
    }
    else if (g.tipo === 'tela') {
        if (g.moveu)
            gravarNotas();
        else if (sel || ligando) {
            sel = null;
            ligando = null;
            desenharQuadro();
        }
    }
    gesto = null;
}
$('oQuadro').addEventListener('pointerup', soltar);
$('oQuadro').addEventListener('pointercancel', soltar);
$('oQuadro').addEventListener('click', e => { if (e.target.closest('a'))
    e.preventDefault(); });
$('oQuadro').addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0015), e.clientX, e.clientY); }, { passive: false });
$('obs').addEventListener('keydown', e => {
    if ($('oQuadro').hidden || !$('qFolha').hidden || e.target.matches('input,textarea,select'))
        return;
    const k = e.key.toLowerCase();
    if ((k === 'delete' || k === 'backspace') && sel) {
        e.preventDefault();
        apagarSel();
    }
    else if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) {
        e.preventDefault();
        k === 'y' || e.shiftKey ? voltarPasso('r', 'a') : voltarPasso('a', 'r');
    }
});
// exporta o quadro inteiro como imagem PNG
async function exportarQuadro() {
    medir();
    const b = limites();
    if (!b)
        return aviso('O quadro está vazio.');
    const m = 40, s = Math.min(2, 4000 / (Math.max(b.w, b.h) + 2 * m)), c = document.createElement('canvas');
    c.width = (b.w + 2 * m) * s;
    c.height = (b.h + 2 * m) * s;
    const x = c.getContext('2d');
    x.fillStyle = '#14100C';
    x.fillRect(0, 0, c.width, c.height);
    x.scale(s, s);
    x.translate(m - b.x, m - b.y);
    const R = rotas();
    for (const r of R) {
        const cor = CORES[r.l.cor || 0] || CORES[0], seta = r.l.seta ?? 1;
        x.strokeStyle = x.fillStyle = cor;
        x.lineWidth = 2.5;
        x.setLineDash(r.l.trac ? [8, 7] : []);
        x.stroke(new Path2D(caminho(r, Q().curva).d));
        x.setLineDash([]);
        if (seta > 0)
            x.fill(new Path2D(ponta(r.p2, r.s2)));
        if (seta === 2)
            x.fill(new Path2D(ponta(r.p1, r.s1)));
    }
    for (const n of Q().nos) {
        const d = medidas[n.id];
        x.save();
        x.beginPath();
        x.rect(d.x, d.y, d.w, d.h);
        x.fillStyle = '#2A2018';
        x.fill();
        x.clip();
        let y = d.y + 2;
        if (n.img && urlImg(n.img)) {
            const i = new Image();
            i.src = urlImg(n.img);
            await i.decode().catch(() => { });
            const h = (d.w - 4) * i.height / (i.width || 1);
            if (h) {
                x.drawImage(i, d.x + 2, y, d.w - 4, h);
                y += h;
            }
        }
        x.fillStyle = '#fff';
        x.font = '15px Roboto,Arial,sans-serif';
        x.textBaseline = 'top';
        y += 8;
        const dom = [...$('qNos').children].find(e => e.dataset.id === n.id), txt = [...dom.querySelectorAll('.corpo')].map(e => e.innerText).join('\n').trim();
        for (const par of txt ? txt.split('\n') : []) {
            let l = '';
            for (const p of par.split(' ')) {
                const t = l ? l + ' ' + p : p;
                if (l && x.measureText(t).width > d.w - 20) {
                    x.fillText(l, d.x + 10, y);
                    y += 20;
                    l = p;
                }
                else
                    l = t;
            }
            x.fillText(l, d.x + 10, y, d.w - 20);
            y += 20;
        }
        x.restore();
        x.strokeStyle = CORES[n.cor || 0] || CORES[0];
        x.lineWidth = 2;
        x.strokeRect(d.x, d.y, d.w, d.h);
    }
    x.font = '14px Roboto,Arial,sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    for (const r of R) {
        if (!r.l.rot)
            continue;
        const [px, py] = caminho(r, Q().curva).meio, w = x.measureText(r.l.rot).width + 14;
        x.fillStyle = '#14100C';
        x.fillRect(px - w / 2, py - 11, w, 22);
        x.fillStyle = '#fff';
        x.fillText(r.l.rot, px, py);
    }
    c.toBlob(bl => bl ? baixar(bl, (nota().titulo || 'quadro') + '.png') : aviso('Não foi possível gerar a imagem.'));
}
