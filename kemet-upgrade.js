/* ============================================================================
   KEMET STUDIO — MÓDULO DE NÍVEIS, OFICINA ENXUTA, CONTOS COM NEMES & CARTUCHOS
   Plug-and-play: mantém intactas as 820 questões, biblioteca e Supabase.
   ============================================================================ */
(function () {
    'use strict';

    // ==================== 1. SESSÕES POR NÍVEIS ====================
    const LEVELS = [
        { id: 'all', label: 'Todos (12)', units: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], desc: 'Visualize todas as 12 unidades da jornada completa.' },
        { id: 'n1', label: 'Nível 1 • Aprendiz', units: [0, 1], desc: 'Unidades 1–2: Alfabeto uniliteral, direção de leitura, cadrats e primeiras palavras.' },
        { id: 'n2', label: 'Nível 2 • Escriba', units: [2, 3, 4], desc: 'Unidades 3–5: Biliterais, triliterais de poder, determinativos, feminino e plural.' },
        { id: 'n3', label: 'Nível 3 • Sacerdote', units: [5, 6], desc: 'Unidades 6–7: Pronomes, genitivos, transposição honorífica e Panteão Egípcio.' },
        { id: 'n4', label: 'Nível 4 • Vizir', units: [7, 8], desc: 'Unidades 8–9: Verbos, Regra de Gunn, numerais, calendário e cartuchos célebres.' },
        { id: 'n5', label: 'Nível 5 • Casa da Vida', units: [9, 10, 11], desc: 'Unidades 10–12: Estelas funerárias, cidades sagradas de Kemet e dinastias reais.' }
    ];

    // ==================== 2. BARALHOS DE FLASHCARDS ====================
    const FLASHCARD_DECKS = {
        faulkner: {
            title: 'Léxico de Faulkner (Egípcio Médio)',
            source: 'Faulkner — A Concise Dictionary of Middle Egyptian',
            cards: [
                { g: '𓉐𓋹', tr: 'Pr-ꜥnḫ', pt: 'Casa da Vida (scriptorium do templo)', tag: 'Faulkner p. 110', tip: 'Centro de estudos onde escribas copiavam livros médicos, literários e sagrados.' },
                { g: '𓆄𓊤', tr: 'mꜣꜥ-ḫrw', pt: 'Justo de voz / Vindicado / Triunfante', tag: 'Faulkner p. 127', tip: 'Epíteto gravado após o nome de quem passava no julgamento do coração — e também de Hórus.' },
                { g: '𓌃𓊹', tr: 'mdw-nṯr', pt: 'Palavras do Deus / Escrita Sagrada', tag: 'Faulkner p. 151', tip: 'O nome que os próprios egípcios davam aos hieróglifos: literalmente "fala divina".' },
                { g: '𓄫𓏏𓄣', tr: 'ꜣwt-ỉb', pt: 'Alegria / Felicidade (lit. "coração amplo")', tag: 'Faulkner p. 2', tip: 'Expressão idiomática linda: ter o coração "longo/amplo" significa estar radiante.' },
                { g: '𓄣𓏤', tr: 'ỉb', pt: 'Coração, mente, entendimento e vontade', tag: 'Faulkner p. 18', tip: 'No Egito Antigo, o coração era a sede da memória, da razão e das emoções.' },
                { g: '𓂋𓐍𓐍𓏏𓏛', tr: 'rḫ-ḫt', pt: 'Sábio / Pessoa instruída ("conhecedor das coisas")', tag: 'Faulkner p. 188', tip: 'Aparece em textos clássicos como O Camponês Eloquente para elogiar quem domina o saber.' },
                { g: '𓅓𓆓𓄿𓏏𓏛', tr: 'mḏꜣt', pt: 'Rolo de papiro / Livro / Carta', tag: 'Faulkner p. 152', tip: 'Dá nome à "Casa dos Livros" (Pr-mḏꜣt = biblioteca) nos grandes templos.' },
                { g: '𓋹𓍑𓋴', tr: 'ꜥnḫ wḏꜣ snb', pt: 'Que viva, seja próspero e saudável!', tag: 'Faulkner p. 91', tip: 'Fórmula de proteção abreviada logo depois do nome do Faraó ou do palácio.' },
                { g: '𓊵𓏙𓇓', tr: 'ḥtp-dỉ-nsw', pt: 'Uma oferenda que o rei dá', tag: 'Faulkner p. 221', tip: 'Abertura clássica das estelas funerárias, com transposição honorífica de nsw (rei).' },
                { g: '𓆣𓂋', tr: 'ḫpr', pt: 'Vir a ser / Transformar-se / Acontecer', tag: 'Faulkner p. 232', tip: 'O escaravelho simboliza a própria ideia de existir, mudar e renascer.' },
                { g: '𓇳𓏤𓄤', tr: 'hrw nfr', pt: 'Dia feliz / Feriado / Celebração', tag: 'Faulkner p. 163', tip: 'Nos papiros, "fazer um dia feliz" (ỉr hrw nfr) era o convite para festejar a vida!' },
                { g: '𓈖𓎛𓇳𓎛', tr: 'nḥḥ ḏt', pt: 'Para todo o sempre', tag: 'Faulkner p. 170', tip: 'Une nḥḥ (eternidade cíclica do sol) e ḏt (eternidade imutável) para dizer "para sempre".' },
                { g: '𓄿𓏏𓇳', tr: 'ꜣt', pt: 'Instante / Momento', tag: 'Faulkner p. 1', tip: 'Usada na expressão "m km n ꜣt" — literalmente "num piscar de olhos"!' }
            ]
        },
        irmaos: {
            title: 'Vocabulário — Conto dos Dois Irmãos',
            source: 'Papiro d\'Orbiney (Moldenke, 1898)',
            cards: [
                { g: '𓌢𓈖𓀀𓏥𓏤𓏤', tr: 'snwy', pt: 'Dois irmãos', tag: 'Copta: son (ⲥⲟⲛ)', tip: 'Abre o conto apresentando Anúbis (o mais velho) e Bata (o mais novo).' },
                { g: '𓅐𓏏𓁐', tr: 'mwt', pt: 'Mãe', tag: 'Copta: maau (ⲙⲁⲁⲩ)', tip: 'Escrita com o abutre G14 — uma das palavras mais antigas e estáveis do idioma.' },
                { g: '𓇋𓏏𓆑𓀀', tr: 'ỉtf', pt: 'Pai', tag: 'Copta: iôt (ⲓⲱⲧ)', tip: 'A víbora 𓆑 faz parte da grafia tradicional da palavra "pai".' },
                { g: '𓈞𓏏𓁐', tr: 'ḥmt', pt: 'Esposa / Mulher', tag: 'Copta: hime (ϩⲓⲙⲉ)', tip: 'Combina o poço 𓈞 (ḥm), o pão feminino 𓏏 (t) e o determinativo de mulher 𓁐.' },
                { g: '𓅓𓋴𓎛𓆊', tr: 'msḥ', pt: 'Crocodilo', tag: 'Copta: emsah (ⲉⲙⲥⲁϩ)', tip: 'No conto, Rá-Harakhty enche um rio de crocodilos para salvar Bata do irmão.' },
                { g: '𓃒', tr: 'kꜣ', pt: 'Touro (Ápis)', tag: 'Gardiner E1', tip: 'Após ressuscitar, Bata se transforma em um touro sagrado com marcas misteriosas.' },
                { g: '𓏞𓉐𓌉', tr: 'sš pr-ḥḏ', pt: 'Escriba do Tesouro Real', tag: 'Colofão do Papiro', tip: 'pr-ḥḏ ("Casa Branca / da Prata") era o tesouro do Estado; título do escriba Qagabu.' }
            ]
        },
        n1: {
            title: 'Nível 1 • Aprendiz (Uniliterais & Base)',
            source: 'Unidades 1 e 2',
            cards: [
                { g: '𓄿', tr: 'ꜣ (a)', pt: 'Abutre-egípcio (aleph)', tag: 'Gardiner G1', tip: 'Primeira consoante do alfabeto egípcio; lemos como "a" suave.' },
                { g: '𓇋', tr: 'ỉ (i)', pt: 'Junco florido', tag: 'Gardiner M17', tip: 'Som de "i/y". Abre nomes como Anúbis (ỉnpw) e Amon (ỉmn).' },
                { g: '𓅓', tr: 'm', pt: 'Coruja • Preposição "em / como"', tag: 'Gardiner G17', tip: 'Um dos sinais mais fáceis de bater o olho e reconhecer em qualquer papiro.' },
                { g: '𓈖', tr: 'n', pt: 'Onda de água • "para / de" e passado', tag: 'Gardiner N35', tip: 'Liga substantivos ("de") e transforma verbos para o passado (.n).' },
                { g: '𓂋', tr: 'r', pt: 'Boca • Preposição "para / rumo a"', tag: 'Gardiner D21', tip: 'Sem traço é a preposição "r"; com traço (𓂋𓏤) significa literalmente "boca".' },
                { g: '𓏏', tr: 't', pt: 'Pão semicircular • Marca do feminino', tag: 'Gardiner X1', tip: 'Viu no fim de um nome ou adjetivo? Quase sempre indica gênero feminino.' },
                { g: '𓆎𓅓𓏏𓊖', tr: 'kmt', pt: 'Kemet — A Terra Negra (Egito)', tag: 'Geografia', tip: 'Referência ao solo escuro e fértil trazido pela cheia do Nilo.' }
            ]
        },
        n2: {
            title: 'Nível 2 • Escriba (Multi-literais & Determinativos)',
            source: 'Unidades 3 a 5',
            cards: [
                { g: '𓉐𓉻', tr: 'pr-ꜥꜣ', pt: 'A Grande Casa (Faraó)', tag: 'O1 + O29', tip: 'Começou designando o palácio real e passou a nomear o próprio soberano.' },
                { g: '𓋹𓊽𓌀', tr: 'ꜥnḫ ḏd wꜣs', pt: 'Vida, Estabilidade e Poder', tag: 'Tríade Real', tip: 'Os três grandes triliterais de bênção gravados nos templos.' },
                { g: '𓎟', tr: 'nb', pt: 'Antes = Senhor • Depois = Todo/Cada', tag: 'Gardiner V30', tip: 'Sem alça é nb; com alça lateral (𓎡) é o uniliteral k ("você").' },
                { g: '𓂻', tr: '(mudo)', pt: 'Determinativo de movimento / ir', tag: 'Gardiner D54', tip: 'Não tem som: apenas avisa ao leitor que a palavra envolve deslocamento.' },
                { g: '𓏛', tr: '(mudo)', pt: 'Determinativo de abstração / saber', tag: 'Gardiner Y1', tip: 'Rolo de papiro selado: acompanha ideias abstratas, escrita e conhecimento.' },
                { g: '𓇿𓇿', tr: 'tꜣwy', pt: 'As Duas Terras (Alto e Baixo Egito)', tag: 'Dual', tip: 'Repetir um sinal duas vezes forma o número dual.' }
            ]
        },
        n3: {
            title: 'Nível 3 • Sacerdote (Sintaxe & Deuses)',
            source: 'Unidades 6 e 7',
            cards: [
                { g: '𓇋𓈖𓎡𓀀', tr: 'ỉnk', pt: 'Eu (sou...)', tag: 'Pronome Indep.', tip: 'Sem verbo "ser" no presente: "ỉnk sš" = "Eu sou um escriba".' },
                { g: '𓊹𓍛', tr: 'ḥm-nṯr', pt: 'Sacerdote (Servo do Deus)', tag: 'Transp. Honorífica', tip: 'nṯr (deus) vem escrito na frente por respeito, mas é lido depois.' },
                { g: '𓁹𓊨𓀭', tr: 'ꜣsỉr', pt: 'Osíris (Senhor do Além)', tag: 'Panteão', tip: 'Combina o olho (D4) e o trono (Q1) antes do determinativo divino.' },
                { g: '𓅝', tr: 'ḏḥwty', pt: 'Thoth (Deus da Escrita e Sabedoria)', tag: 'Gardiner G26', tip: 'Patrono oficial dos escribas e guardião da palavra verdadeira.' },
                { g: '𓂀', tr: 'wḏꜣt', pt: 'Olho de Hórus (Udjat)', tag: 'Gardiner D10', tip: 'Símbolo de proteção, cura e também das frações de medida heqat.' }
            ]
        },
        n4: {
            title: 'Nível 4 • Vizir (Verbos, Números & Cartuchos)',
            source: 'Unidades 8 e 9',
            cards: [
                { g: '𓄔𓅓𓆑', tr: 'sḏm=f', pt: 'Ele ouve (Presente)', tag: 'Verbo-modelo', tip: 'Sem infixo .n, expressa presente/ação simples.' },
                { g: '𓄔𓅓𓈖𓆑', tr: 'sḏm.n=f', pt: 'Ele ouviu (Passado Narrativo)', tag: 'Infixo .n', tip: 'Inseriu 𓈖 (.n) entre a raiz e o pronome? Foi para o passado!' },
                { g: '𓂜𓄔𓅓𓆑', tr: 'n sḏm=f', pt: 'Ele NÃO ouviu (Regra de Gunn)', tag: 'Negação', tip: 'Com 𓂜 (n), o tempo inverte: sem .n nega o passado; com .n nega o presente.' },
                { g: '𓇳𓏠𓆣', tr: 'mn-ḫpr-rꜥ', pt: 'Menkheperre (Tutmés III)', tag: 'Cartucho Real', tip: '"Duradoura é a manifestação de Rá" — um dos cartuchos mais famosos.' },
                { g: '𓁨', tr: 'ḥḥ', pt: '1.000.000 (Um milhão / Eternidade)', tag: 'Gardiner C11', tip: 'O deus Heh ajoelhado erguendo os braços representa números incontáveis.' }
            ]
        },
        n5: {
            title: 'Nível 5 • Casa da Vida (Estelas & Cidades)',
            source: 'Unidades 10 a 12',
            cards: [
                { g: '𓉐𓂋𓏏𓊤', tr: 'prt-ḫrw', pt: 'Oferenda de voz', tag: 'Estelas', tip: 'Ao pronunciar a fórmula em voz alta, a oferenda se materializa no Além.' },
                { g: '𓏠𓈖𓄤𓉴𓊖', tr: 'mn-nfr', pt: 'Mênfis ("Estável e Belo")', tag: 'Baixo Egito', tip: 'O nome nasceu da pirâmide de Pepi I e inclui o sinal de pirâmide 𓉴.' },
                { g: '𓋆𓏏𓊖', tr: 'wꜣst', pt: 'Tebas (Waset)', tag: 'Alto Egito', tip: 'Grande capital de Amon no Reino Novo (atual Luxor).' },
                { g: '𓍋𓃀𓈋𓊖', tr: 'ꜣbḏw', pt: 'Abidos', tag: 'Alto Egito', tip: 'Cidade sagrada de Osíris e local da célebre Tábua Genealógica de Abidos.' },
                { g: '𓃰𓊖', tr: 'ꜣbw', pt: 'Elefantina (Fronteira Sul)', tag: '1º Nomo', tip: 'Escrita literalmente com o elefante 𓃰 + o sinal de cidade 𓊖.' }
            ]
        }
    };

    // ==================== 3. CONTOS COM O NEMES — O CONTO DOS DOIS IRMÃOS ====================
    // Baseado no Papiro d'Orbiney (British Museum) — edição de Charles E. Moldenke (1898)
    const NEMES_STORY_CHAPTERS = [
        {
            num: 1,
            title: 'Anúbis, Bata e a Vida no Campo',
            ref: 'Papiro d\'Orbiney • Pág. I, linhas 1–12',
            nemesIntro: 'Senta aqui que essa história tem mais de 3.200 anos e parece novela das nove! O papiro abre em tinta vermelha — como todo bom conto egípcio — apresentando dois irmãos inseparáveis que trabalhavam juntos na fazenda:',
            // Texto com marcadores {{chave}} que viram palavras clicáveis na narração
            storyHtml: '{{abertura}} existiam {{irmaos}} da mesma {{mae}} e do mesmo pai: o mais velho se chamava {{anubis}}, tinha sua própria {{casa}} e uma esposa, enquanto o caçula, {{bata}}, cuidava do gado, arava os campos e fazia pão todo amanhecer. O papiro conta que Bata era tão dedicado que até entendia quando as vacas lhe falavam onde estava o melhor pasto!',
            keywords: {
                abertura: {
                    label: 'Era uma vez',
                    g: '𓐍𓂋𓇋𓂋',
                    tr: 'ḫr ỉr',
                    pt: 'Era uma vez / Aconteceu que...',
                    rubric: true,
                    breakdown: '𓐍𓂋 (partícula narrativa ḫr) + 𓇋𓂋 (ỉr = "quando / quanto a")',
                    coptic: '— (expressão literária)',
                    note: 'Os escribas trocavam o pincel para tinta VERMELHA (rubrica) toda vez que começavam um capítulo novo — era o "negrito" do Egito Antigo!'
                },
                irmaos: {
                    label: 'dois irmãos',
                    g: '𓌢𓈖𓀀𓏥𓏤𓏤',
                    tr: 'snwy',
                    pt: 'Dois irmãos',
                    rubric: false,
                    breakdown: '𓌢 (biliteral sn) + 𓈖 (comp. n) + 𓀀 (det. homem) + marca de dual (2)',
                    coptic: 'son (ⲥⲟⲛ)',
                    note: 'A palavra "sn" (irmão) atravessou milênios e chegou praticamente igual ao idioma copta!'
                },
                mae: {
                    label: 'mãe',
                    g: '𓅐𓏏𓁐',
                    tr: 'mwt',
                    pt: 'Mãe',
                    rubric: false,
                    breakdown: '𓅐 (abutre = mwt) + 𓏏 (feminino -t) + 𓁐 (det. mulher)',
                    coptic: 'maau (ⲙⲁⲁⲩ)',
                    note: 'Na linha 1 do papiro original, o escriba usa uma forma cursiva hierática bem curiosa do abutre para escrever "mãe".'
                },
                anubis: {
                    label: 'Anúbis',
                    g: '𓇋𓈖𓊪𓅱𓀭',
                    tr: 'Ỉnpw',
                    pt: 'Anúbis (o irmão mais velho)',
                    rubric: false,
                    breakdown: '𓇋 (ỉ) + 𓈖 (n) + 𓊪 (p) + 𓅱 (w) + 𓀭 (det. divino)',
                    coptic: 'Anoup (ⲁⲛⲟⲩⲡ)',
                    note: 'Mesmo sendo um fazendeiro no conto, o personagem leva o nome (e o determinativo divino!) do grande deus guardião.'
                },
                casa: {
                    label: 'casa',
                    g: '𓉐𓏤',
                    tr: 'pr',
                    pt: 'Casa / Propriedade',
                    rubric: false,
                    breakdown: '𓉐 (planta baixa = pr) + 𓏤 (traço Z1 indicando objeto literal)',
                    coptic: 'pê / êi (ⲡⲏ)',
                    note: 'O mesmo sinal 𓉐 combinado com 𓉻 (grande) forma Pr-ꜥꜣ ("A Grande Casa" = Faraó).'
                },
                bata: {
                    label: 'Bata',
                    g: '𓃀𓄿𓏏𓄿𓀭',
                    tr: 'Bꜣtꜣ',
                    pt: 'Bata (o irmão mais novo)',
                    rubric: false,
                    breakdown: '𓃀 (b) + 𓄿 (ꜣ) + 𓏏 (t) + 𓄿 (ꜣ) + 𓀭 (det. divino)',
                    coptic: '— (nome próprio)',
                    note: 'Bata também era uma antiga divindade pastoral do Alto Egito — por isso o nome dele carrega o determinativo divino!'
                }
            }
        },
        {
            num: 2,
            title: 'A Cilada e o Rio de Crocodilos',
            ref: 'Papiro d\'Orbiney • Págs. IV–VI, linhas 44–61',
            nemesIntro: 'Aqui o clima esquenta! A esposa de Anúbis tentou seduzir Bata; como ele recusou por lealdade ao irmão, ela inventou uma mentira terrível. Furioso, Anúbis se escondeu atrás da porta do estábulo com uma faca! Sorte que a vaca líder avisou Bata a tempo:',
            storyHtml: 'Bata largou sua carga e saiu correndo, com Anúbis atrás dele. Sem saída, o jovem clamou ao deus-sol {{rah}}, pedindo que ele julgasse segundo a {{verdade}} entre o culpado e o inocente. Na mesma hora, o deus ouviu sua prece e fez surgir uma grande {{agua}} infestada de {{crocodilos}} entre os dois irmãos!',
            keywords: {
                rah: {
                    label: 'Rá-Harakhty',
                    g: '𓇳𓅃𓈌𓏤𓏤𓀭',
                    tr: 'Rꜥ-Ḥr-ꜣḫty',
                    pt: 'Rá-Harakhty ("Hórus dos Dois Horizontes")',
                    rubric: false,
                    breakdown: '𓇳 (Rá) + 𓅃 (Hórus) + 𓈌𓏤𓏤 (Dois Horizontes) + 𓀭 (deus)',
                    coptic: 'Rê (ⲣⲏ)',
                    note: 'É a forma solar invocada para fazer justiça rápida quando um inocente está em perigo.'
                },
                verdade: {
                    label: 'verdade',
                    g: '𓆄𓏏𓏛',
                    tr: 'mꜣꜥt',
                    pt: 'Verdade / Justiça (Maat)',
                    rubric: false,
                    breakdown: '𓆄 (pena = mꜣꜥ) + 𓏏 (fem. -t) + 𓏛 (det. conceito abstrato)',
                    coptic: 'me / mêi (ⲙⲉ)',
                    note: 'A mesma Pena de Maat que dá nome ao Kemet Studio! Bata pede um julgamento justo diante do sol.'
                },
                agua: {
                    label: 'grande água (rio)',
                    g: '𓈗𓉻',
                    tr: 'mw ꜥꜣ',
                    pt: 'Grande água / Grande rio',
                    rubric: false,
                    breakdown: '𓈗 (três ondas = mw, "água") + 𓉻 (coluna = ꜥꜣ, "grande")',
                    coptic: 'moou (ⲙⲟⲟⲩ)',
                    note: 'Repare na regra de ouro que você aprendeu na Trilha: o adjetivo 𓉻 ("grande") vem DEPOIS do substantivo 𓈗 ("água")!'
                },
                crocodilos: {
                    label: 'crocodilos',
                    g: '𓅓𓋴𓎛𓆊𓏥',
                    tr: 'msḥw',
                    pt: 'Crocodilos',
                    rubric: false,
                    breakdown: '𓅓 (m) + 𓋴 (s) + 𓎛 (ḥ) + 𓆊 (det. crocodilo) + 𓏥 (plural)',
                    coptic: 'emsah (ⲉⲙⲥⲁϩ)',
                    note: 'O determinativo 𓆊 (I3) entrega o bicho de cara! Do outro lado da margem, Bata conseguiu contar toda a verdade em segurança.'
                }
            }
        },
        {
            num: 3,
            title: 'O Coração na Árvore e as Sete Hathors',
            ref: 'Papiro d\'Orbiney • Págs. VII–IX, linhas 70–88',
            nemesIntro: 'Depois de provar sua inocência, Bata partiu para o Vale do Cedro (ou da Acácia) e explicou ao irmão arrependido um segredo mágico sobre sua própria vida — e os deuses resolveram ajudá-lo:',
            storyHtml: 'Bata avisou que esconderia seu próprio {{coracao}} na flor mais alta da {{arvore}} sagrada: se um dia a cortassem e a {{cerveja}} de Anúbis espumasse no jarro, era o sinal para ir procurá-lo! Vendo Bata tão solitário, o deus oleiro {{khnum}} moldou para ele a mulher mais bela de toda a terra — mas as Sete {{hathors}} profetizaram que ela traria sua morte.',
            keywords: {
                coracao: {
                    label: 'coração',
                    g: '𓄣𓏤𓆑',
                    tr: 'ỉb=f / ḥꜣty=f',
                    pt: 'O coração dele',
                    rubric: false,
                    breakdown: '𓄣 (coração) + 𓏤 (literal) + 𓆑 (pronome sufixo =f, "dele")',
                    coptic: 'hêt (ϩⲏⲧ)',
                    note: 'Um dos motivos mais antigos de "alma externa" na literatura mundial — muito antes dos contos de fadas europeus!'
                },
                arvore: {
                    label: 'árvore sagrada',
                    g: '𓂝𓈙𓆭',
                    tr: 'ꜥš',
                    pt: 'Cedro / Acácia (árvore alta)',
                    rubric: false,
                    breakdown: '𓂝 (ꜥ) + 𓈙 (š) + 𓆭 (det. árvore M1)',
                    coptic: '—',
                    note: 'Moldenke traduz como "acácia"; muitos egiptólogos modernos traduzem ꜥš como "cedro/pinheiro" das montanhas do Líbano.'
                },
                cerveja: {
                    label: 'cerveja',
                    g: '𓎛𓈖𓈎𓏏𓏊',
                    tr: 'ḥnqt',
                    pt: 'Cerveja',
                    rubric: false,
                    breakdown: '𓎛 (ḥ) + 𓈖 (n) + 𓈎 (q) + 𓏏 (t) + 𓏊 (det. jarro de cerveja)',
                    coptic: 'hnke (ϩⲛⲕⲉ)',
                    note: 'A cerveja espumar no jarro virou o "alerta mágico" para Anúbis correr até o vale e salvar o irmão.'
                },
                khnum: {
                    label: 'Khnum',
                    g: '𓁝𓏌𓅓𓀭',
                    tr: 'Ḫnmw',
                    pt: 'Deus Khnum (o Oleiro)',
                    rubric: false,
                    breakdown: '𓁝 (deus com cabeça de carneiro) + 𓏌 (nw) + 𓅓 (m) + 𓀭 (deus)',
                    coptic: 'Khnoum',
                    note: 'Na mitologia egípcia, Khnum modelava o corpo e o Ka dos seres humanos no seu torno de oleiro.'
                },
                hathors: {
                    label: 'Sete Hathors',
                    g: '𓉗𓏏𓅃𓁐𓏥',
                    tr: 'Ḥwt-Ḥr (7)',
                    pt: 'As Sete Hathors (fadas do destino)',
                    rubric: false,
                    breakdown: '𓉗 (mansão ḥwt) + 𓅃 (Hórus ḥr) = "Mansão de Hórus" + plural',
                    coptic: 'Hathôr (ϩⲁⲑⲱⲣ)',
                    note: 'As Sete Hathors visitavam recém-nascidos para decretar o destino — exatamente como as "fadas madrinhas" dos contos clássicos!'
                }
            }
        },
        {
            num: 4,
            title: 'A Ressurreição, o Touro e as Duas Árvores',
            ref: 'Papiro d\'Orbiney • Págs. XIII–XVIII, linhas 123–168',
            nemesIntro: 'A profecia se cumpriu: uma mecha perfumada do cabelo da esposa flutuou pelo rio até o palácio do Faraó, que a levou como rainha. Ela mandou cortar a árvore e Bata morreu! Mas Anúbis buscou o coração por anos até achá-lo e colocá-lo em água fresca:',
            storyHtml: 'Assim que o coração bebeu a água limpa, Bata voltou a {{viver}}! Então ele se transformou num majestoso {{touro}} sagrado, carregou Anúbis nas costas até o palácio de {{farao}} e revelou quem era para a rainha traidora. Ela mandou abater o touro, mas duas gotas de {{sangue}} caíram junto aos portões do palácio e brotaram em duas grandes árvores perseas!',
            keywords: {
                viver: {
                    label: 'viver',
                    g: '𓋹𓈖𓐍',
                    tr: 'ꜥnḫ',
                    pt: 'Viver / Vida (Ankh)',
                    rubric: false,
                    breakdown: '𓋹 (triliteral ꜥnḫ) + 𓈖 (comp. n) + 𓐍 (comp. ḫ)',
                    coptic: 'ônḫ (ⲱⲛϩ)',
                    note: 'Os complementos fonéticos 𓈖 e 𓐍 confirmam o final do triliteral 𓋹 sem repetir o som!'
                },
                touro: {
                    label: 'touro',
                    g: '𓃒𓏤',
                    tr: 'kꜣ',
                    pt: 'Touro (Ápis)',
                    rubric: false,
                    breakdown: '𓃒 (ideograma E1 = touro) + 𓏤 (traço literal)',
                    coptic: '—',
                    note: 'No conto, Bata vira um touro com marcas sagradas que encanta o Faraó — e ainda rende ouro e prata de recompensa para Anúbis.'
                },
                farao: {
                    label: 'Faraó',
                    g: '𓉐𓉻𓋹𓍑𓋴',
                    tr: 'Pr-ꜥꜣ ꜥnḫ wḏꜣ snb',
                    pt: 'Faraó (Vida, Prosperidade e Saúde!)',
                    rubric: false,
                    breakdown: '𓉐𓉻 ("Grande Casa") + 𓋹𓍑𓋴 (bênção protetora padrão)',
                    coptic: 'P-rro (ⲡⲣⲣⲟ)',
                    note: 'Repare que no papiro, toda vez que se escreve "Faraó", o escriba cola a bênção 𓋹𓍑𓋴 logo ao lado por respeito!'
                },
                sangue: {
                    label: 'sangue',
                    g: '𓋴𓈖𓆑𓂐𓏥',
                    tr: 'snf',
                    pt: 'Sangue',
                    rubric: false,
                    breakdown: '𓋴 (s) + 𓈖 (n) + 𓆑 (f) + det. líquido/plural',
                    coptic: 'snof (ⲥⲛⲟϥ)',
                    note: 'Curiosidade de Moldenke: na linha 152 o escriba esqueceu a víbora 𓆑 por distração e escreveu só "sn" em vez de "snf"!'
                }
            }
        },
        {
            num: 5,
            title: 'Bata Faraó e a Assinatura do Escriba Annana',
            ref: 'Papiro d
