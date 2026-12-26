/* ============================================================================
   KEMET STUDIO — SESSÕES POR NÍVEIS, OFICINA (TREINO) & CARTUCHOS (v3)
   Módulo independente: preserva as 820 questões, biblioteca e Supabase.
   ============================================================================ */
(function () {
    "use strict";

    // ==================== 1. SESSÕES POR NÍVEIS ====================
    const LEVELS = [
        { id: "all", label: "Todos (12)", units: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], desc: "Visualize todas as 12 unidades da jornada completa." },
        { id: "n1", label: "Nível 1 • Aprendiz", units: [0, 1], desc: "Unidades 1–2: Alfabeto uniliteral, direção de leitura, cadrats e primeiras palavras." },
        { id: "n2", label: "Nível 2 • Escriba", units: [2, 3, 4], desc: "Unidades 3–5: Biliterais, triliterais de poder, determinativos, feminino e plural." },
        { id: "n3", label: "Nível 3 • Sacerdote", units: [5, 6], desc: "Unidades 6–7: Pronomes, genitivos, transposição honorífica e Panteão Egípcio." },
        { id: "n4", label: "Nível 4 • Vizir", units: [7, 8], desc: "Unidades 8–9: Verbos, Regra de Gunn, numerais, calendário e cartuchos célebres." },
        { id: "n5", label: "Nível 5 • Casa da Vida", units: [9, 10, 11], desc: "Unidades 10–12: Estelas funerárias, cidades sagradas de Kemet e dinastias reais." }
    ];

    // ==================== 2. BARALHOS DE FLASHCARDS ====================
    const FLASHCARD_DECKS = {
        faulkner: {
            title: "Léxico de Faulkner (Egípcio Médio)",
            source: "Faulkner — A Concise Dictionary of Middle Egyptian",
            cards: [
                { g: "𓉐𓋹", tr: "Pr-ꜥnḫ", pt: "Casa da Vida (scriptorium do templo)", tag: "Faulkner p. 110", tip: "Centro de estudos onde escribas copiavam livros médicos, literários e sagrados." },
                { g: "𓆄𓊤", tr: "mꜣꜥ-ḫrw", pt: "Justo de voz / Vindicado / Triunfante", tag: "Faulkner p. 127", tip: "Epíteto gravado após o nome de quem passava no julgamento do coração — e também de Hórus." },
                { g: "𓌃𓊹", tr: "mdw-nṯr", pt: "Palavras do Deus / Escrita Sagrada", tag: "Faulkner p. 151", tip: "O nome que os próprios egípcios davam aos hieróglifos: literalmente fala divina." },
                { g: "𓄫𓏏𓄣", tr: "ꜣwt-ỉb", pt: "Alegria / Felicidade (coração amplo)", tag: "Faulkner p. 2", tip: "Expressão idiomática clássica: ter o coração longo/amplo significa estar radiante." },
                { g: "𓄣𓏤", tr: "ỉb", pt: "Coração, mente, entendimento e vontade", tag: "Faulkner p. 18", tip: "No Egito Antigo, o coração era a sede da memória, da razão e das emoções." },
                { g: "𓂋𓐍𓐍𓏏𓏛", tr: "rḫ-ḫt", pt: "Sábio / Pessoa instruída", tag: "Faulkner p. 188", tip: "Aparece em textos clássicos como O Camponês Eloquente para elogiar quem domina o saber." },
                { g: "𓅓𓆓𓄿𓏏𓏛", tr: "mḏꜣt", pt: "Rolo de papiro / Livro / Carta", tag: "Faulkner p. 152", tip: "Dá nome à Casa dos Livros (Pr-mḏꜣt = biblioteca) nos grandes templos." },
                { g: "𓋹𓍑𓋴", tr: "ꜥnḫ wḏꜣ snb", pt: "Que viva, seja próspero e saudável!", tag: "Faulkner p. 91", tip: "Fórmula de proteção abreviada logo depois do nome do Faraó ou do palácio." },
                { g: "𓊵𓏙𓇓", tr: "ḥtp-dỉ-nsw", pt: "Uma oferenda que o rei dá", tag: "Faulkner p. 221", tip: "Abertura clássica das estelas funerárias, com transposição honorífica de nsw (rei)." },
                { g: "𓆣𓂋", tr: "ḫpr", pt: "Vir a ser / Transformar-se / Acontecer", tag: "Faulkner p. 232", tip: "O escaravelho simboliza a própria ideia de existir, mudar e renascer." },
                { g: "𓇳𓏤𓄤", tr: "hrw nfr", pt: "Dia feliz / Feriado / Celebração", tag: "Faulkner p. 163", tip: "Nos papiros, fazer um dia feliz (ỉr hrw nfr) era o convite para festejar a vida!" },
                { g: "𓈖𓎛𓇳𓎛", tr: "nḥḥ ḏt", pt: "Para todo o sempre", tag: "Faulkner p. 170", tip: "Une nḥḥ (eternidade cíclica do sol) e ḏt (eternidade imutável) para dizer para sempre." },
                { g: "𓄿𓏏𓇳", tr: "ꜣt", pt: "Instante / Momento", tag: "Faulkner p. 1", tip: "Usada na expressão m km n ꜣt — literalmente num piscar de olhos!" }
            ]
        },
        irmaos: {
            title: "Vocabulário — Conto dos Dois Irmãos",
            source: "Papiro d'Orbiney (Moldenke, 1898)",
            cards: [
                { g: "𓌢𓈖𓀀𓏥𓏤𓏤", tr: "snwy", pt: "Dois irmãos", tag: "Copta: son (ⲥⲟⲛ)", tip: "Abre o conto apresentando Anúbis (o mais velho) e Bata (o mais novo)." },
                { g: "𓅐𓏏𓁐", tr: "mwt", pt: "Mãe", tag: "Copta: maau (ⲙⲁⲁⲩ)", tip: "Escrita com o abutre G14 — uma das palavras mais antigas e estáveis do idioma." },
                { g: "𓇋𓏏𓆑𓀀", tr: "ỉtf", pt: "Pai", tag: "Copta: iôt (ⲓⲱⲧ)", tip: "A víbora 𓆑 faz parte da grafia tradicional da palavra pai." },
                { g: "𓈞𓏏𓁐", tr: "ḥmt", pt: "Esposa / Mulher", tag: "Copta: hime (ϩⲓⲙⲉ)", tip: "Combina o poço 𓈞 (ḥm), o pão feminino 𓏏 (t) e o determinativo de mulher 𓁐." },
                { g: "𓅓𓋴𓎛𓆊", tr: "msḥ", pt: "Crocodilo", tag: "Copta: emsah (ⲉⲙⲥⲁϩ)", tip: "No conto, Rá-Harakhty enche um rio de crocodilos para salvar Bata do irmão." },
                { g: "𓃒", tr: "kꜣ", pt: "Touro (Ápis)", tag: "Gardiner E1", tip: "Após ressuscitar, Bata se transforma em um touro sagrado com marcas misteriosas." },
                { g: "𓏞𓉐𓌉", tr: "sš pr-ḥḏ", pt: "Escriba do Tesouro Real", tag: "Colofão do Papiro", tip: "pr-ḥḏ (Casa Branca / da Prata) era o tesouro do Estado; título do escriba Qagabu." }
            ]
        },
        n1: {
            title: "Nível 1 • Aprendiz (Uniliterais & Base)",
            source: "Unidades 1 e 2",
            cards: [
                { g: "𓄿", tr: "ꜣ (a)", pt: "Abutre-egípcio (aleph)", tag: "Gardiner G1", tip: "Primeira consoante do alfabeto egípcio; lemos como a suave." },
                { g: "𓇋", tr: "ỉ (i)", pt: "Junco florido", tag: "Gardiner M17", tip: "Som de i/y. Abre nomes como Anúbis (ỉnpw) e Amon (ỉmn)." },
                { g: "𓅓", tr: "m", pt: "Coruja • Preposição em / como", tag: "Gardiner G17", tip: "Um dos sinais mais fáceis de bater o olho e reconhecer em qualquer papiro." },
                { g: "𓈖", tr: "n", pt: "Onda de água • para / de e passado", tag: "Gardiner N35", tip: "Liga substantivos (de) e transforma verbos para o passado (.n)." },
                { g: "𓂋", tr: "r", pt: "Boca • Preposição para / rumo a", tag: "Gardiner D21", tip: "Sem traço é a preposição r; com traço (𓂋𓏤) significa literalmente boca." },
                { g: "𓏏", tr: "t", pt: "Pão semicircular • Marca do feminino", tag: "Gardiner X1", tip: "Viu no fim de um nome ou adjetivo? Quase sempre indica gênero feminino." },
                { g: "𓆎𓅓𓏏𓊖", tr: "kmt", pt: "Kemet — A Terra Negra (Egito)", tag: "Geografia", tip: "Referência ao solo escuro e fértil trazido pela cheia do Nilo." }
            ]
        },
        n2: {
            title: "Nível 2 • Escriba (Multi-literais & Determinativos)",
            source: "Unidades 3 a 5",
            cards: [
                { g: "𓉐𓉻", tr: "pr-ꜥꜣ", pt: "A Grande Casa (Faraó)", tag: "O1 + O29", tip: "Começou designando o palácio real e passou a nomear o próprio soberano." },
                { g: "𓋹𓊽𓌀", tr: "ꜥnḫ ḏd wꜣs", pt: "Vida, Estabilidade e Poder", tag: "Tríade Real", tip: "Os três grandes triliterais de bênção gravados nos templos." },
                { g: "𓎟", tr: "nb", pt: "Antes = Senhor • Depois = Todo/Cada", tag: "Gardiner V30", tip: "Sem alça é nb; com alça lateral (𓎡) é o uniliteral k (você)." },
                { g: "𓂻", tr: "(mudo)", pt: "Determinativo de movimento / ir", tag: "Gardiner D54", tip: "Não tem som: apenas avisa ao leitor que a palavra envolve deslocamento." },
                { g: "𓏛", tr: "(mudo)", pt: "Determinativo de abstração / saber", tag: "Gardiner Y1", tip: "Rolo de papiro selado: acompanha ideias abstratas, escrita e conhecimento." },
                { g: "𓇿𓇿", tr: "tꜣwy", pt: "As Duas Terras (Alto e Baixo Egito)", tag: "Dual", tip: "Repetir um sinal duas vezes forma o número dual." }
            ]
        },
        n3: {
            title: "Nível 3 • Sacerdote (Sintaxe & Deuses)",
            source: "Unidades 6 e 7",
            cards: [
                { g: "𓇋𓈖𓎡𓀀", tr: "ỉnk", pt: "Eu (sou...)", tag: "Pronome Indep.", tip: "Sem verbo ser no presente: ỉnk sš = Eu sou um escriba." },
                { g: "𓊹𓍛", tr: "ḥm-nṯr", pt: "Sacerdote (Servo do Deus)", tag: "Transp. Honorífica", tip: "nṯr (deus) vem escrito na frente por respeito, mas é lido depois." },
                { g: "𓁹𓊨𓀭", tr: "ꜣsỉr", pt: "Osíris (Senhor do Além)", tag: "Panteão", tip: "Combina o olho (D4) e o trono (Q1) antes do determinativo divino." },
                { g: "𓅝", tr: "ḏḥwty", pt: "Thoth (Deus da Escrita e Sabedoria)", tag: "Gardiner G26", tip: "Patrono oficial dos escribas e guardião da palavra verdadeira." },
                { g: "𓂀", tr: "wḏꜣt", pt: "Olho de Hórus (Udjat)", tag: "Gardiner D10", tip: "Símbolo de proteção, cura e também das frações de medida heqat." }
            ]
        },
        n4: {
            title: "Nível 4 • Vizir (Verbos, Números & Cartuchos)",
            source: "Unidades 8 e 9",
            cards: [
                { g: "𓄔𓅓𓆑", tr: "sḏm=f", pt: "Ele ouve (Presente)", tag: "Verbo-modelo", tip: "Sem infixo .n, expressa presente/ação simples." },
                { g: "𓄔𓅓𓈖𓆑", tr: "sḏm.n=f", pt: "Ele ouviu (Passado Narrativo)", tag: "Infixo .n", tip: "Inseriu 𓈖 (.n) entre a raiz e o pronome? Foi para o passado!" },
                { g: "𓂜𓄔𓅓𓆑", tr: "n sḏm=f", pt: "Ele NÃO ouviu (Regra de Gunn)", tag: "Negação", tip: "Com 𓂜 (n), o tempo inverte: sem .n nega o passado; com .n nega o presente." },
                { g: "𓇳𓏠𓆣", tr: "mn-ḫpr-rꜥ", pt: "Menkheperre (Tutmés III)", tag: "Cartucho Real", tip: "Duradoura é a manifestação de Rá — um dos cartuchos mais famosos." },
                { g: "𓁨", tr: "ḥḥ", pt: "1.000.000 (Um milhão / Eternidade)", tag: "Gardiner C11", tip: "O deus Heh ajoelhado erguendo os braços representa números incontáveis." }
            ]
        },
        n5: {
            title: "Nível 5 • Casa da Vida (Estelas & Cidades)",
            source: "Unidades 10 a 12",
            cards: [
                { g: "𓉐𓂋𓏏𓊤", tr: "prt-ḫrw", pt: "Oferenda de voz", tag: "Estelas", tip: "Ao pronunciar a fórmula em voz alta, a oferenda se materializa no Além." },
                { g: "𓏠𓈖𓄤𓉴𓊖", tr: "mn-nfr", pt: "Mênfis (Estável e Belo)", tag: "Baixo Egito", tip: "O nome nasceu da pirâmide de Pepi I e inclui o sinal de pirâmide 𓉴." },
                { g: "𓋆𓏏𓊖", tr: "wꜣst", pt: "Tebas (Waset)", tag: "Alto Egito", tip: "Grande capital de Amon no Reino Novo (atual Luxor)." },
                { g: "𓍋𓃀𓈋𓊖", tr: "ꜣbḏw", pt: "Abidos", tag: "Alto Egito", tip: "Cidade sagrada de Osíris e local da célebre Tábua Genealógica de Abidos." },
                { g: "𓃰𓊖", tr: "ꜣbw", pt: "Elefantina (Fronteira Sul)", tag: "1º Nomo", tip: "Escrita literalmente com o elefante 𓃰 + o sinal de cidade 𓊖." }
            ]
        }
    };

    // ==================== 3. CONTOS COM O NEMES — O CONTO DOS DOIS IRMÃOS ====================
    const NEMES_STORY_CHAPTERS = [
        {
            num: 1,
            title: "Anúbis, Bata e a Vida no Campo",
            ref: "Papiro d'Orbiney • Pág. I, linhas 1–12",
            nemesIntro: "Senta aqui que essa história tem mais de 3.200 anos e parece novela das nove! O papiro abre em tinta vermelha — como todo bom conto egípcio — apresentando dois irmãos inseparáveis que trabalhavam juntos na fazenda:",
            storyHtml: "{{abertura}} existiam {{irmaos}} da mesma {{mae}} e do mesmo pai: o mais velho se chamava {{anubis}}, tinha sua própria {{casa}} e uma esposa, enquanto o caçula, {{bata}}, cuidava do gado, arava os campos e fazia pão todo amanhecer. O papiro conta que Bata era tão dedicado que até entendia quando as vacas lhe falavam onde estava o melhor pasto!",
            keywords: {
                abertura: {
                    label: "Era uma vez",
                    g: "𓐍𓂋𓇋𓂋",
                    tr: "ḫr ỉr",
                    pt: "Era uma vez / Aconteceu que...",
                    rubric: true,
                    breakdown: "𓐍𓂋 (partícula narrativa ḫr) + 𓇋𓂋 (ỉr = quando / quanto a)",
                    coptic: "— (expressão literária)",
                    note: "Os escribas trocavam o pincel para tinta VERMELHA (rubrica) toda vez que começavam um capítulo novo — era o negrito do Egito Antigo!"
                },
                irmaos: {
                    label: "dois irmãos",
                    g: "𓌢𓈖𓀀𓏥𓏤𓏤",
                    tr: "snwy",
                    pt: "Dois irmãos",
                    rubric: false,
                    breakdown: "𓌢 (biliteral sn) + 𓈖 (comp. n) + 𓀀 (det. homem) + marca de dual (2)",
                    coptic: "son (ⲥⲟⲛ)",
                    note: "A palavra sn (irmão) atravessou milênios e chegou praticamente igual ao idioma copta!"
                },
                mae: {
                    label: "mãe",
                    g: "𓅐𓏏𓁐",
                    tr: "mwt",
                    pt: "Mãe",
                    rubric: false,
                    breakdown: "𓅐 (abutre = mwt) + 𓏏 (feminino -t) + 𓁐 (det. mulher)",
                    coptic: "maau (ⲙⲁⲁⲩ)",
                    note: "Na linha 1 do papiro original, o escriba usa uma forma cursiva hierática bem curiosa do abutre para escrever mãe."
                },
                anubis: {
                    label: "Anúbis",
                    g: "𓇋𓈖𓊪𓅱𓀭",
                    tr: "Ỉnpw",
                    pt: "Anúbis (o irmão mais velho)",
                    rubric: false,
                    breakdown: "𓇋 (ỉ) + 𓈖 (n) + 𓊪 (p) + 𓅱 (w) + 𓀭 (det. divino)",
                    coptic: "Anoup (ⲁⲛⲟⲩⲡ)",
                    note: "Mesmo sendo um fazendeiro no conto, o personagem leva o nome e o determinativo divino do grande deus guardião."
                },
                casa: {
                    label: "casa",
                    g: "𓉐𓏤",
                    tr: "pr",
                    pt: "Casa / Propriedade",
                    rubric: false,
                    breakdown: "𓉐 (planta baixa = pr) + 𓏤 (traço Z1 indicando objeto literal)",
                    coptic: "pê / êi (ⲡⲏ)",
                    note: "O mesmo sinal 𓉐 combinado com 𓉻 (grande) forma Pr-ꜥꜣ (A Grande Casa = Faraó)."
                },
                bata: {
                    label: "Bata",
                    g: "𓃀𓄿𓏏𓄿𓀭",
                    tr: "Bꜣtꜣ",
                    pt: "Bata (o irmão mais novo)",
                    rubric: false,
                    breakdown: "𓃀 (b) + 𓄿 (ꜣ) + 𓏏 (t) + 𓄿 (ꜣ) + 𓀭 (det. divino)",
                    coptic: "— (nome próprio)",
                    note: "Bata também era uma antiga divindade pastoral do Alto Egito — por isso o nome dele carrega o determinativo divino!"
                }
            }
        },
        {
            num: 2,
            title: "A Cilada e o Rio de Crocodilos",
            ref: "Papiro d'Orbiney • Págs. IV–VI, linhas 44–61",
            nemesIntro: "Aqui o clima esquenta! A esposa de Anúbis tentou seduzir Bata; como ele recusou por lealdade ao irmão, ela inventou uma mentira terrível. Furioso, Anúbis se escondeu atrás da porta do estábulo com uma faca! Sorte que a vaca líder avisou Bata a tempo:",
            storyHtml: "Bata largou sua carga e saiu correndo, com Anúbis atrás dele. Sem saída, o jovem clamou ao deus-sol {{rah}}, pedindo que ele julgasse segundo a {{verdade}} entre o culpado e o inocente. Na mesma hora, o deus ouviu sua prece e fez surgir uma grande {{agua}} infestada de {{crocodilos}} entre os dois irmãos!",
            keywords: {
                rah: {
                    label: "Rá-Harakhty",
                    g: "𓇳𓅃𓈌𓏤𓏤𓀭",
                    tr: "Rꜥ-Ḥr-ꜣḫty",
                    pt: "Rá-Harakhty (Hórus dos Dois Horizontes)",
                    rubric: false,
                    breakdown: "𓇳 (Rá) + 𓅃 (Hórus) + 𓈌𓏤𓏤 (Dois Horizontes) + 𓀭 (deus)",
                    coptic: "Rê (ⲣⲏ)",
                    note: "É a forma solar invocada para fazer justiça rápida quando um inocente está em perigo."
                },
                verdade: {
                    label: "verdade",
                    g: "𓆄𓏏𓏛",
                    tr: "mꜣꜥt",
                    pt: "Verdade / Justiça (Maat)",
                    rubric: false,
                    breakdown: "𓆄 (pena = mꜣꜥ) + 𓏏 (fem. -t) + 𓏛 (det. conceito abstrato)",
                    coptic: "me / mêi (ⲙⲉ)",
                    note: "A mesma Pena de Maat que dá nome ao Kemet Studio! Bata pede um julgamento justo diante do sol."
                },
                agua: {
                    label: "grande água (rio)",
                    g: "𓈗𓉻",
                    tr: "mw ꜥꜣ",
                    pt: "Grande água / Grande rio",
                    rubric: false,
                    breakdown: "𓈗 (três ondas = mw, água) + 𓉻 (coluna = ꜥꜣ, grande)",
                    coptic: "moou (ⲙⲟⲟⲩ)",
                    note: "Repare na regra da Trilha: o adjetivo 𓉻 (grande) vem DEPOIS do substantivo 𓈗 (água)!"
                },
                crocodilos: {
                    label: "crocodilos",
                    g: "𓅓𓋴𓎛𓆊𓏥",
                    tr: "msḥw",
                    pt: "Crocodilos",
                    rubric: false,
                    breakdown: "𓅓 (m) + 𓋴 (s) + 𓎛 (ḥ) + 𓆊 (det. crocodilo) + 𓏥 (plural)",
                    coptic: "emsah (ⲉⲙⲥⲁϩ)",
                    note: "O determinativo 𓆊 (I3) entrega o bicho de cara! Do outro lado da margem, Bata conseguiu contar toda a verdade em segurança."
                }
            }
        },
        {
            num: 3,
            title: "O Coração na Árvore e as Sete Hathors",
            ref: "Papiro d'Orbiney • Págs. VII–IX, linhas 70–88",
            nemesIntro: "Depois de provar sua inocência, Bata partiu para o Vale do Cedro (ou da Acácia) e explicou ao irmão arrependido um segredo mágico sobre sua própria vida — e os deuses resolveram ajudá-lo:",
            storyHtml: "Bata avisou que esconderia seu próprio {{coracao}} na flor mais alta da {{arvore}} sagrada: se um dia a cortassem e a {{cerveja}} de Anúbis espumasse no jarro, era o sinal para ir procurá-lo! Vendo Bata tão solitário, o deus oleiro {{khnum}} moldou para ele a mulher mais bela de toda a terra — mas as Sete {{hathors}} profetizaram que ela traria sua morte.",
            keywords: {
                coracao: {
                    label: "coração",
                    g: "𓄣𓏤𓆑",
                    tr: "ỉb=f / ḥꜣty=f",
                    pt: "O coração dele",
                    rubric: false,
                    breakdown: "𓄣 (coração) + 𓏤 (literal) + 𓆑 (pronome sufixo =f, dele)",
                    coptic: "hêt (ϩⲏⲧ)",
                    note: "Um dos motivos mais antigos de alma externa na literatura mundial — muito antes dos contos de fadas europeus!"
                },
                arvore: {
                    label: "árvore sagrada",
                    g: "𓂝𓈙𓆭",
                    tr: "ꜥš",
                    pt: "Cedro / Acácia (árvore alta)",
                    rubric: false,
                    breakdown: "𓂝 (ꜥ) + 𓈙 (š) + 𓆭 (det. árvore M1)",
                    coptic: "—",
                    note: "Moldenke traduz como acácia; muitos egiptólogos modernos traduzem ꜥš como cedro/pinheiro das montanhas do Líbano."
                },
                cerveja: {
                    label: "cerveja",
                    g: "𓎛𓈖𓈎𓏏𓏊",
                    tr: "ḥnqt",
                    pt: "Cerveja",
                    rubric: false,
                    breakdown: "𓎛 (ḥ) + 𓈖 (n) + 𓈎 (q) + 𓏏 (t) + 𓏊 (det. jarro de cerveja)",
                    coptic: "hnke (ϩⲛⲕⲉ)",
                    note: "A cerveja espumar no jarro virou o alerta mágico para Anúbis correr até o vale e salvar o irmão."
                },
                khnum: {
                    label: "Khnum",
                    g: "𓁝𓏌𓅓𓀭",
                    tr: "Ḫnmw",
                    pt: "Deus Khnum (o Oleiro)",
                    rubric: false,
                    breakdown: "𓁝 (deus com cabeça de carneiro) + 𓏌 (nw) + 𓅓 (m) + 𓀭 (deus)",
                    coptic: "Khnoum",
                    note: "Na mitologia egípcia, Khnum modelava o corpo e o Ka dos seres humanos no seu torno de oleiro."
                },
                hathors: {
                    label: "Sete Hathors",
                    g: "𓉗𓏏𓅃𓁐𓏥",
                    tr: "Ḥwt-Ḥr (7)",
                    pt: "As Sete Hathors (fadas do destino)",
                    rubric: false,
                    breakdown: "𓉗 (mansão ḥwt) + 𓅃 (Hórus ḥr) = Mansão de Hórus + plural",
                    coptic: "Hathôr (ϩⲁⲑⲱⲣ)",
                    note: "As Sete Hathors visitavam recém-nascidos para decretar o destino — exatamente como as fadas madrinhas dos contos clássicos!"
                }
            }
        },
        {
            num: 4,
            title: "A Ressurreição, o Touro e as Duas Árvores",
            ref: "Papiro d'Orbiney • Págs. XIII–XVIII, linhas 123–168",
            nemesIntro: "A profecia se cumpriu: uma mecha perfumada do cabelo da esposa flutuou pelo rio até o palácio do Faraó, que a levou como rainha. Ela mandou cortar a árvore e Bata morreu! Mas Anúbis buscou o coração por anos até achá-lo e colocá-lo em água fresca:",
            storyHtml: "Assim que o coração bebeu a água limpa, Bata voltou a {{viver}}! Então ele se transformou num majestoso {{touro}} sagrado, carregou Anúbis nas costas até o palácio de {{farao}} e revelou quem era para a rainha traidora. Ela mandou abater o touro, mas duas gotas de {{sangue}} caíram junto aos portões do palácio e brotaram em duas grandes árvores perseas!",
            keywords: {
                viver: {
                    label: "viver",
                    g: "𓋹𓈖𓐍",
                    tr: "ꜥnḫ",
                    pt: "Viver / Vida (Ankh)",
                    rubric: false,
                    breakdown: "𓋹 (triliteral ꜥnḫ) + 𓈖 (comp. n) + 𓐍 (comp. ḫ)",
                    coptic: "ônḫ (ⲱⲛϩ)",
                    note: "Os complementos fonéticos 𓈖 e 𓐍 confirmam o final do triliteral 𓋹 sem repetir o som!"
                },
                touro: {
                    label: "touro",
                    g: "𓃒𓏤",
                    tr: "kꜣ",
                    pt: "Touro (Ápis)",
                    rubric: false,
                    breakdown: "𓃒 (ideograma E1 = touro) + 𓏤 (traço literal)",
                    coptic: "—",
                    note: "No conto, Bata vira um touro com marcas sagradas que encanta o Faraó — e ainda rende ouro e prata de recompensa para Anúbis."
                },
                farao: {
                    label: "Faraó",
                    g: "𓉐𓉻𓋹𓍑𓋴",
                    tr: "Pr-ꜥꜣ ꜥnḫ wḏꜣ snb",
                    pt: "Faraó (Vida, Prosperidade e Saúde!)",
                    rubric: false,
                    breakdown: "𓉐𓉻 (Grande Casa) + 𓋹𓍑𓋴 (bênção protetora padrão)",
                    coptic: "P-rro (ⲡⲣⲣⲟ)",
                    note: "Repare que no papiro, toda vez que se escreve Faraó, o escriba cola a bênção 𓋹𓍑𓋴 logo ao lado por respeito!"
                },
                sangue: {
                    label: "sangue",
                    g: "𓋴𓈖𓆑𓂐𓏥",
                    tr: "snf",
                    pt: "Sangue",
                    rubric: false,
                    breakdown: "𓋴 (s) + 𓈖 (n) + 𓆑 (f) + det. líquido/plural",
                    coptic: "snof (ⲥⲛⲟϥ)",
                    note: "Curiosidade de Moldenke: na linha 152 o escriba esqueceu a víbora 𓆑 por distração e escreveu só sn em vez de snf!"
                }
            }
        },
        {
            num: 5,
            title: "Bata Faraó e a Assinatura do Escriba Annana",
            ref: "Papiro d'Orbiney • Pág. XIX, linhas 177–183",
            nemesIntro: "Quando a rainha mandou derrubar as duas árvores, uma lasca voou em sua boca — e meses depois nasceu o próprio Bata como príncipe herdeiro! Quando o velho rei subiu aos céus, Bata assumiu o trono, julgou a rainha diante dos nobres e fez de Anúbis seu sucessor. Olha como o papiro termina:",
            storyHtml: "Bata governou {{kemet}} por 30 anos e partiu em paz para reencontrar o irmão. {{fim}} — diz o colofão em tinta vermelha! A cópia foi feita {{empaz}} pelo bibliotecário-chefe {{annana}}, que deixou um recado bem-humorado: quem falar bem ou mal desta história terá que se acertar com o deus {{thoth}}!",
            keywords: {
                kemet: {
                    label: "Kemet (Egito)",
                    g: "𓆎𓅓𓏏𓊖",
                    tr: "Kmt",
                    pt: "Kemet — A Terra Negra (Egito)",
                    rubric: false,
                    breakdown: "𓆎 (km) + 𓅓 (comp. m) + 𓏏 (fem. -t) + 𓊖 (det. cidade/país)",
                    coptic: "Kême (ⲕⲏⲙⲉ)",
                    note: "Do egípcio antigo Kmt veio o copta Kême — o nome que inspirou o nosso Kemet Studio!"
                },
                fim: {
                    label: "Assim termina",
                    g: "𓇋𓅱𓊪𓅱",
                    tr: "ỉw=f pw",
                    pt: "Está concluído / Fim da história",
                    rubric: true,
                    breakdown: "𓇋𓅱 (verbo auxiliar ỉw) + 𓊪𓅱 (demonstrativo pw)",
                    coptic: "— (fórmula final)",
                    note: "Mais uma rubrica em tinta vermelha! Era o equivalente egípcio do nosso FIM nos livros."
                },
                empaz: {
                    label: "em paz",
                    g: "𓅓𓊵𓏏𓊪",
                    tr: "m ḥtp",
                    pt: "Em paz / Com inteira satisfação",
                    rubric: false,
                    breakdown: "𓅓 (prep. m = em) + 𓊵 (ḥtp) + 𓏏 (t) + 𓊪 (p)",
                    coptic: "hôtp (ϩⲱⲧⲡ)",
                    note: "A saudação clássica Em Hotep!, usada no colofão para agradar aos escribas do Tesouro Real."
                },
                annana: {
                    label: "Escriba Annana",
                    g: "𓇋𓈖𓈖𓄿𓀀",
                    tr: "Ỉnnꜣ",
                    pt: "Annana (Ennana), bibliotecário-chefe",
                    rubric: false,
                    breakdown: "𓇋 (ỉ) + 𓈖 (n) + 𓈖 (n) + 𓄿 (ꜣ) + 𓀀 (det. homem)",
                    coptic: "— (nome histórico)",
                    note: "Um escriba de carne e osso que viveu por volta de 1200 a.C., sob Ramsés II, Merenptah e Seti II!"
                },
                thoth: {
                    label: "Thoth",
                    g: "𓅝𓀭",
                    tr: "Ḏḥwty",
                    pt: "Thoth (Deus da Escrita e Sabedoria)",
                    rubric: false,
                    breakdown: "𓅝 (íbis sobre estandarte = Ḏḥwty) + 𓀭 (det. deus)",
                    coptic: "Thoout (ⲑⲟⲟⲩⲧ)",
                    note: "Patrono dos escribas! No papiro, Annana invoca a bênção — ou a bronca — de Thoth sobre qualquer leitor."
                }
            }
        }
    ];

    // ==================== 4. GALERIA DE CARTUCHOS (NO CONSTRUTOR) ====================
    const SALT_CARTOUCHES = [
        {
            name: "Ptolomeu (Ptolemaios)",
            era: "Período Ptolemaico • Pedra de Roseta",
            prefix: "𓇳𓅭  zꜣ Rꜥ (Filho do Sol)",
            glyphs: "𓊪𓏏𓍯𓃭𓅓𓇌𓋴",
            letters: [
                { g: "𓊪", v: "P" }, { g: "𓏏", v: "T" }, { g: "𓍯", v: "O" },
                { g: "𓃭", v: "L" }, { g: "𓅓", v: "M" }, { g: "𓇌", v: "I/Y" }, { g: "𓋴", v: "S" }
            ],
            saltNote: "Chave inicial da Pedra de Roseta: Young identificou os primeiros sons e Champollion confirmou a leitura completa.",
            modernNote: "Henry Salt (1825) provou que o ganso + disco solar fora do cartucho se lê Filho do Sol (zꜣ Rꜥ), e não apenas filho de."
        },
        {
            name: "Cleópatra (Kleopatra)",
            era: "Período Ptolemaico • Obelisco de Filas",
            prefix: "𓏏𓆇  Determinativos femininos no fim",
            glyphs: "𓈎𓃭𓇋𓍯𓊪𓄿𓂧𓂋𓄿𓏏𓆇",
            letters: [
                { g: "𓈎", v: "K/Q" }, { g: "𓃭", v: "L" }, { g: "𓇋", v: "E" }, { g: "𓍯", v: "O" },
                { g: "𓊪", v: "P" }, { g: "𓄿", v: "A" }, { g: "𓂧", v: "T/D" }, { g: "𓂋", v: "R" },
                { g: "𓄿", v: "A" }, { g: "𓏏𓆇", v: "(fem.)" }
            ],
            saltNote: "Identificada em 1818 por William John Bankes; cruzar Ptolomeu x Cleópatra confirmou as letras P, T, O e L.",
            modernNote: "O pão (t) e o ovo (H8) fechando o cartucho confirmam que se trata de uma rainha."
        },
        {
            name: "Tutmés III (Menkheperre)",
            era: "18ª Dinastia • Nome de Coroação",
            prefix: "𓇓𓆤  nsw-bỉty (Rei do Alto e Baixo Egito)",
            glyphs: "𓇳𓏠𓆣",
            letters: [
                { g: "𓇳", v: "Rꜥ (lido por último)" }, { g: "𓏠", v: "mn (duradoura)" }, { g: "𓆣", v: "ḫpr (manifestação)" }
            ],
            saltNote: "Mostrou a Salt e Champollion que os hieróglifos dos faraós antigos misturavam sinais fonéticos com símbolos divinos.",
            modernNote: "Exemplo clássico de transposição honorífica: Rá (𓇳) vem no topo por reverência, mas lemos mn-ḫpr-rꜥ."
        },
        {
            name: "Taharqa (Tirhakah)",
            era: "25ª Dinastia • Faraó Kushita / Núbio",
            prefix: "𓇳𓅭  zꜣ Rꜥ (Filho do Sol)",
            glyphs: "𓏏𓄿𓉔𓄿𓂋𓈎𓄿",
            letters: [
                { g: "𓏏", v: "T" }, { g: "𓄿", v: "A" }, { g: "𓉔", v: "H" },
                { g: "𓄿", v: "A" }, { g: "𓂋", v: "R" }, { g: "𓈎", v: "Q" }, { g: "𓄿", v: "A" }
            ],
            saltNote: "Achado marcante de Salt em Medinet Habu e Jebel Barkal: confirmou historicamente o rei núbio citado no Livro dos Reis e em Isaías!",
            modernNote: "Derrubou em 1825 a teoria de que sinais fonéticos só teriam surgido na época dos gregos e romanos."
        },
        {
            name: "Psamético (Psamtek)",
            era: "26ª Dinastia • Renascimento Saíta",
            prefix: "𓇳𓅭  zꜣ Rꜥ (Filho do Sol)",
            glyphs: "𓊪𓋴𓅓𓍿𓎡",
            letters: [
                { g: "𓊪", v: "P" }, { g: "𓋴", v: "S" }, { g: "𓅓", v: "M" },
                { g: "𓍿", v: "T/TJ" }, { g: "𓎡", v: "K" }
            ],
            saltNote: "Copiado por Salt nas rochas de Elefantina e numa coluna caída em Karnak, reconhecendo a corda 𓍿 como T.",
            modernNote: "Foi justamente no reinado de Psamético I (~650 a.C.) que a escrita demótica se consolidou no Egito."
        }
    ];

    const OSTRACON_GLYPHS = [
        { g: "𓋹", name: "Ankh (Vida)", tr: "ꜥnḫ" },
        { g: "𓆄", name: "Pena de Maat", tr: "mꜣꜥt" },
        { g: "𓂀", name: "Olho de Hórus", tr: "wḏꜣt" },
        { g: "𓅓", name: "Coruja (m)", tr: "m" },
        { g: "𓄿", name: "Abutre (ꜣ)", tr: "ꜣ" },
        { g: "𓈖", name: "Água (n)", tr: "n" },
        { g: "𓂋", name: "Boca (r)", tr: "r" },
        { g: "𓉐", name: "Casa (pr)", tr: "pr" },
        { g: "𓄤", name: "Belo (nfr)", tr: "nfr" },
        { g: "𓆣", name: "Escaravelho", tr: "ḫpr" },
        { g: "𓊽", name: "Pilar Djed", tr: "ḏd" },
        { g: "𓌀", name: "Cetro Was", tr: "wꜣs" },
        { g: "𓇳", name: "Sol / Rá", tr: "rꜥ" },
        { g: "𓏞", name: "Estojo Escriba", tr: "sš" }
    ];

    // Estado interno
    let activeLevelId = "all";
    let currentDeckKey = "faulkner";
    let deckCards = [];
    let cardIndex = 0;
    let cardFlipped = false;
    let masteredKeys = new Set();
    let activeChapterIdx = 0;
    let activeWordKey = null;
    let showOstraconGuide = true;
    let inkColor = "#1F242B";
    let brushSize = 5;

    function esc(s) {
        return String(s == null ? "" : s)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function getNemesAvatarHtml() {
        const existing = document.getElementById("nemesHeaderAvatar");
        if (existing && existing.innerHTML.trim()) {
            return existing.innerHTML;
        }
        return "<span class=\"hiero text-3xl\" style=\"color: #FDE68A;\">𓆄</span>";
    }

    function copyText(text, label) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand("copy");
            const box = document.getElementById("toastContainer");
            if (box) {
                const el = document.createElement("div");
                el.className = "px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg max-w-xs animate-pop pointer-events-auto";
                el.style.backgroundColor = "#1E293B";
                el.style.color = "#FFFFFF";
                el.style.border = "1px solid var(--gold)";
                el.textContent = (label || "Copiado: ") + text;
                box.appendChild(el);
                setTimeout(() => el.remove(), 3000);
            }
        } catch (e) {
            console.warn(e);
        }
        document.body.removeChild(ta);
    }

    // ==================== A. SESSÕES POR NÍVEIS NA TRILHA ====================
    function setupLevelSessions() {
        const unitsContainer = document.getElementById("unitsContainer");
        if (!unitsContainer || document.getElementById("kemetLevelBar")) return;

        const bar = document.createElement("div");
        bar.id = "kemetLevelBar";
        bar.className = "theme-card rounded-2xl p-4 space-y-3";
        bar.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div class="text-xs font-extrabold uppercase tracking-wider text-gold">Sessões por Níveis</div>
                    <p id="kemetLevelDesc" class="text-xs text-muted mt-0.5">${esc(LEVELS[0].desc)}</p>
                </div>
                <button id="kemetTrainThisLevelBtn" type="button"
                    class="px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer transition hover:scale-[1.02]"
                    style="background-color: var(--gold-soft); color: var(--gold); border: 1px solid var(--border-color);">
                    🛠️ Treinar sem questões
                </button>
            </div>
            <div id="kemetLevelPills" class="flex flex-wrap gap-1.5"></div>
        `;

        unitsContainer.parentNode.insertBefore(bar, unitsContainer);

        const pillsWrap = document.getElementById("kemetLevelPills");
        LEVELS.forEach(lv => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.dataset.level = lv.id;
            btn.className = "kemet-level-pill px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition";
            btn.textContent = lv.label;
            btn.addEventListener("click", () => {
                activeLevelId = lv.id;
                applyLevelFilter();
            });
            pillsWrap.appendChild(btn);
        });

        document.getElementById("kemetTrainThisLevelBtn").addEventListener("click", () => {
            const targetDeck = activeLevelId === "all" ? "faulkner" : activeLevelId;
            openTrainingTab(targetDeck);
        });

        const observer = new MutationObserver(() => applyLevelFilter());
        observer.observe(unitsContainer, { childList: true });

        applyLevelFilter();
    }

    function applyLevelFilter() {
        const unitsContainer = document.getElementById("unitsContainer");
        const descEl = document.getElementById("kemetLevelDesc");
        if (!unitsContainer) return;

        const lv = LEVELS.find(l => l.id === activeLevelId) || LEVELS[0];
        if (descEl) descEl.textContent = lv.desc;

        document.querySelectorAll(".kemet-level-pill").forEach(btn => {
            const isActive = btn.dataset.level === lv.id;
            btn.classList.toggle("btn-primary", isActive);
            btn.classList.toggle("theme-subtle", !isActive);
        });

        Array.from(unitsContainer.children).forEach((child, idx) => {
            child.style.display = lv.units.includes(idx) ? "" : "none";
        });
    }

    // ==================== B. ABA OFICINA (TREINO LIVRE) ====================
    function setupTrainingTab() {
        const mainNav = document.getElementById("mainNav");
        const mainEl = document.querySelector("main");
        if (!mainNav || !mainEl || document.getElementById("tab-treinamento")) return;

        const navBtn = document.createElement("button");
        navBtn.type = "button";
        navBtn.id = "navBtnTreinamento";
        navBtn.dataset.tab = "treinamento";
        navBtn.className = "nav-btn px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition";
        navBtn.textContent = "🛠️ Oficina (Treino)";
        mainNav.appendChild(navBtn);

        const section = document.createElement("section");
        section.id = "tab-treinamento";
        section.className = "tab-panel hidden";
        section.innerHTML = `
            <div class="max-w-5xl mx-auto space-y-5">
                <div class="theme-card rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-1.5"
                              style="background-color: var(--gold-soft); color: var(--gold);">
                            Modo Livre • Sem Questões &amp; Sem Perder Vidas
                        </span>
                        <h2 class="font-display text-lg sm:text-xl font-extrabold">Oficina do Escriba (Per-Ankh)</h2>
                        <p class="text-xs text-muted mt-1">
                            Treine sem pressão com flashcards de vocabulário, prática de traço no óstraco e histórias reais narradas pelo Nemes.
                        </p>
                    </div>
                    <div id="trainingSubNav" class="flex flex-wrap gap-1.5 shrink-0">
                        <button type="button" data-sub="flashcards" class="train-sub-btn px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer btn-primary">🃏 Flashcards</button>
                        <button type="button" data-sub="ostracon" class="train-sub-btn px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer theme-subtle">✍️ Óstraco</button>
                        <button type="button" data-sub="contos" class="train-sub-btn px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer theme-subtle">📖 Contos com Nemes</button>
                    </div>
                </div>

                <!-- SUB 1: FLASHCARDS -->
                <div id="train-sub-flashcards" class="train-sub-panel space-y-4">
                    <div class="theme-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2">
                            <label for="fcDeckSelect" class="text-xs font-extrabold text-muted">Baralho:</label>
                            <select id="fcDeckSelect" class="px-3 py-2 rounded-xl theme-input text-xs font-bold"></select>
                        </div>
                        <div class="flex items-center gap-2">
                            <span id="fcCounter" class="text-xs font-extrabold text-lapis">1 / 13</span>
                            <button id="fcShuffleBtn" type="button" class="px-3 py-1.5 rounded-xl theme-subtle text-xs font-bold cursor-pointer">🔀 Embaralhar</button>
                        </div>
                    </div>

                    <div id="fcCardBox" class="theme-card rounded-3xl p-8 text-center cursor-pointer select-none transition hover:scale-[1.005] min-h-[265px] flex flex-col items-center justify-center gap-3"
                         style="box-shadow: var(--shadow-lg);">
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <button id="fcPrevBtn" type="button" class="px-4 py-2.5 rounded-xl theme-card text-xs font-extrabold cursor-pointer">← Anterior</button>
                        <div class="flex items-center gap-2">
                            <button id="fcFlipBtn" type="button" class="px-4 py-2.5 rounded-xl btn-primary text-xs font-extrabold cursor-pointer">🔄 Virar Cartão</button>
                            <button id="fcMasterBtn" type="button" class="px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer"
                                style="background-color: var(--success-bg); color: var(--success); border: 1px solid var(--border-color);">✅ Já fixei</button>
                        </div>
                        <button id="fcNextBtn" type="button" class="px-4 py-2.5 rounded-xl theme-card text-xs font-extrabold cursor-pointer">Próximo →</button>
                    </div>
                </div>

                <!-- SUB 2: PRANCHETA DE ÓSTRACO -->
                <div id="train-sub-ostracon" class="train-sub-panel hidden grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div class="lg:col-span-4 theme-card rounded-2xl p-4 space-y-3">
                        <h3 class="text-sm font-extrabold">Escolha o Hieróglifo-Guia</h3>
                        <p class="text-xs text-muted">Treine o traço desenhando por cima do contorno suave — igual aos aprendizes de escriba em Deir el-Medina.</p>
                        <div id="ostraconPicker" class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 max-h-[360px] overflow-y-auto pr-1"></div>
                    </div>

                    <div class="lg:col-span-8 theme-card rounded-2xl p-5 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <div id="ostraconTitle" class="text-base font-extrabold">Ankh (Vida) — ꜥnḫ</div>
                                <div class="text-xs text-muted">Desenhe com o mouse ou o dedo diretamente sobre a pedra/papiro abaixo.</div>
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button id="inkBlackBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer btn-primary">⚫ Preta</button>
                                <button id="inkRedBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer theme-subtle" style="color: #B91C1C;">🔴 Vermelha</button>
                                <button id="toggleGuideBtn" type="button" class="px-2.5 py-1.5 rounded-lg theme-subtle text-xs font-bold cursor-pointer">👁️ Guia: ON</button>
                                <button id="clearCanvasBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
                                    style="background-color: var(--danger-bg); color: var(--danger);">Limpar</button>
                            </div>
                        </div>

                        <div class="relative rounded-2xl overflow-hidden border-2"
                             style="border-color: var(--gold); background: radial-gradient(circle at center, #FAF3E0 0%, #EFE2C2 100%);">
                            <div id="ostraconWatermark" class="hiero pointer-events-none select-none absolute inset-0 flex items-center justify-center text-[170px] sm:text-[210px]"
                                 style="color: rgba(30, 78, 121, 0.16);">𓋹</div>
                            <canvas id="ostraconCanvas" class="relative z-10 w-full h-[320px] sm:h-[360px] block cursor-crosshair" style="touch-action: none;"></canvas>
                        </div>

                        <div class="flex items-center gap-3 text-xs text-muted">
                            <label for="brushSizeRange" class="font-bold">Espessura do pincel:</label>
                            <input id="brushSizeRange" type="range" min="2" max="14" value="5" class="accent-amber-600 cursor-pointer">
                            <span id="brushSizeVal" class="font-extrabold text-lapis">5px</span>
                        </div>
                    </div>
                </div>

                <!-- SUB 3: CONTOS COM O NEMES -->
                <div id="train-sub-contos" class="train-sub-panel hidden space-y-4">
                    <div class="theme-card rounded-2xl p-5 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Papiro d'Orbiney (~1200 a.C.) • Narrado pelo Nemes</div>
                                <h3 id="storyChapterTitle" class="text-base sm:text-lg font-extrabold">Capítulo 1 — Anúbis, Bata e a Vida no Campo</h3>
                                <div id="storyChapterRef" class="text-[11px] font-bold text-lapis mt-0.5"></div>
                            </div>
                            <div id="storyChapterBtns" class="flex flex-wrap gap-1.5"></div>
                        </div>

                        <div class="flex items-start gap-3 p-4 rounded-2xl"
                             style="background: linear-gradient(135deg, rgba(30,78,121,0.12), rgba(197,155,39,0.12)); border: 1px solid var(--border-color);">
                            <div id="storyNemesAvatar" class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden shadow-sm"
                                 style="background: linear-gradient(135deg, #1E4E79, #153655); border: 2px solid var(--gold);">
                            </div>
                            <div class="space-y-1">
                                <div class="text-xs font-extrabold text-gold">Nemes conta a cena:</div>
                                <p id="storyNemesIntro" class="text-xs sm:text-sm text-muted leading-relaxed"></p>
                            </div>
                        </div>

                        <div class="p-4 sm:p-5 rounded-2xl theme-subtle space-y-3">
                            <div class="text-[11px] font-extrabold uppercase tracking-wider text-muted">Toque nas palavras destacadas no texto para abrir o Raio-X hieroglífico:</div>
                            <p id="storyNarrativeBody" class="text-sm sm:text-base leading-relaxed font-medium"></p>
                        </div>

                        <div id="storyKeywordsStrip" class="flex flex-wrap gap-2"></div>

                        <div id="storyWordXray" class="p-4 sm:p-5 rounded-2xl theme-card border-2 space-y-2.5" style="border-color: var(--gold);"></div>

                        <div class="flex items-center justify-between pt-1">
                            <button id="storyPrevBtn" type="button" class="px-4 py-2 rounded-xl theme-subtle text-xs font-extrabold cursor-pointer">← Capítulo anterior</button>
                            <span id="storyProgressLabel" class="text-xs font-bold text-muted">Capítulo 1 de 5</span>
                            <button id="storyNextBtn" type="button" class="px-4 py-2 rounded-xl btn-primary text-xs font-extrabold cursor-pointer">Próximo capítulo →</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        mainEl.appendChild(section);

        navBtn.addEventListener("click", () => openTrainingTab());

        mainNav.addEventListener("click", (e) => {
            const btn = e.target.closest(".nav-btn");
            if (!btn || btn.id === "navBtnTreinamento") return;
            section.classList.add("hidden");
            section.classList.remove("block");
            navBtn.classList.remove("btn-primary");
        });

        document.querySelectorAll(".train-sub-btn").forEach(btn => {
            btn.addEventListener("click", () => switchTrainingSubTab(btn.dataset.sub));
        });

        initFlashcards();
        initOstracon();
        initNemesStories();
    }

    function openTrainingTab(optionalDeckKey) {
        const mainNav = document.getElementById("mainNav");
        const navBtn = document.getElementById("navBtnTreinamento");
        const section = document.getElementById("tab-treinamento");
        if (!navBtn || !section) return;

        document.querySelectorAll(".tab-panel").forEach(p => {
            p.classList.add("hidden");
            p.classList.remove("block");
        });
        section.classList.remove("hidden");
        section.classList.add("block");

        mainNav.querySelectorAll(".nav-btn").forEach(b => {
            b.classList.remove("btn-primary");
            b.style.backgroundColor = "";
            b.style.color = "";
        });
        navBtn.classList.add("btn-primary");

        if (optionalDeckKey && FLASHCARD_DECKS[optionalDeckKey]) {
            const sel = document.getElementById("fcDeckSelect");
            if (sel) sel.value = optionalDeckKey;
            loadDeck(optionalDeckKey);
            switchTrainingSubTab("flashcards");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function switchTrainingSubTab(sub) {
        document.querySelectorAll(".train-sub-panel").forEach(p => p.classList.add("hidden"));
        const activePanel = document.getElementById("train-sub-" + sub);
        if (activePanel) activePanel.classList.remove("hidden");

        document.querySelectorAll(".train-sub-btn").forEach(b => {
            const active = b.dataset.sub === sub;
            b.classList.toggle("btn-primary", active);
            b.classList.toggle("theme-subtle", !active);
        });

        if (sub === "ostracon") setTimeout(resizeOstraconCanvas, 30);
        if (sub === "contos") {
            const av = document.getElementById("storyNemesAvatar");
            if (av) av.innerHTML = getNemesAvatarHtml();
        }
    }

    // ==================== C. FLASHCARDS ====================
    function initFlashcards() {
        const sel = document.getElementById("fcDeckSelect");
        if (!sel) return;
        Object.keys(FLASHCARD_DECKS).forEach(key => {
            const opt = document.createElement("option");
            opt.value = key;
            opt.textContent = FLASHCARD_DECKS[key].title;
            sel.appendChild(opt);
        });

        sel.addEventListener("change", () => loadDeck(sel.value));
        document.getElementById("fcCardBox").addEventListener("click", flipCard);
        document.getElementById("fcFlipBtn").addEventListener("click", flipCard);
        document.getElementById("fcPrevBtn").addEventListener("click", () => {
            cardIndex = (cardIndex - 1 + deckCards.length) % deckCards.length;
            cardFlipped = false;
            renderFlashcard();
        });
        document.getElementById("fcNextBtn").addEventListener("click", () => {
            cardIndex = (cardIndex + 1) % deckCards.length;
            cardFlipped = false;
            renderFlashcard();
        });
        document.getElementById("fcShuffleBtn").addEventListener("click", () => {
            for (let i = deckCards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [deckCards[i], deckCards[j]] = [deckCards[j], deckCards[i]];
            }
            cardIndex = 0;
            cardFlipped = false;
            renderFlashcard();
        });
        document.getElementById("fcMasterBtn").addEventListener("click", () => {
            const c = deckCards[cardIndex];
            if (!c) return;
            const id = currentDeckKey + ":" + c.tr;
            if (masteredKeys.has(id)) masteredKeys.delete(id);
            else masteredKeys.add(id);
            renderFlashcard();
        });

        loadDeck("faulkner");
    }

    function loadDeck(key) {
        currentDeckKey = key;
        deckCards = FLASHCARD_DECKS[key].cards.slice();
        cardIndex = 0;
        cardFlipped = false;
        renderFlashcard();
    }

    function flipCard() {
        cardFlipped = !cardFlipped;
        renderFlashcard();
    }

    function renderFlashcard() {
        const box = document.getElementById("fcCardBox");
        const counter = document.getElementById("fcCounter");
        const masterBtn = document.getElementById("fcMasterBtn");
        const card = deckCards[cardIndex];
        if (!box || !card) return;

        const id = currentDeckKey + ":" + card.tr;
        const isMastered = masteredKeys.has(id);
        counter.textContent = `${cardIndex + 1} / ${deckCards.length} • ${masteredKeys.size} fixados`;
        masterBtn.textContent = isMastered ? "↩️ Rever depois" : "✅ Já fixei";

        if (!cardFlipped) {
            box.innerHTML = `
                <span class="px-3 py-1 rounded-full text-[11px] font-extrabold"
                      style="background-color: var(--lapis-soft); color: var(--lapis);">${esc(card.tag)}</span>
                <div class="hiero text-6xl sm:text-7xl text-lapis my-2">${esc(card.g)}</div>
                <div class="text-xs font-bold text-muted">Toque no cartão para revelar a leitura e a dica do Nemes</div>
                ${isMastered ? "<span class=\"text-xs font-extrabold\" style=\"color: var(--success);\">✅ Marcado como fixado</span>" : ""}
            `;
        } else {
            box.innerHTML = `
                <span class="px-3 py-1 rounded-full text-[11px] font-extrabold"
                      style="background-color: var(--gold-soft); color: var(--gold);">${esc(FLASHCARD_DECKS[currentDeckKey].source)}</span>
                <div class="hiero text-4xl text-lapis">${esc(card.g)}</div>
                <div class="text-xl font-extrabold text-gold">${esc(card.tr)}</div>
                <div class="text-base font-extrabold">${esc(card.pt)}</div>
                <p class="text-xs text-muted max-w-md leading-relaxed mt-1">💬 <strong>Nemes:</strong> ${esc(card.tip)}</p>
            `;
        }
    }

    // ==================== D. PRANCHETA DE ÓSTRACO ====================
    let canvasEl, ctx, isDrawing = false;

    function initOstracon() {
        const picker = document.getElementById("ostraconPicker");
        canvasEl = document.getElementById("ostraconCanvas");
        if (!picker || !canvasEl) return;
        ctx = canvasEl.getContext("2d");

        OSTRACON_GLYPHS.forEach((item, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "ostracon-pick p-2 rounded-xl theme-subtle hover:scale-105 transition cursor-pointer text-center";
            b.innerHTML = `<div class="hiero text-3xl text-lapis">${esc(item.g)}</div><div class="text-[10px] font-bold text-muted truncate">${esc(item.tr)}</div>`;
            b.addEventListener("click", () => selectOstraconGlyph(idx));
            picker.appendChild(b);
        });

        document.getElementById("inkBlackBtn").addEventListener("click", () => {
            inkColor = "#1F242B";
            document.getElementById("inkBlackBtn").classList.add("btn-primary");
            document.getElementById("inkBlackBtn").classList.remove("theme-subtle");
            document.getElementById("inkRedBtn").classList.remove("btn-primary");
            document.getElementById("inkRedBtn").classList.add("theme-subtle");
        });
        document.getElementById("inkRedBtn").addEventListener("click", () => {
            inkColor = "#B91C1C";
            document.getElementById("inkRedBtn").classList.add("btn-primary");
            document.getElementById("inkRedBtn").classList.remove("theme-subtle");
            document.getElementById("inkBlackBtn").classList.remove("btn-primary");
            document.getElementById("inkBlackBtn").classList.add("theme-subtle");
        });
        document.getElementById("toggleGuideBtn").addEventListener("click", (e) => {
            showOstraconGuide = !showOstraconGuide;
            document.getElementById("ostraconWatermark").style.opacity = showOstraconGuide ? "1" : "0";
            e.target.textContent = showOstraconGuide ? "👁️ Guia: ON" : "🙈 Guia: OFF";
        });
        document.getElementById("clearCanvasBtn").addEventListener("click", clearOstracon);
        document.getElementById("brushSizeRange").addEventListener("input", (e) => {
            brushSize = Number(e.target.value);
            document.getElementById("brushSizeVal").textContent = brushSize + "px";
        });

        const getPos = (e) => {
            const rect = canvasEl.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };

        canvasEl.addEventListener("pointerdown", (e) => {
            isDrawing = true;
            canvasEl.setPointerCapture(e.pointerId);
            const p = getPos(e);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.strokeStyle = inkColor;
            ctx.lineWidth = brushSize;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
        });

        canvasEl.addEventListener("pointermove", (e) => {
            if (!isDrawing) return;
            const p = getPos(e);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
        });

        canvasEl.addEventListener("pointerup", () => { isDrawing = false; });
        canvasEl.addEventListener("pointercancel", () => { isDrawing = false; });
        window.addEventListener("resize", resizeOstraconCanvas);

        selectOstraconGlyph(0);
    }

    function resizeOstraconCanvas() {
        if (!canvasEl || !ctx) return;
        const rect = canvasEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = window.devicePixelRatio || 1;
        canvasEl.width = Math.round(rect.width * dpr);
        canvasEl.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function clearOstracon() {
        if (!canvasEl || !ctx) return;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
        ctx.restore();
    }

    function selectOstraconGlyph(idx) {
        const item = OSTRACON_GLYPHS[idx];
        document.getElementById("ostraconWatermark").textContent = item.g;
        document.getElementById("ostraconTitle").textContent = `${item.name} — ${item.tr}`;
        clearOstracon();
    }

    // ==================== E. CONTOS COM O NEMES ====================
    function initNemesStories() {
        const btnsWrap = document.getElementById("storyChapterBtns");
        if (!btnsWrap) return;

        NEMES_STORY_CHAPTERS.forEach((ch, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "story-ch-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition";
            b.textContent = `Cap. ${ch.num}`;
            b.addEventListener("click", () => renderStoryChapter(idx));
            btnsWrap.appendChild(b);
        });

        document.getElementById("storyPrevBtn").addEventListener("click", () => {
            const next = (activeChapterIdx - 1 + NEMES_STORY_CHAPTERS.length) % NEMES_STORY_CHAPTERS.length;
            renderStoryChapter(next);
        });
        document.getElementById("storyNextBtn").addEventListener("click", () => {
            const next = (activeChapterIdx + 1) % NEMES_STORY_CHAPTERS.length;
            renderStoryChapter(next);
        });

        renderStoryChapter(0);
    }

    function renderStoryChapter(idx) {
        activeChapterIdx = idx;
        const ch = NEMES_STORY_CHAPTERS[idx];
        const keys = Object.keys(ch.keywords);
        activeWordKey = keys[0];

        document.getElementById("storyChapterTitle").textContent = `Capítulo ${ch.num} — ${ch.title}`;
        document.getElementById("storyChapterRef").textContent = ch.ref;
        document.getElementById("storyNemesIntro").textContent = ch.nemesIntro;
        document.getElementById("storyProgressLabel").textContent = `Capítulo ${ch.num} de ${NEMES_STORY_CHAPTERS.length}`;
        document.getElementById("storyNemesAvatar").innerHTML = getNemesAvatarHtml();

        document.querySelectorAll(".story-ch-btn").forEach((b, i) => {
            b.classList.toggle("btn-primary", i === idx);
            b.classList.toggle("theme-subtle", i !== idx);
        });

        const bodyEl = document.getElementById("storyNarrativeBody");
        const rendered = esc(ch.storyHtml).replace(/\{\{(\w+)\}\}/g, (_, k) => {
            const w = ch.keywords[k];
            if (!w) return "";
            const accent = w.rubric ? "#DC2626" : "var(--lapis)";
            return `<button type="button" data-word-key="${esc(k)}" class="story-inline-word inline-flex items-baseline gap-1 px-2 py-0.5 mx-0.5 rounded-lg font-extrabold cursor-pointer transition hover:scale-[1.03]" style="background-color: var(--gold-soft); color: ${accent}; border: 1px solid var(--border-color);"><span class="hiero text-lg">${esc(w.g)}</span><span>${esc(w.label)}</span></button>`;
        });
        bodyEl.innerHTML = rendered;

        bodyEl.querySelectorAll(".story-inline-word").forEach(btn => {
            btn.addEventListener("click", () => selectStoryWord(btn.dataset.wordKey));
        });

        const strip = document.getElementById("storyKeywordsStrip");
        strip.innerHTML = "";
        keys.forEach(k => {
            const w = ch.keywords[k];
            const card = document.createElement("button");
            card.type = "button";
            card.dataset.wordKey = k;
            card.className = "story-kw-chip theme-card px-3 py-2 rounded-xl text-center cursor-pointer transition hover:scale-105";
            card.innerHTML = `
                <div class="hiero text-2xl" style="color: ${w.rubric ? "#DC2626" : "var(--lapis)"};">${esc(w.g)}</div>
                <div class="text-[11px] font-extrabold mt-0.5" style="color: ${w.rubric ? "#DC2626" : "var(--gold)"};">${esc(w.tr)}</div>
                <div class="text-[10px] text-muted font-semibold">${esc(w.label)}</div>
            `;
            card.addEventListener("click", () => selectStoryWord(k));
            strip.appendChild(card);
        });

        selectStoryWord(activeWordKey);
    }

    function selectStoryWord(key) {
        activeWordKey = key;
        const ch = NEMES_STORY_CHAPTERS[activeChapterIdx];
        const w = ch.keywords[key];
        if (!w) return;

        document.querySelectorAll(".story-kw-chip").forEach(c => {
            const active = c.dataset.wordKey === key;
            c.style.borderColor = active ? "var(--gold)" : "var(--border-color)";
            c.style.boxShadow = active ? "0 0 0 2px var(--gold-soft)" : "";
        });

        const xray = document.getElementById("storyWordXray");
        xray.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3.5">
                    <div class="hiero text-4xl sm:text-5xl px-3 py-1.5 rounded-2xl theme-subtle" style="color: ${w.rubric ? "#DC2626" : "var(--lapis)"};">${esc(w.g)}</div>
                    <div>
                        <div class="text-xs font-extrabold uppercase tracking-wider text-gold">Raio-X da Palavra ${w.rubric ? "• 🔴 Tinta Vermelha (Rubrica)" : ""}</div>
                        <div class="text-base font-extrabold">${esc(w.pt)} <span class="text-gold">(${esc(w.tr)})</span></div>
                        <div class="text-xs text-muted mt-0.5">Descendente em Copta: <strong>${esc(w.coptic)}</strong></div>
                    </div>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1 text-xs">
                <div class="p-3 rounded-xl theme-subtle">
                    <div class="font-extrabold text-lapis mb-0.5">🔎 Como é montada:</div>
                    <div class="text-muted leading-relaxed">${esc(w.breakdown)}</div>
                </div>
                <div class="p-3 rounded-xl theme-subtle">
                    <div class="font-extrabold text-gold mb-0.5">💬 Nota do Nemes:</div>
                    <div class="text-muted leading-relaxed">${esc(w.note)}</div>
                </div>
            </div>
        `;
    }

    // ==================== F. GALERIA DE CARTUCHOS NO CONSTRUTOR ====================
    function setupCartouchesInBuilder() {
        const builderTab = document.getElementById("tab-construtor");
        if (!builderTab || document.getElementById("kemetSaltCartouchesCard")) return;

        const card = document.createElement("div");
        card.id = "kemetSaltCartouchesCard";
        card.className = "theme-card rounded-2xl p-5 mt-5 space-y-4";
        card.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Decifração Histórica • Young, Champollion &amp; Henry Salt (1825)</span>
                    <h3 class="text-base font-extrabold">Galeria de Cartuchos Reais — Soletração Sinal por Sinal</h3>
                    <p class="text-xs text-muted">Veja como cada hieróglifo dentro do cartucho forma o nome real e copie para testar na bancada acima.</p>
                </div>
                <div id="saltCartoucheBtns" class="flex flex-wrap gap-1.5"></div>
            </div>
            <div id="saltCartoucheView" class="p-4 sm:p-5 rounded-2xl theme-subtle space-y-4"></div>
        `;

        builderTab.appendChild(card);

        const btns = document.getElementById("saltCartoucheBtns");
        SALT_CARTOUCHES.forEach((c, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "salt-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition";
            b.textContent = c.name.split(" (")[0];
            b.addEventListener("click", () => renderSaltCartouche(idx));
            btns.appendChild(b);
        });

        renderSaltCartouche(0);
    }

    function renderSaltCartouche(idx) {
        const c = SALT_CARTOUCHES[idx];

        document.querySelectorAll(".salt-btn").forEach((b, i) => {
            b.classList.toggle("btn-primary", i === idx);
            b.classList.toggle("theme-subtle", i !== idx);
        });

        const lettersHtml = c.letters.map(l => `
            <div class="px-2.5 py-1.5 rounded-xl theme-card text-center min-w-[54px]">
                <div class="hiero text-2xl text-lapis">${esc(l.g)}</div>
                <div class="text-[11px] font-extrabold text-gold">${esc(l.v)}</div>
            </div>
        `).join("");

        const view = document.getElementById("saltCartoucheView");
        view.innerHTML = `
            <div class="flex flex-col items-center gap-2 text-center">
                <span class="text-[11px] font-extrabold text-muted">${esc(c.era)}</span>
                <div class="text-xs font-bold text-lapis">${esc(c.prefix)}</div>
                <div class="cartouche-frame inline-flex items-center justify-center">
                    <span class="hiero text-3xl sm:text-4xl text-lapis">${esc(c.glyphs)}</span>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-2 mt-1">
                    <span class="text-base font-extrabold text-gold">${esc(c.name)}</span>
                    <button id="copySaltCartoucheBtn" type="button" class="px-2.5 py-1 rounded-lg btn-primary text-[11px] font-bold cursor-pointer">📋 Copiar Unicode</button>
                </div>
            </div>

            <div class="space-y-1.5">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-muted text-center">Soletração sinal por sinal:</div>
                <div class="flex flex-wrap items-center justify-center gap-2">${lettersHtml}</div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div class="p-3.5 rounded-xl theme-card">
                    <div class="font-extrabold text-lapis mb-1">📜 Na descoberta de Henry Salt (1825)</div>
                    <p class="text-muted">${esc(c.saltNote)}</p>
                </div>
                <div class="p-3.5 rounded-xl theme-card">
                    <div class="font-extrabold text-gold mb-1">🔎 Visão Atual da Egiptologia</div>
                    <p class="text-muted">${esc(c.modernNote)}</p>
                </div>
            </div>
        `;

        const copyBtn = document.getElementById("copySaltCartoucheBtn");
        if (copyBtn) {
            copyBtn.addEventListener("click", () => copyText(c.glyphs, "Cartucho copiado: "));
        }
    }

    // ==================== BOOT BLINDADO (ISOLADO POR MÓDULO) ====================
    function boot() {
        try { setupLevelSessions(); } catch (err) { console.error("[Kemet Upgrade] Níveis:", err); }
        try { setupTrainingTab(); } catch (err) { console.error("[Kemet Upgrade] Oficina:", err); }
        try { setupCartouchesInBuilder(); } catch (err) { console.error("[Kemet Upgrade] Cartuchos:", err); }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
    window.addEventListener("load", boot);
})();
