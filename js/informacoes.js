// Formato: "Rótulo: texto" = ficha; "nível|A ou P|Nome|texto" = habilidade ativa ou passiva
const D = (nomes, linhas) => ({ nomes: nomes.split('/'), linhas: linhas.trim().split('\n') });
const BASE = {
    raca: [
        D('Draconato/Dragonborn', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 9 m (30 pés)
Resistências: ao tipo de dano do ancestral: ácido (negro, cobre), elétrico (azul, bronze), fogo (latão, ouro, vermelho), veneno (verde) ou frio (prata, branco)
Sentidos: visão no escuro 18 m
1|A|Sopro|Troca um ataque por cone de 4,5 m ou linha de 9 m. Salvaguarda de AGI (CD 8 + CON + Prof.). 1d10 (2d10 nv 5, 3d10 nv 11, 4d10 nv 17), metade se passar. Usos = Prof. por descanso longo
5|A|Voo Dracônico|Ação bônus: asas por 10 min, voo igual ao deslocamento. 1 vez por descanso longo`),
        D('Anão/Anã/Dwarf', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 9 m
Resistências: veneno; vantagem contra a condição Envenenado
Sentidos: visão no escuro 36 m
1|P|Tenacidade Anã|+1 PV máximo e +1 a cada nível
1|A|Especialização em Rochas|Ação bônus: sentido sísmico 18 m por 10 min sobre pedra. Usos = Prof. por descanso longo`),
        D('Elfo/Elfa/Elf', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Acostumado com: proficiência em Intuição, Percepção ou Sobrevivência
1|P|Ancestral Feérico|Vantagem contra a condição Enfeitiçado
1|P|Transe|Não precisa dormir; magia não o adormece; descanso longo em 4 horas
Linhagem: escolha Drow, Alto Elfo ou Elfo da Floresta (cada um tem a sua ficha)`),
        D('Drow/Elfo Negro/Dark Elf', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 36 m
Acostumado com: proficiência em Intuição, Percepção ou Sobrevivência
1|P|Ancestral Feérico|Vantagem contra a condição Enfeitiçado
1|P|Transe|Não precisa dormir; magia não o adormece; descanso longo em 4 horas
1|A|Linhagem Drow|Dancing Lights; Faerie Fire (nv 3); Darkness (nv 5)`),
        D('Alto Elfo/High Elf', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Acostumado com: proficiência em Intuição, Percepção ou Sobrevivência
1|P|Ancestral Feérico|Vantagem contra a condição Enfeitiçado
1|P|Transe|Não precisa dormir; magia não o adormece; descanso longo em 4 horas
1|A|Linhagem Alto Elfo|Prestidigitation; Detect Magic (nv 3); Misty Step (nv 5)`),
        D('Elfo da Floresta/Elfo Silvestre/Wood Elf', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 10,5 m
Sentidos: visão no escuro 18 m
Acostumado com: proficiência em Intuição, Percepção ou Sobrevivência
1|P|Ancestral Feérico|Vantagem contra a condição Enfeitiçado
1|P|Transe|Não precisa dormir; magia não o adormece; descanso longo em 4 horas
1|A|Linhagem Floresta|Druidcraft; Longstrider (nv 3); Pass without Trace (nv 5)`),
        D('Gnomo/Gnoma/Gnome', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Pequeno, deslocamento 9 m
Sentidos: visão no escuro 18 m
1|P|Astúcia Gnômica|Vantagem em salvaguardas de INT, SAB e CAR
Linhagem: escolha Gnomo da Floresta ou Gnomo das Rochas (cada um tem a sua ficha)`),
        D('Gnomo da Floresta/Forest Gnome', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Pequeno, deslocamento 9 m
Sentidos: visão no escuro 18 m
1|P|Astúcia Gnômica|Vantagem em salvaguardas de INT, SAB e CAR
1|A|Gnomo da Floresta|Minor Illusion; Speak with Animals grátis (usos = Prof.)`),
        D('Gnomo das Rochas/Rock Gnome', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Pequeno, deslocamento 9 m
Sentidos: visão no escuro 18 m
1|P|Astúcia Gnômica|Vantagem em salvaguardas de INT, SAB e CAR
1|A|Gnomo das Rochas|Mending e Prestidigitation; cria até 3 engenhocas (CA 5, 1 PV) por 8 h`),
        D('Golias/Goliath', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 10,5 m
1|P|Porte Poderoso|Vantagem para escapar de Agarrado; carrega como um tamanho maior
1|A|Ancestral Gigante (escolha 1)|Usos = Prof. por descanso longo. Nuvem: teleporte 9 m. Fogo: +1d10 de fogo. Gelo: +1d6 de frio e -3 m no alvo. Colina: derruba alvo Grande ou menor. Pedra: reação, reduz dano em 1d12 + CON. Tempestade: reação, 1d8 trovejante em quem o feriu (18 m)
5|A|Forma Grande|Ação bônus por 10 min: tamanho Grande, vantagem em testes de FOR, +3 m. 1 vez por descanso longo`),
        D('Halfling/Pequenino', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Pequeno, deslocamento 9 m
1|P|Corajoso|Vantagem contra a condição Amedrontado
1|P|Agilidade Halfling|Atravessa o espaço de criaturas maiores
1|P|Sorte|Ao tirar 1 em teste com d20, rola de novo e usa o novo valor
1|A|Furtividade Natural|Pode se esconder atrás de criatura um tamanho maior`),
        D('Humano/Humana/Human', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio ou Pequeno, deslocamento 9 m
Acostumado com: 1 perícia à escolha e 1 talento de origem
1|P|Engenhoso|Ganha Inspiração Heroica a cada descanso longo`),
        D('Orc/Orque', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 36 m
1|A|Surto de Adrenalina|Disparada como ação bônus e PV temporários = Prof. Usos = Prof. por descanso curto ou longo
1|P|Resistência Implacável|Ao cair a 0 PV sem morrer, fica com 1 PV. 1 vez por descanso longo`),
        D('Tiefling/Tiferino/Tiferina', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio ou Pequeno, deslocamento 9 m
Sentidos: visão no escuro 18 m
1|A|Presença Sobrenatural|Truque Thaumaturgy
Linhagem: escolha Abissal, Ctônico ou Infernal (cada um tem a sua ficha)`),
        D('Tiefling Abissal/Tiferino Abissal/Abyssal Tiefling', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio ou Pequeno, deslocamento 9 m
Resistências: veneno
Sentidos: visão no escuro 18 m
1|A|Presença Sobrenatural|Truque Thaumaturgy
1|A|Legado Abissal|Poison Spray; Ray of Sickness (nv 3); Hold Person (nv 5)`),
        D('Tiefling Ctônico/Tiferino Ctônico/Chthonic Tiefling', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio ou Pequeno, deslocamento 9 m
Resistências: necrótico
Sentidos: visão no escuro 18 m
1|A|Presença Sobrenatural|Truque Thaumaturgy
1|A|Legado Ctônico|Chill Touch; False Life (nv 3); Ray of Enfeeblement (nv 5)`),
        D('Tiefling Infernal/Tiferino Infernal/Infernal Tiefling', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio ou Pequeno, deslocamento 9 m
Resistências: fogo
Sentidos: visão no escuro 18 m
1|A|Presença Sobrenatural|Truque Thaumaturgy
1|A|Legado Infernal|Fire Bolt; Hellish Rebuke (nv 3); Darkness (nv 5)`)
    ],
    antecedente: [
        D('Acólito/Acolyte', `
Atributos: INT, SAB, CAR (+2 em um e +1 em outro, ou +1 nos três; máx. 20)
Perícias: Intuição e Religião
Ferramentas: suprimentos de calígrafo
Talento: Iniciado em Magia (Clérigo)`),
        D('Criminoso/Criminosa/Criminal', `
Atributos: AGI, CON, INT (+2 em um e +1 em outro, ou +1 nos três; máx. 20)
Perícias: Prestidigitação e Furtividade
Ferramentas: ferramentas de ladrão
Talento: Alerta`),
        D('Sábio/Sábia/Sage', `
Atributos: CON, INT, SAB (+2 em um e +1 em outro, ou +1 nos três; máx. 20)
Perícias: Arcanismo e História
Ferramentas: suprimentos de calígrafo
Talento: Iniciado em Magia (Mago)`),
        D('Soldado/Soldier', `
Atributos: FOR, AGI, CON (+2 em um e +1 em outro, ou +1 nos três; máx. 20)
Perícias: Atletismo e Intimidação
Ferramentas: um jogo à escolha
Talento: Atacante Selvagem`)
    ],
    talento: [
        D('Alerta/Alert', `
Tipo: origem
1|P|Iniciativa treinada|Soma Prof. na iniciativa
1|A|Troca de Iniciativa|Troca sua iniciativa com um aliado voluntário`),
        D('Iniciado em Magia/Magic Initiate', `
Tipo: origem (pode repetir com outra lista)
Atributo de magia: INT, SAB ou CAR
1|A|Magias|2 truques e 1 magia de 1º círculo de Clérigo, Druida ou Mago; a de 1º círculo sai 1 vez grátis por descanso longo`),
        D('Atacante Selvagem/Savage Attacker', `
Tipo: origem
1|A|Golpe Selvagem|1 vez por turno, rola o dano da arma duas vezes e escolhe`),
        D('Habilidoso/Perito/Skilled', `
Tipo: origem (pode repetir)
Acostumado com: 3 perícias ou ferramentas à escolha`),
        D('Aumento no Valor de Atributo/Aumento de Atributo/Ability Score Improvement', `
Tipo: geral, nível 4+
Atributos: +2 em um ou +1 em dois (máx. 20)`),
        D('Agarrador/Grappler', `
Tipo: geral, nível 4+, FOR ou AGI 13+
Atributos: +1 FOR ou AGI
1|A|Socar e Agarrar|1 vez por turno, o ataque desarmado causa dano e agarra
1|P|Vantagem|Vantagem em ataques contra quem você agarrou
1|P|Lutador Rápido|Move sem custo extra o agarrado do seu tamanho ou menor`),
        D('Arquearia/Arquearismo/Archery', `
Tipo: estilo de luta
1|P|Pontaria|+2 em ataques com armas à distância`),
        D('Defesa/Defense', `
Tipo: estilo de luta
1|P|Proteção|+1 na CA usando armadura`),
        D('Combate com Armas Grandes/Great Weapon Fighting', `
Tipo: estilo de luta
1|P|Golpe pesado|Com arma em duas mãos, 1 ou 2 no dado de dano conta como 3`),
        D('Combate com Duas Armas/Two-Weapon Fighting', `
Tipo: estilo de luta
1|P|Segundo golpe|Soma o modificador no dano do ataque extra de arma Leve`),
        D('Dádiva da Proeza em Combate/Boon of Combat Prowess', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|A|Mira Incomparável|Transforma um erro em acerto; volta no seu próximo turno`),
        D('Dádiva da Viagem Dimensional/Boon of Dimensional Travel', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|A|Passos Cintilantes|Após Atacar ou usar Magia, teleporta 9 m`),
        D('Dádiva do Destino/Boon of Fate', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|A|Alterar Destino|Soma ou subtrai 2d4 em um d20 a até 18 m; recarrega na iniciativa ou descanso`),
        D('Dádiva da Ofensiva Irresistível/Boon of Irresistible Offense', `
Tipo: dádiva épica, nível 19+
Atributos: +1 FOR ou AGI (máx. 30)
1|P|Superar Defesas|Dano concussivo, perfurante e cortante ignora resistência
1|P|Golpe Esmagador|Com 20 no ataque, dano extra igual ao atributo aumentado`),
        D('Dádiva do Espírito Noturno/Boon of the Night Spirit', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
Resistências: na penumbra ou escuridão, todos os danos exceto psíquico e radiante
1|A|Fundir-se às Sombras|Ação bônus: Invisível na penumbra até agir`),
        D('Dádiva da Recordação de Magia/Boon of Spell Recall', `
Tipo: dádiva épica, nível 19+, com Conjuração
Atributos: +1 INT, SAB ou CAR (máx. 30)
1|P|Conjuração livre|Ao usar espaço de 1º a 4º, role 1d4; se igualar o círculo, não gasta`),
        D('Dádiva da Visão Verdadeira/Boon of Truesight', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|P|Visão Verdadeira|Alcance de 18 m`)
    ],
    classe: [
        D('Bárbaro/Bárbara/Barbarian', `
Atributo principal: FOR
Dado de vida: d12
Salvaguardas: FOR e CON
Perícias (2): Adestrar Animais, Atletismo, Intimidação, Natureza, Percepção, Sobrevivência
Acostumado com: armas simples e marciais; armaduras leves, médias e escudos
Resistências: em Fúria, concussivo, perfurante e cortante
1|A|Fúria|2 usos (3 nv 3, 4 nv 6, 5 nv 12, 6 nv 17), dano +2 (+3 nv 9, +4 nv 16)
1|P|Defesa sem Armadura|CA 10 + AGI + CON
1|P|Maestria em Armas|2 armas (3 nv 4, 4 nv 10)
2|P|Sentido de Perigo|Vantagem em salvaguardas de AGI
2|A|Ataque Descuidado|Vantagem nos ataques de FOR, e inimigos ganham vantagem contra você
3|P|Conhecimento Primitivo|+1 perícia; em Fúria usa FOR em algumas perícias
3|A|Frenesi (Berserker)|Dano extra em d6 no primeiro acerto com Ataque Descuidado
5|P|Ataque Extra|2 ataques
5|P|Movimento Rápido|+3 m sem armadura pesada
6|P|Fúria Irracional (Berserker)|Imune a Enfeitiçado e Amedrontado em Fúria
7|P|Instinto Feral|Vantagem na iniciativa
7|A|Bote Instintivo|Move metade do deslocamento ao entrar em Fúria
9|A|Golpe Brutal|Abre mão da vantagem por +1d10 e empurrão ou lentidão
10|A|Retaliação (Berserker)|Reação: ataca quem o feriu a 1,5 m
11|P|Fúria Implacável|A 0 PV em Fúria, CD 10 de CON para voltar
13|P|Golpe Brutal Aprimorado|Novos efeitos
14|A|Presença Intimidadora (Berserker)|Ação bônus: amedronta em 9 m
15|P|Fúria Persistente|Dura 10 min; recupera usos na iniciativa 1 vez
17|P|Golpe Brutal Superior|2d10 e dois efeitos
18|P|Força Indomável|Teste de FOR nunca menor que o valor de FOR
20|P|Campeão Primitivo|+4 FOR e CON (máx. 25)`),
        D('Bardo/Barda/Bard', `
Atributo principal: CAR
Dado de vida: d8
Salvaguardas: AGI e CAR
Perícias: 3 quaisquer
Acostumado com: armas simples, armadura leve, 3 instrumentos
1|A|Inspiração de Bardo|Ação bônus: dá d6 (d8 nv 5, d10 nv 10, d12 nv 15). Usos = CAR
1|A|Conjuração|Magias com CAR
2|P|Especialização|2 perícias (+2 no nv 9)
2|P|Pau pra Toda Obra|Meia Prof. em perícias sem proficiência
3|P|Proficiências Bônus (Conhecimento)|+3 perícias
3|A|Palavras Cortantes (Conhecimento)|Reação: subtrai a Inspiração de uma rolagem
5|P|Fonte de Inspiração|Inspiração volta em descanso curto
6|P|Descobertas Mágicas (Conhecimento)|2 magias de outras listas
7|A|Contra-encanto|Reação: repete salvaguarda contra Enfeitiçado ou Amedrontado
10|P|Segredos Mágicos|Magias de Bardo, Clérigo, Druida e Mago
14|A|Perícia Inigualável (Conhecimento)|Soma Inspiração a um teste ou ataque falho
18|P|Inspiração Superior|Na iniciativa, volta a ter 2 usos
20|P|Palavras da Criação|Power Word Heal e Power Word Kill`),
        D('Bruxo/Bruxa/Warlock', `
Atributo principal: CAR
Dado de vida: d8
Salvaguardas: SAB e CAR
Perícias (2): Arcanismo, Enganação, História, Intimidação, Investigação, Natureza, Religião
Acostumado com: armas simples, armadura leve
1|A|Magia de Pacto|Magias com CAR
1|P|Invocações Místicas|Poderes à escolha; aumentam com o nível
2|A|Astúcia Mágica|Rito de 1 min recupera metade dos espaços, 1 vez por descanso longo
3|P|Bênção do Obscuro (Ínfero)|PV temporários = CAR + nível ao derrubar inimigo
3|P|Magias do Patrono (Ínfero)|Sempre preparadas
6|A|Sorte do Obscuro (Ínfero)|+1d10 em teste ou salvaguarda; usos = CAR
9|A|Contatar Patrono|Contact Other Plane grátis
10|P|Resiliência Ínfera (Ínfero)|Resistência a um dano (exceto energético), troca no descanso
11|A|Arcana Mística|Magia grátis de 6º círculo (7º nv 13, 8º nv 15, 9º nv 17)
14|A|Lançar no Inferno (Ínfero)|8d10 psíquico e Incapacitado; salvaguarda de CAR
20|P|Mestre Místico|Astúcia Mágica recupera todos os espaços`),
        D('Clérigo/Clériga/Cleric', `
Atributo principal: SAB
Dado de vida: d8
Salvaguardas: SAB e CAR
Perícias (2): História, Intuição, Medicina, Persuasão, Religião
Acostumado com: armas simples; armaduras leves, médias e escudos
1|A|Conjuração|Magias com SAB
1|P|Ordem Divina|Protetor (armas marciais, armadura pesada) ou Taumaturgo (+1 truque, bônus em Arcanismo e Religião)
2|A|Canalizar Divindade|2 usos (3 nv 6, 4 nv 18): Centelha Divina cura ou fere 1d8 + SAB; Expulsar Mortos-Vivos
3|P|Discípulo da Vida (Vida)|Cura extra 2 + círculo
3|P|Magias de Domínio (Vida)|Sempre preparadas
3|A|Preservar a Vida (Vida)|Divide cura de 5x nível entre feridos, até metade dos PV
5|P|Queimar Mortos-Vivos|Expulsar causa dano radiante
6|P|Curandeiro Abençoado (Vida)|Cura a si ao curar outros
7|P|Golpes Abençoados|+1d8 na arma ou SAB no truque
10|A|Intervenção Divina|Magia até 5º círculo sem espaço, 1 vez por descanso longo
14|P|Golpes Aprimorados|2d8, ou PV temporários nos truques
17|P|Cura Suprema (Vida)|Dados de cura no máximo
20|A|Intervenção Maior|Pode conjurar Wish`),
        D('Druida/Druid', `
Atributo principal: SAB
Dado de vida: d8
Salvaguardas: INT e SAB
Perícias (2): Arcanismo, Adestrar Animais, Intuição, Medicina, Natureza, Percepção, Religião, Sobrevivência
Acostumado com: armas simples, armadura leve, escudos, kit de herbalismo
Resistências: nível 10, pela terra: fogo, frio, elétrico ou veneno
1|A|Conjuração|Magias com SAB
1|P|Druídico|Idioma secreto; Speak with Animals preparada
1|P|Ordem Primal|Mago (+1 truque) ou Protetor (armas marciais, armadura média)
2|A|Forma Selvagem|Ação bônus: vira fera. 2 usos (3 nv 6, 4 nv 17)
2|A|Companheiro Selvagem|Find Familiar usando espaço ou Forma Selvagem
3|P|Magias do Círculo (Terra)|Conforme a terra escolhida
3|A|Auxílio da Terra (Terra)|2d6 necrótico em área e 2d6 de cura (3d6 nv 10, 4d6 nv 14)
5|A|Ressurgimento Selvagem|Troca espaço de magia por Forma Selvagem e vice-versa
6|P|Recuperação Natural (Terra)|Recupera espaços no descanso curto
7|P|Fúria Elemental|SAB nos truques ou +1d8 elemental
10|P|Proteção da Natureza (Terra)|Imune a Envenenado e resistência da terra
14|A|Santuário Natural (Terra)|Árvores espectrais dão cobertura
15|P|Fúria Aprimorada|2d8 ou maior alcance
18|P|Magias Bestiais|Conjura em forma de fera
20|P|Arquidruida|Recupera Forma Selvagem; envelhece devagar`),
        D('Feiticeiro/Feiticeira/Sorcerer', `
Atributo principal: CAR
Dado de vida: d6
Salvaguardas: CON e CAR
Perícias (2): Arcanismo, Enganação, Intuição, Intimidação, Persuasão, Religião
Acostumado com: armas simples, sem armadura
Resistências: nível 6 (Dracônico), um tipo de dano escolhido
1|A|Conjuração|Magias com CAR
1|A|Feitiçaria Inata|1 min: +1 na CD e vantagem em ataques mágicos; 2 usos
2|A|Fonte de Magia|Pontos de feitiçaria trocados por espaços
2|A|Metamagia|Modifica magias gastando pontos (mais no nv 10 e 17)
3|P|Resiliência Dracônica (Dracônico)|+PV e CA 10 + AGI + CAR sem armadura
5|P|Restauração|Recupera pontos no descanso curto, 1 vez por descanso longo
6|P|Afinidade Elemental (Dracônico)|Resistência e soma CAR ao dano
7|A|Feitiçaria Encarnada|Reativa Feitiçaria Inata com pontos; 2 metamagias
14|A|Asas de Dragão (Dracônico)|Voo 18 m por 1 h
18|A|Companheiro Dracônico (Dracônico)|Summon Dragon 1 vez grátis
20|P|Apoteose Arcana|1 metamagia grátis por turno na Feitiçaria Inata`),
        D('Guerreiro/Guerreira/Fighter', `
Atributo principal: FOR ou AGI
Dado de vida: d10
Salvaguardas: FOR e CON
Perícias (2): Acrobacia, Adestrar Animais, Atletismo, História, Intuição, Intimidação, Persuasão, Percepção, Sobrevivência
Acostumado com: armas simples e marciais; todas as armaduras e escudos
1|P|Estilo de Luta|Um talento de estilo
1|A|Retomar o Fôlego|Ação bônus: cura 1d10 + nível; 2 usos (3 nv 4, 4 nv 10)
1|P|Maestria em Armas|3 armas (até 6)
2|A|Surto de Ação|Uma ação extra por descanso (2 usos nv 17)
2|A|Mente Tática|Gasta Fôlego para somar 1d10 em teste falho
3|P|Crítico Aprimorado (Campeão)|Crítico em 19–20
3|P|Atleta Notável (Campeão)|Vantagem em iniciativa e Atletismo
5|P|Ataque Extra|2 ataques (3 nv 11, 4 nv 20)
5|P|Passo Tático|Move ao usar o Fôlego
7|P|Estilo Adicional (Campeão)|Outro estilo de luta
9|A|Indomável|Repete salvaguarda somando o nível
9|A|Mestre Tático|Troca a maestria da arma
10|P|Guerreiro Heroico (Campeão)|Inspiração Heroica em combate
13|P|Ataques Estudados|Após errar, vantagem no próximo
15|P|Crítico Superior (Campeão)|Crítico em 18–20
18|P|Sobrevivente (Campeão)|Cura quando ferido e melhor contra a morte`),
        D('Ladino/Ladina/Rogue', `
Atributo principal: AGI
Dado de vida: d8
Salvaguardas: AGI e INT
Perícias (4): Acrobacia, Atletismo, Enganação, Intuição, Intimidação, Investigação, Percepção, Persuasão, Prestidigitação, Furtividade
Acostumado com: armas simples e marciais Leves ou Acuidade; armadura leve; ferramentas de ladrão
1|P|Especialização|2 perícias (+2 no nv 6)
1|A|Ataque Furtivo|+1d6, sobe até 10d6; precisa de vantagem ou aliado junto
1|P|Gíria de Ladrão|Linguagem secreta e +1 idioma
1|P|Maestria em Armas|2 armas
2|A|Ação Ardilosa|Ação bônus: Disparada, Desengajar ou Esconder
3|A|Mira Firme|Ação bônus: vantagem, sem se mover
3|A|Mãos Rápidas (Ladrão)|Furto e uso de objetos como ação bônus
3|P|Andarilho de Telhados (Ladrão)|Escalada e salto melhores
5|A|Golpe Astuto|Troca dados do furtivo por efeitos
5|A|Esquiva Sobrenatural|Reação: metade do dano
7|P|Evasão|Salvaguarda de AGI: nenhum ou metade do dano
7|P|Talento Confiável|Em teste proficiente, mínimo 10 no d20
9|A|Furtividade Suprema (Ladrão)|Ataca sem se revelar
11|P|Golpe Astuto Aprimorado|2 efeitos
13|P|Usar Item Mágico (Ladrão)|4 sintonizações
14|A|Golpes Desonestos|Atordoar, nocautear ou cegar
15|P|Mente Escorregadia|Proficiência em salvaguardas de SAB e CAR
17|P|Reflexos de Ladrão (Ladrão)|2 turnos na primeira rodada
18|P|Elusivo|Ninguém tem vantagem contra você
20|A|Golpe de Sorte|Transforma falha em 20`),
        D('Mago/Maga/Wizard', `
Atributo principal: INT
Dado de vida: d6
Salvaguardas: INT e SAB
Perícias (2): Arcanismo, História, Intuição, Investigação, Medicina, Natureza, Religião
Acostumado com: armas simples, sem armadura
1|A|Conjuração|Magias com INT, usando grimório
1|P|Adepto Ritual|Rituais do grimório sem preparar
1|A|Recuperação Arcana|Recupera espaços no descanso curto
2|P|Erudito|Especialização em uma perícia
3|P|Sábio da Evocação (Evocador)|Magias de evocação grátis no grimório
3|P|Truque Potente (Evocador)|Truque causa metade mesmo se falhar
5|A|Memorizar Magia|Troca 1 magia no descanso curto
6|P|Esculpir Magias (Evocador)|Protege aliados das suas evocações
10|P|Evocação Potencializada (Evocador)|Soma INT ao dano
14|A|Sobrecarga (Evocador)|Dano máximo; repetir fere você
18|P|Domínio de Magia|Uma de 1º e uma de 2º à vontade
20|A|Magias Assinatura|Duas de 3º grátis por descanso`),
        D('Monge/Monja/Monk', `
Atributo principal: AGI e SAB
Dado de vida: d8
Salvaguardas: FOR e AGI
Perícias (2): Acrobacia, Atletismo, História, Intuição, Religião, Furtividade
Acostumado com: armas simples e marciais Leves; 1 ferramenta ou instrumento
Resistências: nível 18, ao ativar Defesa Superior, todos exceto energético
1|A|Artes Marciais|d6 (d8 nv 5, d10 nv 11, d12 nv 17), golpe extra, usa AGI
1|P|Defesa sem Armadura|CA 10 + AGI + SAB
2|A|Foco do Monge|Pontos: Rajada de Golpes, Defesa Paciente, Passo do Vento
2|P|Movimento sem Armadura|+3 m, até +9 m
2|A|Metabolismo Incomum|Na iniciativa recupera foco e PV
3|A|Defletir Ataques|Reação: reduz 1d10 + AGI + nível
3|A|Técnica da Mão Espalmada (Mão Aberta)|Rajada empurra, derruba ou desorienta
4|A|Queda Lenta|Reduz dano de queda em 5x nível
5|P|Ataque Extra|2 ataques
5|A|Golpe Atordoante|1 ponto, salvaguarda de CON
6|P|Golpes Potencializados|Pode causar dano energético
6|A|Integridade do Corpo (Mão Aberta)|Cura a si
7|P|Evasão|Nenhum ou metade do dano
9|P|Movimento Acrobático|Corre em paredes e líquidos
10|P|Foco Elevado e Autorrestauração|Melhora o foco; encerra condições
11|A|Passo Veloz (Mão Aberta)|Passo do Vento após outra ação bônus
13|P|Defletir Energia|Defletir vale para qualquer dano
14|P|Sobrevivente Disciplinado|Proficiência em todas as salvaguardas
15|P|Foco Perfeito|Recupera foco na iniciativa
17|A|Palma Vibrante (Mão Aberta)|10d12 energético
18|A|Defesa Superior|3 pontos: resistência por 1 min
20|P|Corpo e Mente|+4 AGI e SAB (máx. 25)`),
        D('Paladino/Paladina/Paladin', `
Atributo principal: FOR e CAR
Dado de vida: d10
Salvaguardas: SAB e CAR
Perícias (2): Atletismo, Intuição, Intimidação, Medicina, Persuasão, Religião
Acostumado com: armas simples e marciais; todas as armaduras e escudos
1|A|Mãos Consagradas|Reserva de cura 5x nível; 5 pontos curam veneno
1|A|Conjuração|Magias com CAR
1|P|Maestria em Armas|2 armas
2|P|Estilo de Luta|Talento de estilo ou 2 truques de Clérigo
2|A|Destruição do Paladino|Divine Smite, 1 vez grátis
3|A|Canalizar Divindade|Sentido Divino; 2 usos (3 nv 11)
3|A|Arma Sagrada (Devoção)|Soma CAR nos ataques por 10 min
5|P|Ataque Extra|2 ataques
5|A|Montaria Fiel|Find Steed, 1 vez grátis
6|P|Aura de Proteção|Aliados somam CAR nas salvaguardas (3 m)
7|P|Aura de Devoção (Devoção)|Aliados imunes a Enfeitiçado
9|A|Repelir Inimigos|Amedronta alvos
10|P|Aura de Coragem|Imunidade a Amedrontado
11|P|Golpes Radiantes|+1d8 radiante corpo a corpo
14|A|Toque Restaurador|Cura condições
15|P|Destruição Protetora (Devoção)|Cobertura após Smite
18|P|Aura Expandida|9 m
20|A|Halo Sagrado (Devoção)|10 min: dano radiante e proteção`),
        D('Patrulheiro/Patrulheira/Guardião/Guardiã/Ranger', `
Atributo principal: AGI e SAB
Dado de vida: d10
Salvaguardas: FOR e AGI
Perícias (3): Adestrar Animais, Atletismo, Intuição, Investigação, Natureza, Percepção, Furtividade, Sobrevivência
Acostumado com: armas simples e marciais; armaduras leves, médias e escudos
1|A|Conjuração|Magias com SAB
1|A|Inimigo Favorito|Hunter's Mark grátis, 2 usos (até 6)
1|P|Maestria em Armas|2 armas
2|P|Explorador Hábil|Especialização em 1 perícia e 2 idiomas
2|P|Estilo de Luta|Talento de estilo ou 2 truques de Druida
3|P|Saber do Caçador (Caçador)|Vê imunidades e resistências do alvo marcado
3|P|Presa do Caçador (Caçador)|+1d8 em ferido ou ataque extra
5|P|Ataque Extra|2 ataques
6|P|Andarilho|+3 m, escalada e natação
7|P|Táticas Defensivas (Caçador)|Escapa da horda ou resiste a múltiplos ataques
9|P|Especialização|+2 perícias
10|A|Incansável|PV temporários 1d8 + SAB; reduz exaustão
11|P|Presa Superior (Caçador)|Marca atinge segundo alvo
13|P|Caçador Implacável|Dano não quebra concentração da marca
14|A|Véu da Natureza|Invisível, usos = SAB
15|A|Defesa Superior (Caçador)|Reação: resistência ao dano
17|P|Caçador Preciso|Vantagem contra o marcado
18|P|Sentidos Selvagens|Percepção às cegas 9 m
20|P|Matador de Inimigos|Dano da marca vira d10`)
    ]
};
BASE.antecedente.push(D('Artesão/Artesã/Artisan', `
Atributos: FOR, AGI, INT (+2 em um e +1 em outro, ou +1 nos três; máx. 20)
Perícias: Investigação e Persuasão
Ferramentas: um tipo de ferramenta de artesão
Talento: Artífice`), D('Charlatão/Charlatã/Charlatan', `
Atributos: AGI, CON, CAR (+2/+1 ou +1 nos três; máx. 20)
Perícias: Enganação e Prestidigitação
Ferramentas: kit de falsificação
Talento: Habilidoso`), D('Artista/Entertainer', `
Atributos: FOR, AGI, CAR (+2/+1 ou +1 nos três; máx. 20)
Perícias: Acrobacia e Atuação
Ferramentas: um instrumento musical
Talento: Músico`), D('Fazendeiro/Fazendeira/Farmer', `
Atributos: FOR, CON, SAB (+2/+1 ou +1 nos três; máx. 20)
Perícias: Adestrar Animais e Natureza
Ferramentas: ferramentas de carpinteiro
Talento: Vigoroso`), D('Guarda/Guard', `
Atributos: FOR, INT, SAB (+2/+1 ou +1 nos três; máx. 20)
Perícias: Atletismo e Percepção
Ferramentas: um jogo à escolha
Talento: Alerta`), D('Guia/Guide', `
Atributos: AGI, CON, SAB (+2/+1 ou +1 nos três; máx. 20)
Perícias: Furtividade e Sobrevivência
Ferramentas: ferramentas de cartógrafo
Talento: Iniciado em Magia (Druida)`), D('Eremita/Hermit', `
Atributos: CON, SAB, CAR (+2/+1 ou +1 nos três; máx. 20)
Perícias: Medicina e Religião
Ferramentas: kit de herbalismo
Talento: Curandeiro
Vida: passou anos isolado (retiro, meditação ou estudo) em busca de conhecimento
1|P|Descoberta (2014)|Seu isolamento revelou uma verdade única e poderosa (evento, relíquia ou conhecimento), combinada com o Mestre`), D('Mercador/Merchant', `
Atributos: CON, INT, CAR (+2/+1 ou +1 nos três; máx. 20)
Perícias: Adestrar Animais e Persuasão
Ferramentas: ferramentas de navegador
Talento: Sortudo`), D('Nobre/Noble', `
Atributos: FOR, INT, CAR (+2/+1 ou +1 nos três; máx. 20)
Perícias: História e Persuasão
Ferramentas: um jogo à escolha
Talento: Habilidoso`), D('Marinheiro/Sailor', `
Atributos: FOR, AGI, SAB (+2/+1 ou +1 nos três; máx. 20)
Perícias: Acrobacia e Percepção
Ferramentas: ferramentas de navegador
Talento: Brigão de Taverna`), D('Escriba/Scribe', `
Atributos: AGI, INT, SAB (+2/+1 ou +1 nos três; máx. 20)
Perícias: Investigação e Percepção
Ferramentas: suprimentos de calígrafo
Talento: Habilidoso`), D('Viajante/Wayfarer', `
Atributos: AGI, SAB, CAR (+2/+1 ou +1 nos três; máx. 20)
Perícias: Intuição e Furtividade
Ferramentas: ferramentas de ladrão
Talento: Sortudo`));
BASE.talento.push(D('Artífice/Crafter', `
Tipo: origem
1|P|Ferramentas|Proficiência em 3 ferramentas de artesão; desconto de 20% em itens não mágicos`), D('Curandeiro/Healer', `
Tipo: origem
1|A|Batalhão de Socorro|Usa um kit de curandeiro: cura 1d6 + 4 + nível do alvo em PV`), D('Sortudo/Lucky', `
Tipo: origem
1|A|Pontos de Sorte|Prof. pontos por descanso longo: vantagem em um d20 ou desvantagem no ataque contra você`), D('Músico/Musician', `
Tipo: origem
1|A|Canção de Encorajamento|Após descanso, dá Inspiração Heroica a aliados (Prof.) com um instrumento`), D('Brigão de Taverna/Tavern Brawler', `
Tipo: origem
1|P|Briga|Ataque desarmado d4, empurra 1,5 m ao acertar; re-rola 1 no dano`), D('Vigoroso/Tough', `
Tipo: origem
1|P|Vigor|PV máximo +2 por nível`), D('Atleta/Athlete', `
Tipo: geral, nível 4+
1|P|Escalada e Salto|Escala sem custo extra; levantar-se custa só 1,5 m`), D('Resiliente/Resilient', `
Tipo: geral, nível 4+
1|P|Salvaguarda|+1 em um atributo e proficiência na salvaguarda dele`), D('Duelista Defensivo/Defensive Duelist', `
Tipo: geral, nível 4+, AGI 13+
1|A|Aparar|Reação: soma Prof. à CA contra um ataque corpo a corpo`), D('Mestre em Armas Grandes/Great Weapon Master', `
Tipo: geral, nível 4+, FOR 13+
1|P|Golpe Devastador|Dano extra = Prof. com arma pesada; ataque extra ao abater ou crítico`), D('Atirador Preciso/Sharpshooter', `
Tipo: geral, nível 4+, AGI 13+
1|P|Tiro Certeiro|Ignora cobertura parcial; sem desvantagem a longa distância`), D('Mestre de Escudo/Shield Master', `
Tipo: geral, nível 4+
1|A|Empurrão|Empurra com o escudo; reação para salvaguarda de AGI`), D('Sentinela/Sentinel', `
Tipo: geral, nível 4+, FOR ou AGI 13+
1|P|Guardião|Ataque de oportunidade para quem ataca aliado; acerto zera deslocamento`), D('Mestre de Armas de Haste/Polearm Master', `
Tipo: geral, nível 4+, FOR ou AGI 13+
1|A|Golpe com a Haste|Ataque bônus d4 e oportunidade ao entrar no alcance`), D('Observador/Observant', `
Tipo: geral, nível 4+
1|P|Atenção|+1 INT ou SAB; proficiência em Intuição, Investigação ou Percepção`), D('Líder Inspirador/Inspiring Leader', `
Tipo: geral, nível 4+, SAB ou CAR 13+
1|A|Discurso|PV temporários = nível + modificador a até 6 criaturas`), D('Conjurador Ritual/Ritual Caster', `
Tipo: geral, nível 4+
1|A|Rituais|Aprende rituais de uma lista; conjura sem gastar espaço`), D('Durável/Durable', `
Tipo: geral, nível 4+
1|P|Cura Extra|+1 CON; dados de vida curam no mínimo 2 × mod. CON`));
BASE.raca.push(D('Aasimar', `
Atributos: em 2024 a raça não dá bônus; eles vêm do antecedente (+2 e +1, ou +1 em três)
Idiomas: Comum e +2
Corpo: Médio ou Pequeno, deslocamento 9 m
Resistências: necrótico e radiante
Sentidos: visão no escuro 18 m
1|A|Mãos Curativas|Ação de Magia: toque cura Prof. d4, 1 vez por descanso longo
1|A|Portador da Luz|Truque Light, usando CAR
3|A|Revelação Celestial|Ação bônus por 1 min, 1 vez por descanso longo; 1 vez por turno causa dano extra = Prof. Escolha: Asas (voo igual ao deslocamento), Radiância (luz que fere quem está perto) ou Manto Necrótico (amedronta)`));
// Raças de outros livros (regras de 2014). "Fonte" aparece no título da ficha.
const R = (nomes, fonte, linhas) => Object.assign(D(nomes, linhas), { fonte });
const ESCOLHA = 'Atributos: à escolha: +2 em um e +1 em outro, ou +1 em três diferentes';
BASE.raca.push(R('Firbolg', 'Volo', `
Atributos: +2 SAB e +1 FOR
Corpo: Médio, deslocamento 9 m
Idiomas: Comum, Élfico e Gigante
1|A|Magia Firbolg|Detect Magic e Disguise Self (pode parecer até 90 cm mais baixo), 1 vez cada por descanso curto ou longo, usando SAB
1|A|Passo Oculto|Ação bônus: invisível até o início do próximo turno ou até atacar, causar dano ou forçar salvaguarda. 1 vez por descanso curto ou longo
1|P|Porte Poderoso|Conta como um tamanho maior para carregar, empurrar e arrastar
1|P|Fala de Fera e Folha|Bestas e plantas entendem você; vantagem em testes de CAR para influenciá-las`), R('Tabaxi', 'Volo', `
Atributos: +2 AGI e +1 CAR
Corpo: Médio, deslocamento 9 m, escalada 6 m
Sentidos: visão no escuro 18 m
Acostumado com: Percepção e Furtividade
Idiomas: Comum e +1
1|A|Agilidade Felina|Dobra o deslocamento até o fim do turno. Recarrega após um turno sem se mover
1|P|Garras|Ataque desarmado 1d4 + FOR cortante`), R('Kenku', 'Volo', `
Atributos: +2 AGI e +1 SAB
Corpo: Médio, deslocamento 9 m
Acostumado com: 2 entre Acrobacia, Enganação, Furtividade e Prestidigitação
Idiomas: entende Comum e Auran; só fala por imitação
1|P|Falsificação Especializada|Vantagem para criar falsificações e cópias
1|P|Imitação|Copia sons e vozes ouvidos; perceber exige Intuição contra sua Enganação`), R('Tritão/Triton', 'Volo', `
Atributos: +1 FOR, +1 CON e +1 CAR
Corpo: Médio, deslocamento 9 m, natação 9 m
Resistências: frio
Idiomas: Comum e Primordial
1|P|Anfíbio|Respira ar e água
1|A|Controlar Ar e Água|Fog Cloud; Gust of Wind (nv 3); Wall of Water (nv 5). 1 vez cada por descanso longo, usando CAR
1|P|Emissário do Mar|Comunica ideias simples a bestas que respiram água
1|P|Guardião das Profundezas|Ignora as desvantagens de águas profundas`), R('Tortle', 'Tortle Package', `
Atributos: +2 FOR e +1 SAB
Corpo: Médio, deslocamento 9 m
Acostumado com: Sobrevivência
Idiomas: Comum e Aquan
1|P|Armadura Natural|CA 17, sem somar AGI; não usa armadura (escudo vale)
1|P|Garras|Ataque desarmado 1d4 + FOR cortante
1|P|Prender o Fôlego|Até 1 hora
1|A|Defesa do Casco|Ação: recolhe-se. +4 CA e vantagem em salvaguardas de FOR e CON; fica caído, deslocamento 0, desvantagem em salvaguardas de AGI e sem reações`), R('Homem-Lagarto/Lizardfolk', 'Volo', `
Atributos: +2 CON e +1 SAB
Corpo: Médio, deslocamento 9 m, natação 9 m
Acostumado com: 2 entre Adestrar animais, Natureza, Percepção, Furtividade e Sobrevivência
Idiomas: Comum e Dracônico
1|P|Mordida|Ataque desarmado 1d6 + FOR perfurante
1|P|Armadura Natural|CA 13 + AGI sem armadura
1|P|Prender o Fôlego|Até 15 minutos
1|A|Artesão Astuto|Em um descanso curto, faz armas e escudo com ossos e couro
1|A|Mandíbulas Famintas|Ação bônus: morde e ganha PV temporários = mod. de CON (mín. 1). 1 vez por descanso curto ou longo`), R('Goblin', 'Volo', `
Atributos: +2 AGI e +1 CON
Corpo: Pequeno, deslocamento 9 m
Sentidos: visão no escuro 18 m
Idiomas: Comum e Goblin
1|A|Fúria do Pequeno|Contra criatura maior, dano extra = seu nível. 1 vez por descanso curto ou longo
1|A|Fuga Ágil|Ação bônus: Desengajar ou Esconder`), R('Hobgoblin', 'Volo', `
Atributos: +2 CON e +1 INT
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Acostumado com: armaduras leves e 2 armas marciais
Idiomas: Comum e Goblin
1|A|Salvar a Honra|Ao errar ataque ou falhar em teste ou salvaguarda, +1 por aliado visível a 9 m (máx. +5). 1 vez por descanso curto ou longo`), R('Bugbear', 'Volo', `
Atributos: +2 FOR e +1 AGI
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Acostumado com: Furtividade
Idiomas: Comum e Goblin
1|P|Braços Longos|No seu turno, +1,5 m de alcance em ataques corpo a corpo
1|P|Porte Poderoso|Conta como um tamanho maior para carregar, empurrar e arrastar
1|A|Ataque Surpresa|+2d6 de dano em criatura surpresa no primeiro turno, 1 vez por combate`), R('Kobold', 'Volo', `
Atributos: +2 AGI (o −2 FOR original foi removido por errata)
Corpo: Pequeno, deslocamento 9 m
Sentidos: visão no escuro 18 m
Idiomas: Comum e Dracônico
1|A|Rastejar e Implorar|Ação: aliados têm vantagem contra inimigos a 3 m que veem você, até o fim do próximo turno. 1 vez por descanso curto ou longo
1|P|Tática de Matilha|Vantagem no ataque com aliado a 1,5 m do alvo
1|P|Sensibilidade à Luz Solar|Desvantagem em ataques e Percepção (visão) sob sol direto`), R('Yuan-ti Puro-Sangue/Yuan-ti Pureblood', 'Volo', `
Atributos: +2 CAR e +1 INT
Corpo: Médio, deslocamento 9 m
Resistências: imune a dano de veneno e à condição Envenenado
Sentidos: visão no escuro 18 m
Idiomas: Comum, Abissal e Dracônico
1|A|Magia Inata|Poison Spray; Animal Friendship em cobras à vontade; Suggestion (nv 3), 1 vez por descanso longo. Usa CAR
1|P|Resistência à Magia|Vantagem em salvaguardas contra magias e efeitos mágicos`), R('Aarakocra', 'Elemental Evil', `
Atributos: +2 AGI e +1 SAB
Corpo: Médio, deslocamento 7,5 m, voo 15 m
Idiomas: Comum, Aarakocra e Auran
1|P|Voo|Não funciona com armadura média ou pesada
1|P|Garras|Ataque desarmado 1d4 + FOR cortante`), R('Changeling/Metamorfo', 'Eberron', `
Atributos: +2 CAR e +1 em outro à escolha
Corpo: Médio, deslocamento 9 m
Acostumado com: 2 entre Enganação, Intuição, Intimidação e Persuasão
Idiomas: Comum e +2
1|A|Mudar de Aparência|Ação: muda aparência e voz (mesmo porte e forma básica); equipamento não muda`), R('Genasi', 'Elemental Evil', `
Atributos: +2 CON, mais +1 do elemento: Ar +1 AGI, Terra +1 FOR, Fogo +1 INT, Água +1 SAB
Corpo: Médio, deslocamento 9 m
Idiomas: Comum e Primordial
1|A|Genasi do Ar|Prende o fôlego sem limite; Levitate 1 vez por descanso longo (CON)
1|A|Genasi da Terra|Ignora terreno difícil de terra e pedra; Pass without Trace 1 vez por descanso longo (CON)
1|A|Genasi do Fogo|Visão no escuro 18 m; resistência a fogo; Produce Flame; Burning Hands (nv 3) 1 vez por descanso longo (CON)
1|A|Genasi da Água|Resistência a ácido; respira ar e água; natação 9 m; Shape Water; Create or Destroy Water (nv 3) 1 vez por descanso longo (CON)`), R('Githyanki', 'Mordenkainen', `
Atributos: +2 FOR e +1 INT
Corpo: Médio, deslocamento 9 m
Acostumado com: armaduras leves e médias; espadas curta, longa e grande; 1 perícia ou ferramenta
Idiomas: Comum, Gith e +1
1|A|Psiônica Githyanki|Mage Hand invisível; Jump (nv 3) e Misty Step (nv 5), 1 vez cada por descanso longo, usando INT`), R('Githzerai', 'Mordenkainen', `
Atributos: +2 SAB e +1 INT
Corpo: Médio, deslocamento 9 m
Idiomas: Comum e Gith
1|P|Disciplina Mental|Vantagem contra Enfeitiçado e Amedrontado
1|A|Psiônica Githzerai|Mage Hand invisível; Shield (nv 3) e Detect Thoughts (nv 5), 1 vez cada por descanso longo, usando SAB`), R('Minotauro/Minotaur', 'Ravnica', `
Atributos: +2 FOR e +1 CON
Corpo: Médio, deslocamento 9 m
Acostumado com: Intimidação ou Persuasão
Idiomas: Comum e Minotauro
1|P|Chifres|Ataque desarmado 1d6 + FOR perfurante
1|A|Investida com Chifres|Ao usar Disparada, ataca com os chifres como ação bônus
1|A|Chifres Martelantes|Após acertar corpo a corpo, ação bônus: empurra 3 m (salvaguarda de FOR, CD 8 + Prof. + FOR)`), R('Centauro/Centaur', 'Ravnica', `
Atributos: +2 FOR e +1 SAB
Corpo: Médio (tipo Fada), deslocamento 12 m
Acostumado com: 1 entre Adestrar animais, Medicina, Natureza e Sobrevivência
Idiomas: Comum e Silvestre
1|A|Carga|Após mover 9 m em linha até o alvo e acertar corpo a corpo, ataca com os cascos como ação bônus
1|P|Cascos|Ataque desarmado 1d4 + FOR concussão
1|P|Corpo Equino|Conta como um tamanho maior para carga; escalar custa mais deslocamento`), R('Sátiro/Satyr', 'Theros', `
Atributos: +2 CAR e +1 AGI
Corpo: Médio (tipo Fada), deslocamento 10,5 m
Acostumado com: Atuação, Persuasão e 1 instrumento musical
Idiomas: Comum e Silvestre
1|P|Resistência à Magia|Vantagem em salvaguardas contra magias
1|P|Marrada|Ataque desarmado 1d4 + FOR concussão
1|P|Saltos Festivos|Soma 1d8 à distância dos saltos`), R('Loxodon', 'Ravnica', `
Atributos: +2 CON e +1 SAB
Corpo: Médio, deslocamento 9 m
Idiomas: Comum e Loxodon
1|P|Porte Poderoso|Conta como um tamanho maior para carga
1|P|Serenidade|Vantagem contra Enfeitiçado e Amedrontado
1|P|Armadura Natural|CA 12 + CON sem armadura
1|P|Tromba|Manipula objetos simples e serve de snorkel
1|P|Faro Aguçado|Vantagem em Percepção, Sobrevivência e Investigação que usem olfato`), R('Vedalken', 'Ravnica', `
Atributos: +2 INT e +1 SAB
Corpo: Médio, deslocamento 9 m
Idiomas: Comum, Vedalken e +1
1|P|Mente Desapaixonada|Vantagem em salvaguardas de INT, SAB e CAR
1|P|Precisão Incansável|Proficiência em 1 perícia (Arcanismo, História, Investigação, Medicina, Atuação ou Prestidigitação) e 1 ferramenta; soma 1d4 nos testes delas
1|A|Parcialmente Anfíbio|Respira sob a água por 1 hora, 1 vez por descanso longo`), R('Leonin/Leonino', 'Theros', `
Atributos: +2 CON e +1 FOR
Corpo: Médio, deslocamento 10,5 m
Sentidos: visão no escuro 18 m
Acostumado com: 1 entre Atletismo, Intimidação, Percepção e Sobrevivência
Idiomas: Comum e Leonino
1|P|Garras|Ataque desarmado 1d4 + FOR cortante
1|A|Rugido Intimidador|Ação bônus: criaturas a 3 m fazem salvaguarda de SAB (CD 8 + Prof. + CON) ou ficam Amedrontadas até o fim do seu próximo turno. 1 vez por descanso curto ou longo`), R('Shifter/Metamórfico', 'Eberron', `
Atributos: conforme a linhagem: Couro de Fera +2 CON e +1 FOR; Presa Longa +2 FOR e +1 AGI; Passo Ligeiro +2 AGI e +1 CAR; Caçador Selvagem +2 SAB e +1 AGI
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Idiomas: Comum
1|A|Transformar|Ação bônus por 1 min: PV temporários = nível + CON (mín. 1). 1 vez por descanso curto ou longo
1|P|Couro de Fera|Atletismo. Transformado: +1d6 PV temporários e +1 CA
1|A|Presa Longa|Intimidação. Transformado: mordida como ação bônus, 1d6 + FOR
1|A|Passo Ligeiro|Acrobacia. Transformado: +3 m e reação para mover 3 m quando um inimigo termina o turno a 1,5 m
1|P|Caçador Selvagem|Sobrevivência. Transformado: vantagem em testes de SAB e inimigos a 9 m não têm vantagem contra você`), R('Warforged/Forjado/Construto', 'Eberron', `
Atributos: +2 CON e +1 em outro à escolha
Corpo: Médio, deslocamento 9 m
Resistências: veneno; vantagem contra Envenenado; imune a doenças
Acostumado com: 1 perícia e 1 ferramenta à escolha
Idiomas: Comum e +1
1|P|Construção Resiliente|Não precisa comer, beber, respirar nem dormir; magia não o adormece
1|P|Descanso de Sentinela|Descanso longo em 6 h imóvel e consciente
1|P|Proteção Integrada|+1 CA; vestir ou tirar armadura leva 1 hora`), R('Kalashtar', 'Eberron', `
Atributos: +2 SAB e +1 CAR
Corpo: Médio, deslocamento 9 m
Resistências: psíquico
Idiomas: Comum, Quori e +1
1|P|Mente Dupla|Vantagem em salvaguardas de SAB
1|A|Ligação Mental|Telepatia a 3 m × nível; ação bônus permite resposta por 1 hora
1|P|Separado dos Sonhos|Imune a magias e efeitos que exigem sonhar`), R('Harengon', 'Witchlight', `
${ESCOLHA}
Corpo: Médio ou Pequeno, deslocamento 9 m
Acostumado com: Percepção
Idiomas: Comum e +1
1|P|Reflexos de Lebre|Soma Prof. na iniciativa
1|A|Passos de Sorte|Reação: soma 1d4 a uma salvaguarda de AGI que falhou
1|A|Salto de Coelho|Ação bônus: salta 1,5 m × Prof. sem provocar ataques. Usos = Prof. por descanso longo`), R('Fada/Fairy', 'Witchlight', `
${ESCOLHA}
Corpo: Pequeno (tipo Fada), deslocamento 9 m
Idiomas: Comum e +1
1|P|Voo|Voo igual ao deslocamento; não funciona com armadura média ou pesada
1|A|Magia Feérica|Druidcraft; Faerie Fire (nv 3) e Enlarge/Reduce (nv 5), 1 vez cada por descanso longo`), R('Owlin/Corujão', 'Strixhaven', `
${ESCOLHA}
Corpo: Médio ou Pequeno, deslocamento 9 m
Sentidos: visão no escuro 36 m
Acostumado com: Furtividade
Idiomas: Comum e +1
1|P|Voo|Voo igual ao deslocamento; não funciona com armadura média ou pesada`), R('Plasmoide/Plasmoid', 'Spelljammer', `
${ESCOLHA}
Corpo: Médio ou Pequeno (tipo Limo), deslocamento 9 m
Resistências: ácido e veneno; vantagem contra Envenenado
Sentidos: visão no escuro 18 m
Idiomas: Comum e +1
1|P|Amorfo|Passa por frestas de 2,5 cm; vantagem para agarrar ou escapar de agarrão
1|P|Prender o Fôlego|Até 1 hora
1|A|Moldar-se|Ação: assume forma com cabeça, braços e pernas, ou volta a ser uma massa
1|A|Pseudópode|Ação bônus: membro de até 3 m para manipular objetos leves`), R('Autognomo/Autognome', 'Spelljammer', `
${ESCOLHA}
Corpo: Pequeno (tipo Construto), deslocamento 9 m
Resistências: veneno; imune a doenças; vantagem contra Paralisado e Envenenado
Acostumado com: 2 ferramentas à escolha
Idiomas: Comum e +1
1|P|Carcaça Blindada|CA 13 + AGI sem armadura
1|A|Feito para o Sucesso|Soma 1d4 em ataque, teste ou salvaguarda após ver o d20. Usos = Prof. por descanso longo
1|P|Máquina Reparável|Mending permite gastar um dado de vida; magias de cura comuns funcionam em você
1|P|Natureza Mecânica|Não precisa comer, beber nem respirar
1|P|Repouso de Sentinela|Descanso longo em 6 h imóvel e consciente`), R('Dhampiro/Dhampir', 'Ravenloft', `
${ESCOLHA}
Corpo: Médio ou Pequeno, deslocamento 10,5 m
Sentidos: visão no escuro 18 m
Idiomas: Comum e +1
1|P|Natureza Imortal|Não precisa respirar
1|P|Escalada de Aranha|Escalada igual ao deslocamento; no nv 3 anda em paredes e tetos com as mãos livres
1|A|Mordida Vampírica|1d4 perfurante usando CON; vantagem com metade dos PV ou menos. Contra vivos, cura o dano causado ou o soma no próximo teste ou ataque. Reforço: usos = Prof. por descanso longo`), R('Sangue-Bruxo/Hexblood', 'Ravenloft', `
${ESCOLHA}
Corpo: Médio ou Pequeno (tipo Fada), deslocamento 9 m
Sentidos: visão no escuro 18 m
Idiomas: Comum e +1
1|A|Amuleto Sinistro|Ação bônus: cria um amuleto de cabelo, unha ou dente para enviar mensagem ou espiar à distância. Recarrega no descanso longo
1|A|Magia Hex|Disguise Self e Hex, 1 vez cada por descanso longo`), R('Renascido/Reborn', 'Ravenloft', `
${ESCOLHA}
Corpo: Médio ou Pequeno, deslocamento 9 m
Resistências: veneno; vantagem contra doença e Envenenado
Idiomas: Comum e +1
1|P|Natureza Imortal|Não precisa respirar, comer, beber nem dormir; vantagem em salvaguardas contra a morte; descanso longo em 4 h
1|A|Vida Passada|Soma 1d6 em teste de perícia após ver o d20. Usos = Prof. por descanso longo`), R('Verdan', 'Acquisitions Incorporated', `
Atributos: +2 CAR e +1 CON
Corpo: Pequeno até o nível 4, Médio a partir do 5; deslocamento 9 m
Acostumado com: Persuasão
Idiomas: Comum, Goblin e +1
1|P|Cura de Sangue Negro|Ao tirar 1 ou 2 em um dado de vida no descanso curto, rola de novo e usa o novo valor
1|A|Telepatia Limitada|Fala por telepatia (ideias simples) com criatura visível a 9 m que conheça um idioma
1|P|Intuição Telepática|Vantagem em salvaguardas de SAB e CAR`), R('Grung', 'One Grung Above', `
Atributos: +2 AGI e +1 CON
Corpo: Pequeno, deslocamento 7,5 m, escalada 7,5 m
Resistências: imune a dano de veneno e à condição Envenenado
Acostumado com: Percepção
Idiomas: Grung
1|P|Anfíbio|Respira ar e água
1|P|Pele Venenosa|Quem agarrar ou tocar sua pele: salvaguarda de CON CD 12 ou Envenenado por 1 min. Pode envenenar arma perfurante (2d4 de veneno, CD 12)
1|P|Salto Parado|Salta 7,5 m em distância e 4,5 m em altura, com ou sem corrida
1|P|Dependência de Água|Sem 1 h imerso por dia, ganha 1 nível de exaustão`), R('Eladrin', 'Mordenkainen', `
Atributos: +2 AGI e +1 CAR
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Acostumado com: Percepção
Idiomas: Comum e Élfico
1|P|Ancestral Feérico|Vantagem contra Enfeitiçado; magia não o adormece
1|P|Transe|4 horas de meditação valem um descanso de sono
1|A|Passo Feérico|Ação bônus: teleporte 9 m, 1 vez por descanso curto ou longo. No nv 3 ganha efeito conforme a estação`), R('Elfo Marinho/Sea Elf', 'Mordenkainen', `
Atributos: +2 AGI e +1 CON
Corpo: Médio, deslocamento 9 m, natação 9 m
Sentidos: visão no escuro 18 m
Acostumado com: Percepção; lança, tridente, besta leve e rede
Idiomas: Comum, Élfico e Aquan
1|P|Ancestral Feérico|Vantagem contra Enfeitiçado; magia não o adormece
1|P|Transe|4 horas de meditação valem um descanso de sono
1|P|Filho do Mar|Respira ar e água
1|P|Amigo do Mar|Comunica ideias simples a bestas Pequenas ou menores que nadam`), R('Shadar-kai', 'Mordenkainen', `
Atributos: +2 AGI e +1 CON
Corpo: Médio, deslocamento 9 m
Resistências: necrótico
Sentidos: visão no escuro 18 m
Acostumado com: Percepção
Idiomas: Comum e Élfico
1|P|Ancestral Feérico|Vantagem contra Enfeitiçado; magia não o adormece
1|P|Transe|4 horas de meditação valem um descanso de sono
1|A|Bênção da Rainha Corvo|Ação bônus: teleporte 9 m, 1 vez por descanso longo. No nv 3, resistência a todo dano até o próximo turno`), R('Duergar', 'Mordenkainen', `
Atributos: +2 CON e +1 FOR
Corpo: Médio, deslocamento 7,5 m (armadura pesada não reduz)
Resistências: veneno; vantagem contra veneno, ilusões, Enfeitiçado e Paralisado
Sentidos: visão no escuro 36 m
Idiomas: Comum, Anão e Subcomum
1|A|Magia Duergar|Enlarge/Reduce em si, só para aumentar (nv 3), e Invisibility (nv 5), 1 vez cada por descanso longo, fora do sol, usando INT
1|P|Sensibilidade à Luz Solar|Desvantagem em ataques e Percepção (visão) sob sol direto`), R('Gnomo das Profundezas/Deep Gnome/Svirfneblin', 'Mordenkainen', `
Atributos: +2 INT e +1 AGI
Corpo: Pequeno, deslocamento 7,5 m
Sentidos: visão no escuro 36 m
Idiomas: Comum, Gnômico e Subcomum
1|P|Astúcia Gnômica|Vantagem em salvaguardas de INT, SAB e CAR contra magia
1|P|Camuflagem de Pedra|Vantagem em Furtividade em terreno rochoso`), R('Giff', 'Spelljammer', `
${ESCOLHA}
Corpo: Médio, deslocamento 9 m, natação 9 m
Idiomas: Comum e +1
1|A|Centelha Astral|Ao acertar com arma, dano de força extra = Prof. (1 vez por turno). Usos = Prof. por descanso longo
1|P|Mestre de Armas de Fogo|Proficiência com armas de fogo; ignora recarga e a desvantagem em alcance longo
1|P|Corpo de Hipopótamo|Vantagem em testes e salvaguardas de FOR; carrega como um tamanho maior`), R('Hadozee', 'Spelljammer', `
${ESCOLHA}
Corpo: Médio ou Pequeno, deslocamento 9 m, escalada 9 m
Idiomas: Comum e +1
1|A|Pés Hábeis|Ação bônus: usa os pés para manipular um objeto
1|A|Planar|Sem armadura pesada: plana 1,5 m na horizontal por 30 cm de queda; reação anula o dano da queda
1|A|Esquiva Hadozee|Reação ao sofrer dano: reduz em 1d6 + Prof. Usos = Prof. por descanso longo`), R('Thri-kreen', 'Spelljammer', `
${ESCOLHA}
Corpo: Médio ou Pequeno (tipo Monstruosidade), deslocamento 9 m
Sentidos: visão no escuro 18 m
Idiomas: Comum e +1
1|P|Carapaça Camaleão|CA 13 + AGI sem armadura; ação para mudar de cor e ter vantagem em Furtividade
1|P|Braços Secundários|Dois braços menores: manipulam objetos e empunham arma leve
1|P|Sem Sono|Não precisa dormir; descansa consciente
1|P|Telepatia Thri-kreen|Fala por telepatia com criaturas voluntárias a 36 m`));
BASE.talento.push(D('Ator/Actor', `
Tipo: geral, nível 4+
Atributos: +1 CAR
1|A|Mimetismo|Imita vozes e sons ouvidos; vantagem em Enganação e Atuação ao se passar por outro`), D('Carregador/Charger', `
Tipo: geral, nível 4+
1|A|Investida|Após Disparar, ataque ou empurrão extra com dano bônus`), D('Cozinheiro/Chef', `
Tipo: geral, nível 4+
Atributos: +1 CON ou SAB
1|A|Refeições|Prepara comida que cura PV e dá PV temporários no descanso`), D('Especialista em Besta/Crossbow Expert', `
Tipo: geral, nível 4+, AGI 13+
1|P|Perícia com Bestas|Ignora Recarga; sem desvantagem a 1,5 m; ataque extra com besta de mão`), D('Esmagador/Crusher', `
Tipo: geral, nível 4+
Atributos: +1 FOR ou CON
1|P|Golpe Esmagador|Empurra 1,5 m e vantagem para o próximo ataque contra o alvo`), D('Perfurador/Piercer', `
Tipo: geral, nível 4+
Atributos: +1 FOR ou AGI
1|P|Perfurar|Re-rola dano perfurante; mais dano em crítico`), D('Cortador/Slasher', `
Tipo: geral, nível 4+
Atributos: +1 FOR ou AGI
1|P|Talho|Reduz deslocamento do alvo; desvantagem no próximo ataque dele em crítico`), D('Duplo Empunhar/Dual Wielder', `
Tipo: geral, nível 4+
1|P|Duas Armas|Usa armas não Leves em cada mão; saca duas de uma vez`), D('Adepto Elemental/Elemental Adept', `
Tipo: geral, nível 4+, Conjuração
1|P|Elemento|Magias ignoram resistência e tratam 1 como 2 no dano de um elemento`), D('Tocado pelas Fadas/Fey-Touched', `
Tipo: geral, nível 4+
Atributos: +1 INT, SAB ou CAR
1|A|Magias|Misty Step e uma magia de adivinhação ou encantamento 1 vez por descanso`), D('Tocado pelas Sombras/Shadow-Touched', `
Tipo: geral, nível 4+
Atributos: +1 INT, SAB ou CAR
1|A|Magias|Invisibility e uma magia de ilusão ou necromancia 1 vez por descanso`), D('Armadura Leve/Lightly Armored', `
Tipo: geral, nível 4+
1|P|Treino|Armadura leve e escudos; +1 FOR ou AGI`), D('Armadura Média/Moderately Armored', `
Tipo: geral, nível 4+, armadura leve
1|P|Treino|Armadura média e escudos; +1 FOR ou AGI`), D('Armadura Pesada/Heavily Armored', `
Tipo: geral, nível 4+, armadura média
1|P|Treino|Armadura pesada; +1 FOR ou CON`), D('Mestre em Armadura Média/Medium Armor Master', `
Tipo: geral, nível 4+, armadura média
1|P|Melhoria|Soma até +3 de AGI na CA com armadura média; sem desvantagem em Furtividade`), D('Mestre em Armadura Pesada/Heavy Armor Master', `
Tipo: geral, nível 4+, armadura pesada
1|P|Redução|Reduz dano concussivo, perfurante e cortante em 3 com armadura pesada`), D('Mente Aguçada/Keen Mind', `
Tipo: geral, nível 4+
Atributos: +1 INT
1|P|Memória|Sabe o norte e a hora; lembra tudo do último mês`), D('Matador de Magos/Mage Slayer', `
Tipo: geral, nível 4+
1|A|Golpe Antimagia|Reação: ataca quem conjura a 1,5 m; vantagem em salvaguardas contra magias de perto`), D('Treino com Armas Marciais/Martial Weapon Training', `
Tipo: geral, nível 4+
Atributos: +1 FOR ou AGI
1|P|Treino|Proficiência com armas marciais`), D('Combatente Montado/Mounted Combatant', `
Tipo: geral, nível 4+
1|P|Montaria|Vantagem contra criaturas menores; protege a montaria`), D('Envenenador/Poisoner', `
Tipo: geral, nível 4+
1|P|Veneno|Ignora resistência a veneno; cria venenos potentes`), D('Especialista em Perícias/Skill Expert', `
Tipo: geral, nível 4+
Atributos: +1 em um
1|P|Perícias|1 perícia nova e especialização em outra`), D('Furtivo/Skulker', `
Tipo: geral, nível 4+, AGI 13+
1|P|Sombras|Esconde-se em penumbra e atirando; sem revelar ao errar`), D('Veloz/Speedy', `
Tipo: geral, nível 4+, AGI ou CON 13+
1|P|Pés Ligeiros|+3 m de deslocamento; ignora terreno difícil ao correr`), D('Atirador de Magias/Spell Sniper', `
Tipo: geral, nível 4+, Conjuração
1|P|Alcance|Dobra o alcance das magias com ataque e ignora cobertura`), D('Telecinético/Telekinetic', `
Tipo: geral, nível 4+
Atributos: +1 INT, SAB ou CAR
1|A|Telecinese|Mage Hand maior; empurra criatura 1,5 m`), D('Telepático/Telepathic', `
Tipo: geral, nível 4+
Atributos: +1 INT, SAB ou CAR
1|A|Telepatia|Fala mentalmente a 18 m; Detect Thoughts 1 vez por descanso`), D('Conjurador de Guerra/War Caster', `
Tipo: geral, nível 4+, Conjuração
1|P|Concentração|Vantagem para manter concentração; conjura como reação de oportunidade`), D('Mestre de Armas/Weapon Master', `
Tipo: geral, nível 4+
Atributos: +1 FOR ou AGI
1|P|Maestria|Ganha maestria em armas adicionais`), D('Combate às Cegas/Blind Fighting', `
Tipo: estilo de luta
1|P|Visão Cega|Percebe criaturas a 3 m mesmo sem ver`), D('Duelo/Dueling', `
Tipo: estilo de luta
1|P|Duelo|+2 de dano com arma de uma mão e outra livre`), D('Interceptação/Interception', `
Tipo: estilo de luta
1|A|Interceptar|Reação: reduz dano em aliado a 3 m com arma ou escudo`), D('Proteção/Protection', `
Tipo: estilo de luta
1|A|Proteger|Reação: impõe desvantagem a ataque contra aliado com escudo`), D('Combate com Armas de Arremesso/Thrown Weapon Fighting', `
Tipo: estilo de luta
1|P|Arremesso|Saca como parte do ataque; +2 de dano em armas de arremesso`), D('Combate Desarmado/Unarmed Fighting', `
Tipo: estilo de luta
1|P|Punhos|Golpe d6 ou d8 e causa 1d4 em agarrado`), D('Dádiva da Habilidade/Boon of Skill', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|P|Proficiência Total|Proficiência em todas as perícias`), D('Dádiva da Velocidade/Boon of Speed', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|P|Velocidade|+9 m de deslocamento; Disparar como ação bônus`), D('Dádiva da Resistência a Energia/Boon of Energy Resistance', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|P|Resistências|Resistência a 2 tipos de energia`), D('Dádiva da Fortitude/Boon of Fortitude', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|P|Vigor|+40 PV máximos`), D('Dádiva da Recuperação/Boon of Recovery', `
Tipo: dádiva épica, nível 19+
Atributos: +1 em um (máx. 30)
1|A|Recuperar|Cura metade dos PV máximos 1 vez por descanso longo`), D('Delver de Masmorras/Dungeon Delver', `
Tipo: geral (2014)
1|P|Explorador|Acha portas secretas e resiste a armadilhas`), D('Linguista/Linguist', `
Tipo: geral (2014)
Atributos: +1 INT
1|P|Idiomas|3 idiomas novos e criação de cifras`), D('Adepto Marcial/Martial Adept', `
Tipo: geral (2014)
1|A|Manobras|2 manobras e 1 dado de superioridade (d6)`), D('Móvel/Mobile', `
Tipo: geral (2014)
1|P|Mobilidade|+3 m de deslocamento; sem ataque de oportunidade de quem você atacou`), D('Adepto Arcano/Eldritch Adept', `
Tipo: geral (Tasha)
1|A|Invocação|1 invocação mística de Bruxo`), D('Adepto de Metamagia/Metamagic Adept', `
Tipo: geral (Tasha)
1|A|Metamagia|2 opções e 2 pontos de feitiçaria`), D('Iniciado em Artífice/Artificer Initiate', `
Tipo: geral (Tasha)
1|A|Magias|1 truque e 1 magia de Artífice; ferramentas`), D('Iniciado em Combate/Fighting Initiate', `
Tipo: geral (Tasha)
1|P|Estilo|Um estilo de luta à escolha`), D('Artilheiro/Gunner', `
Tipo: geral (Tasha)
Atributos: +1 AGI
1|P|Armas de Fogo|Proficiência e ignora Recarga`), D('Precisão Élfica/Elven Accuracy', `
Tipo: geral (Xanathar), elfo
1|P|Precisão|Re-rola um dado com vantagem em ataques de AGI`), D('Fortitude Anã/Dwarven Fortitude', `
Tipo: geral (Xanathar), anão
1|A|Dado de Vida|Usa um dado de vida ao Esquivar`), D('Fúria Orc/Orcish Fury', `
Tipo: geral (Xanathar), meio-orc ou orc
1|P|Dados Extras|+1 dado de dano em um ataque com arma`), D('Segunda Chance/Second Chance', `
Tipo: geral (Xanathar), halfling
1|A|Re-rolagem|Reação: faz o atacante rolar de novo`), D('Prodígio/Prodigy', `
Tipo: geral (Xanathar)
1|P|Perícia|1 perícia, 1 ferramenta e 1 idioma`));
BASE.antecedente.push(D('Herói do Povo/Folk Hero', `
Perícias: Adestrar Animais e Sobrevivência
Ferramentas: ferramentas de artesão e veículos terrestres
1|P|Hospitalidade Rústica|Abrigo e proteção entre gente comum`), D('Artesão de Guilda/Guild Artisan', `
Perícias: Intuição e Persuasão
Ferramentas: um tipo de ferramenta de artesão
1|P|Membro da Guilda|Apoio e hospedagem da guilda`), D('Forasteiro/Outlander', `
Perícias: Atletismo e Sobrevivência
Ferramentas: um instrumento musical
1|P|Andarilho|Memória de mapas e acha comida`), D('Órfão/Urchin', `
Perícias: Prestidigitação e Furtividade
Ferramentas: kit de disfarce e ferramentas de ladrão
1|P|Segredos da Cidade|Atravessa a cidade com rapidez`), D('Guarda da Cidade/City Watch', `
Perícias: Atletismo e Intuição
1|P|Olhos da Cidade|Contatos na guarda local`), D('Estudioso Enclausurado/Cloistered Scholar', `
Perícias: História e uma de Arcanismo, Natureza ou Religião
1|P|Biblioteca|Acesso a bibliotecas`), D('Cortesão/Courtier', `
Perícias: Intuição e Persuasão
1|P|Acesso à Corte|Conhece intrigas e cargos`), D('Agente de Facção/Faction Agent', `
Perícias: Intuição e uma de INT, SAB ou CAR
1|P|Apoio da Facção|Rede secreta de aliados`), D('Viajante Distante/Far Traveler', `
Perícias: Intuição e Percepção
1|P|Visitante Curioso|Atrai curiosidade e hospitalidade`), D('Herdeiro/Inheritor', `
Perícias: Sobrevivência e uma de Arcanismo, História ou Religião
1|P|Herança|Recebe um item de família`), D('Cavaleiro da Ordem/Knight of the Order', `
Perícias: Persuasão e uma de Arcanismo, História, Natureza ou Religião
1|P|Ordem|Apoio de cavaleiros da mesma ordem`), D('Veterano Mercenário/Mercenary Veteran', `
Perícias: Atletismo e Persuasão
1|P|Vida Mercenária|Contatos em companhias de armas`), D('Caçador de Recompensas Urbano/Urban Bounty Hunter', `
Perícias: duas entre Enganação, Intuição, Persuasão e Furtividade
1|P|Contatos|Informantes na cidade`), D('Gladiador/Gladiator', `
Perícias: Acrobacia e Atuação
Ferramentas: um instrumento musical
1|P|Por Popular Demanda|Fama nas arenas`), D('Pirata/Pirate', `
Perícias: Atletismo e Percepção
Ferramentas: veículos aquáticos
1|P|Má Reputação|Intimida e recebe comida e bebida em portos`));
BASE.classe.forEach(c => c.linhas.push('4|P|Aumento de Atributo ou talento|Níveis 4, 8, 12 e 16 (Guerreiro também 6 e 14; Ladino também 10)', '19|P|Dádiva Épica|Um talento épico ou outro permitido'));
BASE.raca2014 = [
    D('Aasimar', `
Atributos: +2 CAR, mais +1 da sub-raça: Protetor +1 SAB, Flagelo +1 CON, Caído +1 FOR
Corpo: Médio, deslocamento 9 m
Resistências: necrótico e radiante
Sentidos: visão no escuro 18 m
Idiomas: Comum e Celestial
1|A|Mãos Curativas|Ação: toque cura PV = seu nível, 1 vez por descanso longo
1|A|Portador da Luz|Truque Light, usando CAR
3|A|Transformação Celestial|Ação por 1 min, 1 vez por descanso longo; dano extra = nível 1 vez por turno. Protetor voa; Flagelo emite luz que fere; Caído amedronta`),
    D('Anão/Anã/Dwarf', `
Atributos: +2 CON
Corpo: Médio, deslocamento 7,5 m (armadura pesada não reduz)
Resistências: veneno; vantagem em salvaguardas contra veneno
Sentidos: visão no escuro 18 m
Acostumado com: machado de batalha, machadinha, martelo leve e de guerra; 1 ferramenta (ferreiro, cervejeiro ou pedreiro)
Idiomas: Comum e Anão
1|P|Especialização em Rochas|Prof. dobrada em História sobre trabalhos em pedra
Sub-raça: Anão da Colina ou Anão da Montanha (cada um tem a sua ficha)`),
    D('Anão da Colina/Hill Dwarf', `
Atributos: +2 CON e +1 SAB
Corpo: Médio, deslocamento 7,5 m (armadura pesada não reduz)
Resistências: veneno; vantagem em salvaguardas contra veneno
Sentidos: visão no escuro 18 m
Acostumado com: machado de batalha, machadinha, martelo leve e de guerra; 1 ferramenta (ferreiro, cervejeiro ou pedreiro)
Idiomas: Comum e Anão
1|P|Especialização em Rochas|Prof. dobrada em História sobre trabalhos em pedra
1|P|Tenacidade Anã|+1 PV máximo e +1 a cada nível`),
    D('Anão da Montanha/Mountain Dwarf', `
Atributos: +2 CON e +2 FOR
Corpo: Médio, deslocamento 7,5 m (armadura pesada não reduz)
Resistências: veneno; vantagem em salvaguardas contra veneno
Sentidos: visão no escuro 18 m
Acostumado com: machado de batalha, machadinha, martelo leve e de guerra; 1 ferramenta (ferreiro, cervejeiro ou pedreiro); armaduras leves e médias
Idiomas: Comum e Anão
1|P|Especialização em Rochas|Prof. dobrada em História sobre trabalhos em pedra`),
    D('Elfo/Elfa/Elf', `
Atributos: +2 AGI
Corpo: Médio, deslocamento 9 m
Resistências: vantagem contra enfeitiçado; magia não o adormece
Sentidos: visão no escuro 18 m
Acostumado com: Percepção
Idiomas: Comum e Élfico
1|P|Transe|4 horas de meditação valem 8 de sono
Sub-raça: Alto Elfo, Elfo da Floresta ou Drow (cada um tem a sua ficha)`),
    D('Alto Elfo/High Elf', `
Atributos: +2 AGI e +1 INT
Corpo: Médio, deslocamento 9 m
Resistências: vantagem contra enfeitiçado; magia não o adormece
Sentidos: visão no escuro 18 m
Acostumado com: Percepção; espadas longa e curta, arcos curto e longo
Idiomas: Comum, Élfico e +1
1|P|Transe|4 horas de meditação valem 8 de sono
1|A|Truque|1 truque de Mago, usando INT`),
    D('Elfo da Floresta/Elfo Silvestre/Wood Elf', `
Atributos: +2 AGI e +1 SAB
Corpo: Médio, deslocamento 10,5 m
Resistências: vantagem contra enfeitiçado; magia não o adormece
Sentidos: visão no escuro 18 m
Acostumado com: Percepção; espadas longa e curta, arcos curto e longo
Idiomas: Comum e Élfico
1|P|Transe|4 horas de meditação valem 8 de sono
1|A|Máscara da Natureza|Esconde-se mesmo pouco encoberto por fenômenos naturais`),
    D('Drow/Elfo Negro/Dark Elf', `
Atributos: +2 AGI e +1 CAR
Corpo: Médio, deslocamento 9 m
Resistências: vantagem contra enfeitiçado; magia não o adormece
Sentidos: visão no escuro superior 36 m
Acostumado com: Percepção; rapieira, espada curta e besta de mão
Idiomas: Comum e Élfico
1|P|Transe|4 horas de meditação valem 8 de sono
1|P|Sensibilidade à Luz Solar|Desvantagem em ataques e Percepção (visão) sob luz solar
1|A|Magia Drow|Dancing Lights; Faerie Fire (nv 3); Darkness (nv 5), usando CAR`),
    D('Halfling/Pequenino', `
Atributos: +2 AGI
Corpo: Pequeno, deslocamento 7,5 m
Resistências: vantagem contra amedrontado
Idiomas: Comum e Halfling
1|P|Sorte|Rola de novo um 1 em ataque, teste ou salvaguarda
1|P|Agilidade|Atravessa o espaço de criaturas maiores
Sub-raça: Pés Leves ou Robusto (cada um tem a sua ficha)`),
    D('Halfling Pés Leves/Pequenino Pés Leves/Lightfoot', `
Atributos: +2 AGI e +1 CAR
Corpo: Pequeno, deslocamento 7,5 m
Resistências: vantagem contra amedrontado
Idiomas: Comum e Halfling
1|P|Sorte|Rola de novo um 1 em ataque, teste ou salvaguarda
1|P|Agilidade|Atravessa o espaço de criaturas maiores
1|A|Furtividade Natural|Esconde-se atrás de criatura maior`),
    D('Halfling Robusto/Pequenino Robusto/Stout', `
Atributos: +2 AGI e +1 CON
Corpo: Pequeno, deslocamento 7,5 m
Resistências: vantagem contra amedrontado; resistência e vantagem contra veneno
Idiomas: Comum e Halfling
1|P|Sorte|Rola de novo um 1 em ataque, teste ou salvaguarda
1|P|Agilidade|Atravessa o espaço de criaturas maiores`),
    D('Humano/Humana/Human', `
Atributos: +1 em todos. Variante opcional: +1 em dois, 1 perícia e 1 talento
Corpo: Médio, deslocamento 9 m
Idiomas: Comum e +1`),
    D('Draconato/Dragonborn', `
Atributos: +2 FOR e +1 CAR
Corpo: Médio, deslocamento 9 m
Resistências: ao dano do ancestral: ácido (negro, cobre), elétrico (azul, bronze), fogo (latão, ouro, vermelho), veneno (verde) ou frio (prata, branco)
Idiomas: Comum e Dracônico
1|A|Sopro|Linha de 9 m (negro, azul, latão, bronze, cobre) ou cone de 4,5 m (demais). Salvaguarda de AGI, ou CON para verde, prata e branco. CD 8 + CON + Prof. 2d6 (3d6 nv 6, 4d6 nv 11, 5d6 nv 16). 1 vez por descanso curto ou longo`),
    D('Gnomo/Gnoma/Gnome', `
Atributos: +2 INT
Corpo: Pequeno, deslocamento 7,5 m
Resistências: vantagem em salvaguardas de INT, SAB e CAR contra magia
Sentidos: visão no escuro 18 m
Idiomas: Comum e Gnômico
Sub-raça: Gnomo da Floresta ou Gnomo das Rochas (cada um tem a sua ficha)`),
    D('Gnomo da Floresta/Forest Gnome', `
Atributos: +2 INT e +1 AGI
Corpo: Pequeno, deslocamento 7,5 m
Resistências: vantagem em salvaguardas de INT, SAB e CAR contra magia
Sentidos: visão no escuro 18 m
Idiomas: Comum e Gnômico
1|A|Ilusionista Nato|Truque Minor Illusion, usando INT
1|A|Falar com Bestas Pequenas|Comunica ideias simples a bestas Pequenas ou menores`),
    D('Gnomo das Rochas/Rock Gnome', `
Atributos: +2 INT e +1 CON
Corpo: Pequeno, deslocamento 7,5 m
Resistências: vantagem em salvaguardas de INT, SAB e CAR contra magia
Sentidos: visão no escuro 18 m
Idiomas: Comum e Gnômico
Acostumado com: ferramentas de funileiro
1|P|Conhecimento de Artífice|Prof. dobrada em História sobre itens mágicos, alquímicos e tecnológicos
1|A|Engenhoqueiro|Cria até 3 engenhocas (CA 5, 1 PV) que duram 24 h`),
    D('Meio-Elfo/Meio-Elfa/Half-Elf', `
Atributos: +2 CAR e +1 em outros dois
Corpo: Médio, deslocamento 9 m
Resistências: vantagem contra enfeitiçado; magia não o adormece
Sentidos: visão no escuro 18 m
Acostumado com: 2 perícias à escolha
Idiomas: Comum, Élfico e +1`),
    D('Meio-Orc/Meia-Orc/Half-Orc', `
Atributos: +2 FOR e +1 CON
Corpo: Médio, deslocamento 9 m
Sentidos: visão no escuro 18 m
Acostumado com: Intimidação
Idiomas: Comum e Orc
1|P|Resistência Implacável|Fica com 1 PV em vez de 0, 1 vez por descanso longo
1|P|Ataques Selvagens|No crítico corpo a corpo, +1 dado de dano da arma`),
    D('Tiefling/Tiferino/Tiferina', `
Atributos: +2 CAR e +1 INT
Corpo: Médio, deslocamento 9 m
Resistências: fogo
Sentidos: visão no escuro 18 m
Idiomas: Comum e Infernal
1|A|Legado Infernal|Truque Thaumaturgy
3|A|Repreensão Infernal|Hellish Rebuke (2º círculo), 1 vez por descanso longo
5|A|Escuridão|Darkness, 1 vez por descanso longo`)
];
// Defesas por raça: [imunidades, resistências a dano, vantagens de defesa]; vazio = nenhuma
(function () {
    const anc = 'ao dano do ancestral: ácido (negro, cobre), elétrico (azul, bronze), fogo (latão, ouro, vermelho), veneno (verde) ou frio (prata, branco)';
    const sono = 'sono mágico', enc = 'contra Enfeitiçado', gno = 'salvaguardas de INT, SAB e CAR', gnoM = gno + ' contra magia';
    const elfo = [sono, '', enc], anao = ['', 'veneno', 'contra a condição Envenenado'], anao14 = ['', 'veneno', 'salvaguardas contra veneno'];
    const nada = ['', '', ''], radi = ['', 'necrótico e radiante', ''];
    const D24 = { 'Draconato': ['', anc, ''], 'Anão': anao, 'Elfo': elfo, 'Drow': elfo, 'Alto Elfo': elfo, 'Elfo da Floresta': elfo,
        'Gnomo': ['', '', gno], 'Gnomo da Floresta': ['', '', gno], 'Gnomo das Rochas': ['', '', gno],
        'Golias': ['', '', 'para encerrar a condição Agarrado'], 'Halfling': ['', '', 'contra Amedrontado'], 'Humano': nada, 'Orc': nada,
        'Tiefling': ['', 'conforme a linhagem: veneno (Abissal), necrótico (Ctônico) ou fogo (Infernal)', ''],
        'Tiefling Abissal': ['', 'veneno', ''], 'Tiefling Ctônico': ['', 'necrótico', ''], 'Tiefling Infernal': ['', 'fogo', ''], 'Aasimar': radi,
        // outros livros
        'Firbolg': nada, 'Tabaxi': nada, 'Kenku': nada, 'Tritão': ['', 'frio', ''], 'Tortle': ['', '', 'só na Defesa do Casco: salvaguardas de FOR e CON'],
        'Homem-Lagarto': nada, 'Goblin': nada, 'Hobgoblin': nada, 'Bugbear': nada, 'Kobold': nada,
        'Yuan-ti Puro-Sangue': ['dano de veneno e condição Envenenado', '', 'salvaguardas contra magias e efeitos mágicos'],
        'Aarakocra': nada, 'Changeling': nada,
        'Genasi': ['', 'conforme o elemento: fogo (Genasi do Fogo) ou ácido (Genasi da Água); Ar e Terra não têm', ''],
        'Githyanki': nada, 'Githzerai': ['', '', 'contra Enfeitiçado e Amedrontado'], 'Minotauro': nada, 'Centauro': nada,
        'Sátiro': ['', '', 'salvaguardas contra magias'], 'Loxodon': ['', '', 'contra Enfeitiçado e Amedrontado'], 'Vedalken': ['', '', gno],
        'Leonin': nada, 'Shifter': nada, 'Warforged': ['doenças e sono mágico', 'veneno', 'contra a condição Envenenado'],
        'Kalashtar': ['magias e efeitos que exigem sonhar', 'psíquico', 'salvaguardas de SAB'],
        'Harengon': nada, 'Fada': nada, 'Owlin': nada, 'Plasmoide': ['', 'ácido e veneno', 'contra Envenenado; para agarrar ou escapar de agarrão'],
        'Autognomo': ['doenças', 'veneno', 'salvaguardas contra Paralisado e Envenenado'], 'Dhampiro': nada, 'Sangue-Bruxo': nada,
        'Renascido': [sono, 'veneno', 'contra doença, Envenenado e salvaguardas contra a morte'],
        'Verdan': ['', '', 'salvaguardas de SAB e CAR'], 'Grung': ['dano de veneno e condição Envenenado', '', ''],
        'Eladrin': elfo, 'Elfo Marinho': elfo, 'Shadar-kai': [sono, 'necrótico', enc],
        'Duergar': ['', 'veneno', 'contra veneno, ilusões, Enfeitiçado e Paralisado'], 'Gnomo das Profundezas': ['', '', gnoM],
        'Giff': ['', '', 'testes e salvaguardas de FOR'], 'Hadozee': nada, 'Thri-kreen': nada };
    const D14 = { 'Aasimar': radi, 'Anão': anao14, 'Anão da Colina': anao14, 'Anão da Montanha': anao14, 'Elfo': elfo, 'Alto Elfo': elfo, 'Elfo da Floresta': elfo, 'Drow': elfo,
        'Halfling': ['', '', 'contra Amedrontado'], 'Halfling Pés Leves': ['', '', 'contra Amedrontado'], 'Halfling Robusto': ['', 'veneno', 'contra Amedrontado e veneno'],
        'Humano': nada, 'Draconato': ['', anc, ''], 'Gnomo': ['', '', gnoM], 'Gnomo da Floresta': ['', '', gnoM], 'Gnomo das Rochas': ['', '', gnoM],
        'Meio-Elfo': elfo, 'Meio-Orc': nada, 'Tiefling': ['', 'fogo', ''] };
    for (const [lista, T] of [['raca', D24], ['raca2014', D14]])
        for (const d of BASE[lista]) {
            const v = T[d.nomes[0]];
            if (!v)
                continue;
            const novas = ['Imunidades', 'Resistências a dano', 'Vantagens de defesa'].map((r, i) => `${r}: ${v[i] || 'nenhuma'}`);
            d.linhas = d.linhas.filter(l => !l.startsWith('Resistências:'));
            d.linhas.splice(d.linhas.findIndex(l => l.startsWith('Atributos:')) + 1, 0, ...novas);
        }
})();
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[-’']/g, ' ').replace(/\s+/g, ' ').trim();
const buscar = (lista, txt) => (BASE[lista] || []).find(d => d.nomes.some(n => norm(n) === norm(txt)));
// devolve as fichas encontradas como [edição, dados]; raças podem ter 2024 e 2014
const achar = (tipo, txt) => [['2024', buscar(tipo, txt)], ['2014', buscar(tipo + '2014', txt)]].filter(x => x[1]);
const partes = tipo => { const v = $(tipo).value; return (tipo === 'talento' ? v.split(/[,;+\/]/) : [v]).map(s => s.trim()).filter(Boolean); };
function marcar() { const mudo = !marcar.v; marcar.v = 1; for (const t of ['classe', 'raca', 'talento', 'antecedente']) {
    const p = partes(t), el = $(t), ok = p.length > 0 && p.every(x => achar(t, x).length);
    if (ok && !el.classList.contains('ok') && !mudo) {
        el.classList.remove('pisca');
        void el.offsetWidth;
        el.classList.add('pisca');
    }
    el.classList.toggle('ok', ok);
} }
function verInfo(tipo) {
    const alvo = $('info'), p = partes(tipo), nv = f.nv || 1;
    let h = '';
    for (const txt of p) {
        const fichas = achar(tipo, txt);
        if (!fichas.length) {
            h += `<p>“${esc(txt)}” não foi encontrado.</p>`;
            continue;
        }
        for (const [ed, d] of fichas) {
            h += `<h4>${d.nomes[0]}${tipo === 'raca' ? ` (${d.fonte || ed})` : ''}</h4>`;
            const hab = { A: [], P: [] };
            for (const l of d.linhas) {
                const c = l.split('|');
                if (c.length === 4) {
                    const [n, t, nome, desc] = c;
                    hab[t].push([+n, `<p class="${+n > nv ? 'fut' : ''}"><b>${+n > 1 ? 'Nv ' + n + ' · ' : ''}${nome}:</b> ${desc}</p>`]);
                }
                else {
                    const i = l.indexOf(':');
                    h += `<p${l.startsWith('Atributos') ? ' class="atrib"' : /^(Imunidades|Resistências|Vantagens de defesa)/.test(l) ? ' class="defesa"' : ''}><b>${l.slice(0, i)}:</b>${l.slice(i + 1)}</p>`;
                }
            }
            for (const [t, titulo] of [['A', 'Habilidades ativas'], ['P', 'Habilidades passivas']])
                if (hab[t].length)
                    h += `<h3>${titulo}</h3>` + hab[t].sort((a, b) => a[0] - b[0]).map(x => x[1]).join('');
        }
    }
    if (!p.length || p.some(x => !achar(tipo, x).length))
        h += `<p>Escreva um destes nomes no campo, em português ou inglês: ${[...new Set([...BASE[tipo], ...(BASE[tipo + '2014'] || [])].map(d => d.nomes[0]))].join(', ')}.</p>`;
    if (p.some(x => achar(tipo, x).length))
        h += `<small>${tipo === 'classe' ? 'Habilidades esmaecidas são de níveis acima do seu. O nome entre parênteses é a subclasse. ' : ''}${tipo === 'raca' ? 'Resumo: 2024 e 2014 são as regras básicas; os outros nomes indicam o livro de origem. Monsters of the Multiverse revisou várias raças e deixa os bônus à escolha: combine com o mestre qual versão usar.' : 'Resumo das regras básicas de 2024 do D&D Beyond (Wizards of the Coast).'}</small>`;
    alvo.innerHTML = h;
}
for (const t of ['classe', 'raca', 'talento', 'antecedente'])
    $(t).addEventListener('input', marcar);
marcar();
