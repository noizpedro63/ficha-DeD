// Retrato do personagem, leitura de imagem e inicialização visual da ficha.
function mostrarImagem() { if (!f.imagem)
    return; const i = new Image(); i.alt = 'Retrato do personagem'; i.src = f.imagem; $('imagem').replaceChildren(i); }
$('imagem').onclick = () => $('arquivo').click();
// Abre a foto sem depender de endereços "blob:", que algumas pré-visualizações bloqueiam
function abrirFoto(arq) {
    return new Promise((ok, erro) => {
        const outro = () => window.createImageBitmap ? createImageBitmap(arq).then(ok, erro) : erro();
        const r = new FileReader();
        r.onload = () => {
            const i = new Image();
            i.onload = () => ok(i);
            i.onerror = outro;
            let u = String(r.result);
            if (!u.startsWith('data:image/'))
                u = u.replace(/^data:[^;,]*/, 'data:image/jpeg');
            i.src = u;
        };
        r.onerror = outro;
        r.readAsDataURL(arq);
    });
}
const erroFoto = arq => /\.(heic|heif)$/i.test(arq.name) || /hei[cf]/i.test(arq.type) ? 'Este navegador não abre fotos HEIC. Envie em JPG ou PNG (um print da foto também serve).' : 'Não foi possível abrir essa imagem. Tente outra em JPG ou PNG.';
function alertar(t) {
    let a = $('alerta');
    if (!a) {
        a = document.createElement('div');
        a.id = 'alerta';
        a.setAttribute('role', 'alert');
        a.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:30;padding:12px;border-radius:8px;background:#fff;color:#14100C;font-size:15px;text-align:center';
        document.body.append(a);
    }
    a.textContent = t;
    a.hidden = false;
    clearTimeout(alertar.t);
    alertar.t = setTimeout(() => a.hidden = true, 6000);
}
$('arquivo').onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file)
        return;
    let img;
    try {
        img = await abrirFoto(file);
    }
    catch (x) {
        return alertar(erroFoto(file));
    }
    const s = Math.min(1, 600 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.width * s));
    c.height = Math.max(1, Math.round(img.height * s));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    f.imagem = c.toDataURL('image/jpeg', .85);
    mostrarImagem();
    try {
        localStorage.setItem(CHAVE, JSON.stringify(f));
    }
    catch (x) {
        alertar('A imagem apareceu, mas não há espaço para salvá-la. Apague imagens das notas ou fichas que não usa.');
    }
};
mostrarImagem();
calcular();
