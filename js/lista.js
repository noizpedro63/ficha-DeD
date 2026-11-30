(function () {
    const L = $('lista'), C = $('cards');
    const ler = id => { try {
        return JSON.parse(localStorage.getItem('ficha-dnd-' + id)) || {};
    }
    catch (e) {
        return {};
    } };
    const gravar = () => { try {
        localStorage.setItem(IDX, JSON.stringify(fichas));
    }
    catch (e) { } };
    const abrir = id => { try {
        localStorage.setItem(ATUAL, id);
    }
    catch (e) { } location.reload(); };
    let pend = null;
    let modo = '', trId = null;
    const DEF = { nv: 1, FOR: 10, INT: 10, SAB: 10, CAR: 10, AGI: 10, CON: 10 };
    function enxuto(d) {
        const o = {};
        for (const k in d) {
            const v = d[k];
            if (v === '' || v == null || DEF[k] === v || (v && typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length))
                continue;
            o[k] = v;
        }
        return o;
    }
    const paraB64 = u => { let b = ''; for (const x of u)
        b += String.fromCharCode(x); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
    const deB64 = t => { t = t.replace(/-/g, '+').replace(/_/g, '/'); t += '='.repeat((4 - t.length % 4) % 4); return Uint8Array.from(atob(t), c => c.charCodeAt(0)); };
    const fluxo = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
    // FDND3 separa imagens Base64 do JSON e comprime os bytes originais.
    async function cod3(o) {
        const imagens = [];
        const clonar = v => {
            if (typeof v === 'string') {
                const m = v.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]*)$/);
                if (!m)
                    return v;
                const id = imagens.length;
                imagens.push({ tipo: m[1], bytes: deB64(m[2]) });
                return '\u0000FDND3IMG' + id + '\u0000';
            }
            if (Array.isArray(v))
                return v.map(clonar);
            if (v && typeof v === 'object') {
                const r = {};
                for (const k of Object.keys(v))
                    r[k] = clonar(v[k]);
                return r;
            }
            return v;
        };
        const envelope = { dados: clonar(o), tipos: imagens.map(x => x.tipo) };
        const meta = new TextEncoder().encode(JSON.stringify(envelope));
        let total = 4 + meta.length;
        for (const im of imagens)
            total += 4 + im.bytes.length;
        const pacote = new Uint8Array(total), dv = new DataView(pacote.buffer);
        dv.setUint32(0, meta.length);
        pacote.set(meta, 4);
        let pos = 4 + meta.length;
        for (const im of imagens) {
            dv.setUint32(pos, im.bytes.length);
            pos += 4;
            pacote.set(im.bytes, pos);
            pos += im.bytes.length;
        }
        return 'FDND3:' + paraB64(await fluxo(pacote, CompressionStream));
    }
    async function decod3(b) {
        const pacote = await fluxo(b, DecompressionStream);
        if (pacote.length < 4)
            throw new Error('Pacote FDND3 incompleto');
        const dv = new DataView(pacote.buffer, pacote.byteOffset, pacote.byteLength), n = dv.getUint32(0);
        if (n > pacote.length - 4)
            throw new Error('Metadados FDND3 inválidos');
        const env = JSON.parse(new TextDecoder().decode(pacote.subarray(4, 4 + n)));
        let pos = 4 + n;
        const imagens = [];
        while (pos < pacote.length) {
            if (pos + 4 > pacote.length)
                throw new Error('Imagem FDND3 incompleta');
            const tam = dv.getUint32(pos);
            pos += 4;
            if (tam > pacote.length - pos)
                throw new Error('Imagem FDND3 inválida');
            imagens.push(pacote.subarray(pos, pos + tam));
            pos += tam;
        }
        const restaurar = v => {
            if (typeof v === 'string') {
                const m = v.match(/^\u0000FDND3IMG(\d+)\u0000$/);
                if (!m)
                    return v;
                const i = Number(m[1]), bytes = imagens[i];
                if (!bytes || !env.tipos[i])
                    throw new Error('Imagem FDND3 ausente');
                const b64 = paraB64(bytes).replace(/-/g, '+').replace(/_/g, '/');
                const pad = '='.repeat((4 - b64.length % 4) % 4);
                return 'data:' + env.tipos[i] + ';base64,' + b64 + pad;
            }
            if (Array.isArray(v))
                return v.map(restaurar);
            if (v && typeof v === 'object') {
                for (const k of Object.keys(v))
                    v[k] = restaurar(v[k]);
            }
            return v;
        };
        return restaurar(env.dados);
    }
    async function cod(o) {
        if (window.CompressionStream && window.DecompressionStream) {
            const j = JSON.stringify(o);
            const antigo = 'FDND2:' + paraB64(await fluxo(new TextEncoder().encode(j), CompressionStream));
            try {
                const novo = await cod3(o);
                return novo.length < antigo.length ? novo : antigo;
            }
            catch (e) {
                console.warn('FDND3 indisponível; usando FDND2.', e);
            }
            return antigo;
        }
        const j = JSON.stringify(o);
        return 'FDND1:' + btoa(unescape(encodeURIComponent(j)));
    }
    async function decod(t) {
        t = t.trim();
        if (t.startsWith('FDND3:'))
            return decod3(deB64(t.slice(6).replace(/\s+/g, '')));
        if (t.startsWith('FDND2:'))
            return JSON.parse(new TextDecoder().decode(await fluxo(deB64(t.slice(6).replace(/\s+/g, '')), DecompressionStream)));
        if (t.startsWith('FDND1:'))
            return JSON.parse(decodeURIComponent(escape(atob(t.slice(6).replace(/\s+/g, '')))));
        return JSON.parse(t);
    }
    const msg = t => { $('trMsg').textContent = t; };
    const SEM_ESPACO = 'Sem espaço neste navegador para importar a ficha com as imagens. Apague alguma ficha ou imagem que não usa.';
    function abrirTroca(m, id) {
        modo = m;
        trId = id;
        const e = m === 'exp';
        $('trTit').textContent = e ? 'Exportar ficha' : 'Importar ficha';
        for (const k of ['trBaixar', 'trCopiar', 'trImgL'])
            $(k).hidden = !e;
        for (const k of ['trArq', 'trColar', 'trCod'])
            $(k).hidden = e;
        $('trCod').value = '';
        $('trCod').readOnly = false;
        msg(e ? 'Baixe um arquivo ou copie um código para colar em outro aparelho.' : 'Escolha o arquivo .json da ficha ou cole o código gerado em "Copiar código".');
        $('troca').showModal();
    }
    $('trBaixar').onclick = () => {
        const d = ler(trId), a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'ficha-dnd', versao: 1, ficha: d })], { type: 'application/json' }));
        a.download = ((d.nome || 'ficha').replace(/[\/:*?"<>|]/g, '_').trim() || 'ficha') + '.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        msg('Arquivo baixado.');
    };
    $('trCopiar').onclick = async () => {
        const d = enxuto(ler(trId));
        if (!$('trImg').checked) {
            delete d.imagem;
            delete d.midias;
        }
        const c = await cod(d), t = $('trCod');
        t.hidden = false;
        t.readOnly = true;
        t.value = c;
        t.focus();
        t.select();
        let ok = false;
        try {
            await navigator.clipboard.writeText(c);
            ok = true;
        }
        catch (e) {
            try {
                ok = document.execCommand('copy');
            }
            catch (x) { }
        }
        msg(ok ? 'Código copiado (' + c.length + ' caracteres). Cole em Importar no outro aparelho.' : 'Não deu para copiar sozinho: segure no texto acima e escolha Copiar.');
    };
    function adicionar(o) {
        if (o && o.app === 'ficha-dnd' && o.ficha)
            o = o.ficha;
        if (!o || typeof o !== 'object' || Array.isArray(o))
            throw 0;
        const id = 'c' + Date.now().toString(36);
        localStorage.setItem('ficha-dnd-' + id, JSON.stringify(o));
        fichas.push(id);
        gravar();
        pend = null;
        desenhar();
        $('troca').close();
    }
    $('trArq').onclick = () => $('arqImp').click();
    $('arqImp').onchange = e => {
        const arq = e.target.files[0];
        e.target.value = '';
        if (!arq)
            return;
        const r = new FileReader();
        r.onload = async () => { try {
            const t = String(r.result).trim();
            adicionar(await decod(t));
        }
        catch (x) {
            msg(x && x.name === 'QuotaExceededError' ? SEM_ESPACO : 'Arquivo inválido: não é uma ficha exportada.');
        } };
        r.readAsText(arq);
    };
    $('trColar').onclick = async () => {
        const t = $('trCod').value.trim();
        if (!t)
            return msg('Cole o código no campo acima.');
        try {
            adicionar(await decod(t));
        }
        catch (x) {
            msg(x && x.name === 'QuotaExceededError' ? SEM_ESPACO : 'Código inválido. Confira se ele foi copiado por inteiro.');
        }
    };
    $('trFechar').onclick = () => $('troca').close();
    fecharFora($('troca'));
    $('importar').onclick = () => abrirTroca('imp');
    function desenhar() {
        C.replaceChildren(...fichas.map(id => {
            const d = ler(id), c = document.createElement('div');
            c.className = 'card';
            c.tabIndex = 0;
            c.setAttribute('role', 'button');
            c.innerHTML = '<div class="ci"></div><div class="cf"><p></p><p></p><p></p></div><div class="hx"><svg viewBox="0 0 48 54" aria-hidden="true"><path d="M24 2 46 14.5V39.5L24 52 2 39.5V14.5Z M10 30H38" fill="none" stroke="#fff" stroke-width="2"/></svg><b></b><i>NV</i></div><div class="acoes"><button class="xp">Exportar</button><button class="ex">Excluir</button></div>';
            const ci = c.querySelector('.ci');
            if (d.imagem) {
                const i = new Image();
                i.alt = 'Retrato';
                i.src = d.imagem;
                ci.append(i);
            }
            else
                ci.innerHTML = 'Imagem<small>Do<br>personagem</small>';
            [[d.nome, 'Nome'], [d.raca, 'Raça'], [d.classe, 'Classe']].forEach(([v, t], k) => { const q = c.querySelectorAll('.cf p')[k]; q.textContent = v || t; q.classList.toggle('vz', !v); });
            c.querySelector('b').textContent = d.nv || 1;
            const ex = c.querySelector('.ex');
            c.querySelector('.xp').onclick = e => { e.stopPropagation(); abrirTroca('exp', id); };
            ex.onclick = e => {
                e.stopPropagation();
                if (pend !== id) {
                    pend = id;
                    desenhar();
                    return;
                }
                try {
                    localStorage.removeItem('ficha-dnd-' + id);
                }
                catch (x) { }
                fichas = fichas.filter(x => x !== id);
                pend = null;
                gravar();
                desenhar();
            };
            if (pend === id)
                ex.textContent = 'Confirmar';
            c.onclick = () => abrir(id);
            c.onkeydown = e => { if (e.key === 'Enter' && e.target === c)
                abrir(id); };
            return c;
        }));
    }
    $('criar').onclick = () => {
        const id = 'c' + Date.now().toString(36);
        try {
            localStorage.setItem('ficha-dnd-' + id, '{}');
        }
        catch (e) { }
        fichas.push(id);
        gravar();
        pend = null;
        desenhar();
    };
    $('voltar').onclick = () => { try {
        localStorage.removeItem(ATUAL);
    }
    catch (e) { } location.reload(); };
    if (!atual) {
        L.hidden = false;
        document.querySelector('.wrap').hidden = true;
        desenhar();
    }
})();
