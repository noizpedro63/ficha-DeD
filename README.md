# Ficha de D&D — projeto organizado

Este projeto foi reorganizado a partir do arquivo original enviado. A aparência e as funcionalidades existentes foram preservadas; a principal mudança foi separar HTML, CSS e JavaScript em arquivos próprios.

## Estrutura

```text
Ficha-DnD-Organizada/
├── index.html
├── README.md
├── REVISAO.md
├── css/
│   └── style.css
└── js/
    ├── script.js
    ├── dados.js
    ├── ficha.js
    ├── notas.js
    ├── informacoes.js
    ├── lista.js
    └── classes.js
```

## Como abrir

1. Extraia a pasta `Ficha-DnD-Organizada` do ZIP.
2. Abra essa pasta no VS Code.
3. Abra `index.html` no navegador (ou use o servidor local que você já utiliza).
4. Não abra os arquivos CSS ou JS separadamente: o ponto de entrada do projeto é `index.html`.

## Atenção à ordem dos scripts

Os arquivos JavaScript são carregados no fim do `body`, nesta ordem: `script.js`, `dados.js`, `ficha.js`, `notas.js`, `informacoes.js`, `lista.js` e `classes.js`.

Eles compartilham funções e variáveis globais. Por isso, não mude a ordem nem transforme os scripts em módulos (`type="module"`) sem uma refatoração própria.

## Dependências

Não foram adicionados frameworks, bibliotecas ou dependências externas. O projeto continua usando HTML, CSS e JavaScript puro.

## Dados salvos

A ficha usa `localStorage` do navegador. Antes de substituir uma versão que você já usa, mantenha sua cópia de segurança. A organização dos arquivos não deveria apagar os dados do navegador, mas abrir o projeto em outra origem/endereço pode fazer o navegador tratar o armazenamento como separado.

## Exportação de códigos de personagem

A exportação de códigos agora escolhe automaticamente o menor entre os formatos compactados:
- `FDND2:` continua sendo aceito e usado quando gera um código menor.
- `FDND3:` armazena imagens como bytes durante a compressão, evitando o custo do Base64 dentro do JSON quando isso reduz o tamanho.
- `FDND1:` continua sendo aceito para compatibilidade com versões antigas e como alternativa em navegadores sem `CompressionStream`.

A importação mantém suporte a `FDND1:`, `FDND2:` e `FDND3:`. Imagens em formato `data:image/...;base64` são reconstruídas sem reprocessar ou redimensionar seus bytes. O formato novo não remove notas, campos ou mídias.
