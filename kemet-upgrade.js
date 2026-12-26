/* ============================================================================
   KEMET STUDIO — LAYOUT APP NATIVO + 6 CAPAS REAIS + BIBLIOGRAFIAS (v5)
   Preserva intactos: 820 questões, 1.072 símbolos de Gardiner, Nemes e Supabase.
   ============================================================================ */
(function () {
    "use strict";

    // ==================== 1. DADOS: NÍVEIS, FLASHCARDS, HISTÓRIAS & CARTUCHOS ====================
    const LEVELS = [
        { id: "all", label: "Todos (12)", units: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], desc: "Todas as 12 unidades da jornada, de Escriba Júnior a Faraó." },
        { id: "n1", label: "Nível 1 • Aprendiz", units: [0, 1], desc: "Unidades 1–2: Alfabeto uniliteral, direção de leitura, cadrats e primeiras palavras." },
        { id: "n2", label: "Nível 2 • Escriba", units: [2, 3, 4], desc: "Unidades 3–5: Biliterais, triliterais de poder, determinativos, feminino e plural." },
        { id: "n3", label: "Nível 3 • Sacerdote", units: [5, 6], desc: "Unidades 6–7: Pronomes, genitivos, transposição honorífica e Panteão Egípcio." },
        { id: "n4", label: "Nível 4 • Vizir", units: [7, 8], desc: "Unidades 8–9: Verbos, Regra de Gunn, numerais, calendário e cartuchos célebres." },
        { id: "n5", label: "Nível 5 • Casa da Vida", units: [9, 10, 11], desc: "Unidades 10–12: Estelas funerárias, cidades sagradas de Kemet e dinastias reais." }
    ];

    const FLASHCARD_DECKS = {
        faulkner: {
            title: "Léxico de Faulkner (Egípcio Médio)",
            source: "Faulkner — A Concise Dictionary of Middle Egyptian",
            cards: [
                { g: "𓉐𓋹", tr: "Pr-ꜥnḫ", pt: "Casa da Vida (scriptorium do templo)", tag: "Faulkner p. 110", tip: "Centro de sabedoria onde escribas copiavam livros médicos, literários e sagrados." },
                { g: "𓆄𓊤", tr: "mꜣꜥ-ḫrw", pt: "Justo de voz / Vindicado / Triunfante", tag: "Faulkner p. 127", tip: "Epíteto gravado após o nome de quem passava no julgamento do coração — e também de Hórus." },
                { g: "𓌃𓊹", tr: "mdw-nṯr", pt: "Palavras do Deus / Escrita Sagrada", tag: "Faulkner p. 151", tip: "Nome nativo dos hieróglifos: literalmente fala divina." },
                { g: "𓄫𓏏𓄣", tr: "ꜣwt-ỉb", pt: "Alegria / Felicidade (coração amplo)", tag: "Faulkner p. 2", tip: "Expressão idiomática clássica: ter o coração longo/amplo significa estar radiante." },
                { g: "𓄣𓏤", tr: "ỉb", pt: "Coração, mente, entendimento e vontade", tag: "Faulkner p. 18", tip: "No Egito Antigo, o coração era a sede da memória, da razão e das emoções." },
                { g: "𓂋𓐍𓐍𓏏𓏛", tr: "rḫ-ḫt", pt: "Sábio / Pessoa instruída", tag: "Faulkner p. 188", tip: "Usada em O Camponês Eloquente para elogiar quem domina o saber." },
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
                { g: "𓌢𓈖𓀀𓏥𓏤𓏤", tr: "snwy", pt: "Dois irmãos", tag: "Copta: son (ⲥⲟⲛ)", tip: "Abre o conto apresentando Anúbis (mais velho) e Bata (mais novo)." },
                { g: "𓅐𓏏𓁐", tr: "mwt", pt: "Mãe", tag: "Copta: maau (ⲙⲁⲁⲩ)", tip: "Escrita com o abutre G14 — uma das palavras mais estáveis do idioma." },
                { g: "𓇋𓏏𓆑𓀀", tr: "ỉtf", pt: "Pai", tag: "Copta: iôt (ⲓⲱⲧ)", tip: "A víbora 𓆑 faz parte da grafia tradicional da palavra pai." },
                { g: "𓈞𓏏𓁐", tr: "ḥmt", pt: "Esposa / Mulher", tag: "Copta: hime (ϩⲓⲙⲉ)", tip: "Combina o poço 𓈞 (ḥm), o pão feminino 𓏏 (t) e o determinativo de mulher 𓁐." },
                { g: "𓅓𓋴𓎛𓆊", tr: "msḥ", pt: "Crocodilo", tag: "Copta: emsah (ⲉⲙⲥⲁϩ)", tip: "No conto, Rá-Harakhty enche um rio de crocodilos para salvar Bata." },
                { g: "𓃒", tr: "kꜣ", pt: "Touro (Ápis)", tag: "Gardiner E1", tip: "Após ressuscitar, Bata se transforma em um touro sagrado com marcas misteriosas." },
                { g: "𓏞𓉐𓌉", tr: "sš pr-ḥḏ", pt: "Escriba do Tesouro Real", tag: "Colofão do Papiro", tip: "pr-ḥḏ (Casa Branca) era o tesouro do Estado; título do escriba Qagabu." }
            ]
        },
        n1: {
            title: "Nível 1 • Aprendiz (Uniliterais & Base)",
            source: "Unidades 1 e 2",
            cards: [
                { g: "𓄿", tr: "ꜣ (a)", pt: "Abutre-egípcio (aleph)", tag: "Gardiner G1", tip: "Primeira consoante do alfabeto egípcio; lemos como a suave." },
                { g: "𓇋", tr: "ỉ (i)", pt: "Junco florido", tag: "Gardiner M17", tip: "Som de i/y. Abre nomes como Anúbis (ỉnpw) e Amon (ỉmn)." },
                { g: "𓅓", tr: "m", pt: "Coruja • Preposição em / como", tag: "Gardiner G17", tip: "Um dos sinais mais fáceis de reconhecer em qualquer papiro." },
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

    // 6 Histórias com as 6 capas reais (Capa1.jpg a Capa6.jpg) + enquadramento ajustado
    const STORIES = [
        {
            id: "irmaos-1",
            level: "Nível 1",
            duration: "3 min",
            category: "Papiro d'Orbiney",
            coverFile: "Capa1.jpg",
            coverPos: "center 40%",
            coverHiero: "𓐍𓂋𓇋𓂋 𓌢𓈖𓀀𓏥𓏤𓏤",
            coverCaption: "Papiro d'Orbiney • Pág. I (Moldenke, 1898)",
            title: "Snwy: Anúbis e Bata",
            subtitle: "Os dois irmãos e a vida no campo",
            summary: "A abertura em tinta vermelha do conto mais famoso do Reino Novo: dois irmãos inseparáveis e um jovem que entendia a fala do gado.",
            ref: "Papiro d'Orbiney • Pág. I, linhas 1–12 (Moldenke, 1898)",
            nemesIntro: "Senta aqui que essa história tem mais de 3.200 anos e parece novela das nove! O papiro abre em tinta vermelha apresentando dois irmãos inseparáveis na fazenda:",
            storyHtml: "{{abertura}} existiam {{irmaos}} da mesma {{mae}} e do mesmo pai: o mais velho se chamava {{anubis}}, tinha sua própria {{casa}} e uma esposa, enquanto o caçula, {{bata}}, cuidava do gado, arava os campos e fazia pão todo amanhecer. O papiro conta que Bata era tão dedicado que até entendia quando as vacas lhe falavam onde estava o melhor pasto!",
            keywords: {
                abertura: { label: "Era uma vez", g: "𓐍𓂋𓇋𓂋", tr: "ḫr ỉr", pt: "Era uma vez / Aconteceu que...", rubric: true, breakdown: "𓐍𓂋 (partícula narrativa ḫr) + 𓇋𓂋 (ỉr = quando)", coptic: "— (rubrica literária)", note: "Os escribas trocavam o pincel para tinta VERMELHA (rubrica) toda vez que começavam um capítulo novo!" },
                irmaos: { label: "dois irmãos", g: "𓌢𓈖𓀀𓏥𓏤𓏤", tr: "snwy", pt: "Dois irmãos", rubric: false, breakdown: "𓌢 (sn) + 𓈖 (comp. n) + 𓀀 (det. homem) + dual", coptic: "son (ⲥⲟⲛ)", note: "A palavra sn (irmão) atravessou milênios e chegou quase igual ao copta!" },
                mae: { label: "mãe", g: "𓅐𓏏𓁐", tr: "mwt", pt: "Mãe", rubric: false, breakdown: "𓅐 (abutre = mwt) + 𓏏 (fem. -t) + 𓁐 (mulher)", coptic: "maau (ⲙⲁⲁⲩ)", note: "Na linha 1 do papiro original, o escriba usa uma forma cursiva hierática bem marcante do abutre." },
                anubis: { label: "Anúbis", g: "𓇋𓈖𓊪𓅱𓀭", tr: "Ỉnpw", pt: "Anúbis (o irmão mais velho)", rubric: false, breakdown: "𓇋 (ỉ) + 𓈖 (n) + 𓊪 (p) + 𓅱 (w) + 𓀭 (divino)", coptic: "Anoup (ⲁⲛⲟⲩⲡ)", note: "Mesmo sendo fazendeiro no conto, o personagem leva o nome e o determinativo divino do deus guardião." },
                casa: { label: "casa", g: "𓉐𓏤", tr: "pr", pt: "Casa / Propriedade", rubric: false, breakdown: "𓉐 (planta baixa = pr) + 𓏤 (traço literal)", coptic: "pê / êi (ⲡⲏ)", note: "O mesmo sinal 𓉐 unido a 𓉻 (grande) forma Pr-ꜥꜣ (A Grande Casa = Faraó)." },
                bata: { label: "Bata", g: "𓃀𓄿𓏏𓄿𓀭", tr: "Bꜣtꜣ", pt: "Bata (o irmão mais novo)", rubric: false, breakdown: "𓃀 (b) + 𓄿 (ꜣ) + 𓏏 (t) + 𓄿 (ꜣ) + 𓀭 (divino)", coptic: "— (nome próprio)", note: "Bata era uma antiga divindade pastoral do Alto Egito — por isso o determinativo divino." }
            }
        },
        {
            id: "irmaos-2",
            level: "Nível 1",
            duration: "3 min",
            category: "Papiro d'Orbiney",
            coverFile: "Capa5.jpg",
            coverPos: "center 45%",
            coverHiero: "𓇳𓅃𓈌𓀭 𓈗𓉻 𓅓𓋴𓎛𓆊𓏥",
            coverCaption: "Papiro d'Orbiney • Págs. IV–VI (Moldenke, 1898)",
            title: "Mw ꜥꜣ: O Rio de Crocodilos",
            subtitle: "A cilada no estábulo e o apelo a Rá-Harakhty",
            summary: "Acusado injustamente, Bata foge do irmão furioso e clama ao deus-sol por justiça segundo Maat.",
            ref: "Papiro d'Orbiney • Págs. IV–VI, linhas 44–61 (Moldenke, 1898)",
            nemesIntro: "Aqui o clima esquenta! A esposa de Anúbis inventou uma mentira terrível e Anúbis se escondeu atrás da porta com uma faca. Sorte que a vaca líder avisou Bata a tempo:",
            storyHtml: "Bata largou sua carga e saiu correndo, com Anúbis atrás dele. Sem saída, o jovem clamou ao deus-sol {{rah}}, pedindo que ele julgasse segundo a {{verdade}} entre o culpado e o inocente. Na mesma hora, o deus ouviu sua prece e fez surgir uma grande {{agua}} infestada de {{crocodilos}} entre os dois irmãos!",
            keywords: {
                rah: { label: "Rá-Harakhty", g: "𓇳𓅃𓈌𓏤𓏤𓀭", tr: "Rꜥ-Ḥr-ꜣḫty", pt: "Rá-Harakhty (Hórus dos Dois Horizontes)", rubric: false, breakdown: "𓇳 (Rá) + 𓅃 (Hórus) + 𓈌𓏤𓏤 (Dois Horizontes) + 𓀭", coptic: "Rê (ⲣⲏ)", note: "Forma solar invocada para fazer justiça rápida quando um inocente está em perigo." },
                verdade: { label: "verdade", g: "𓆄𓏏𓏛", tr: "mꜣꜥt", pt: "Verdade / Justiça (Maat)", rubric: false, breakdown: "𓆄 (pena = mꜣꜥ) + 𓏏 (fem. -t) + 𓏛 (abstrato)", coptic: "me / mêi (ⲙⲉ)", note: "A mesma Pena de Maat do Kemet Studio! Bata pede um julgamento justo diante do sol." },
                agua: { label: "grande água (rio)", g: "𓈗𓉻", tr: "mw ꜥꜣ", pt: "Grande água / Grande rio", rubric: false, breakdown: "𓈗 (três ondas = mw, água) + 𓉻 (ꜥꜣ, grande)", coptic: "moou (ⲙⲟⲟⲩ)", note: "Repare na sintaxe: o adjetivo 𓉻 (grande) vem DEPOIS do substantivo 𓈗 (água)!" },
                crocodilos: { label: "crocodilos", g: "𓅓𓋴𓎛𓆊𓏥", tr: "msḥw", pt: "Crocodilos", rubric: false, breakdown: "𓅓 (m) + 𓋴 (s) + 𓎛 (ḥ) + 𓆊 (crocodilo) + 𓏥 (plural)", coptic: "emsah (ⲉⲙⲥⲁϩ)", note: "O determinativo 𓆊 entrega o animal de cara! Assim Bata conseguiu explicar a verdade em segurança." }
            }
        },
        {
            id: "irmaos-3",
            level: "Nível 2",
            duration: "4 min",
            category: "Mitologia & Contos",
            coverFile: "Capa2.jpg",
            coverPos: "center 35%",
            coverHiero: "𓄣𓏤𓆑 𓂝𓈙𓆭 𓉗𓏏𓅃𓁐𓏥",
            coverCaption: "Papiro d'Orbiney • Págs. VII–IX (Moldenke, 1898)",
            title: "Ỉb=f: O Coração na Árvore",
            subtitle: "O segredo mágico, Khnum e as Sete Hathors",
            summary: "No Vale do Cedro, Bata esconde seu coração no alto de uma árvore e recebe dos deuses uma esposa profetizada pelas Sete Hathors.",
            ref: "Papiro d'Orbiney • Págs. VII–IX, linhas 70–88 (Moldenke, 1898)",
            nemesIntro: "Depois de provar sua inocência, Bata partiu para o Vale do Cedro (ou Acácia) e revelou ao irmão arrependido um segredo mágico sobre sua vida:",
            storyHtml: "Bata avisou que esconderia seu próprio {{coracao}} na flor mais alta da {{arvore}} sagrada: se um dia a cortassem e a {{cerveja}} de Anúbis espumasse no jarro, era o sinal para ir procurá-lo! Vendo Bata tão solitário, o deus oleiro {{khnum}} moldou para ele a mulher mais bela de toda a terra — mas as Sete {{hathors}} profetizaram que ela traria sua morte.",
            keywords: {
                coracao: { label: "coração", g: "𓄣𓏤𓆑", tr: "ỉb=f / ḥꜣty=f", pt: "O coração dele", rubric: false, breakdown: "𓄣 (coração) + 𓏤 (literal) + 𓆑 (sufixo =f, dele)", coptic: "hêt (ϩⲏⲧ)", note: "Um dos registros mais antigos do tema da alma externa na literatura mundial!" },
                arvore: { label: "árvore sagrada", g: "𓂝𓈙𓆭", tr: "ꜥš", pt: "Cedro / Acácia (árvore alta)", rubric: false, breakdown: "𓂝 (ꜥ) + 𓈙 (š) + 𓆭 (det. árvore M1)", coptic: "—", note: "Moldenke traduz como acácia; hoje muitos estudiosos identificam ꜥš como cedro/pinheiro do Líbano." },
                cerveja: { label: "cerveja", g: "𓎛𓈖𓈎𓏏𓏊", tr: "ḥnqt", pt: "Cerveja", rubric: false, breakdown: "𓎛 (ḥ) + 𓈖 (n) + 𓈎 (q) + 𓏏 (t) + 𓏊 (jarro)", coptic: "hnke (ϩⲛⲕⲉ)", note: "A cerveja espumar no jarro virou o alerta mágico para Anúbis correr até o vale." },
                khnum: { label: "Khnum", g: "𓁝𓏌𓅓𓀭", tr: "Ḫnmw", pt: "Deus Khnum (o Oleiro)", rubric: false, breakdown: "𓁝 (deus com cabeça de carneiro) + 𓏌 (nw) + 𓅓 (m) + 𓀭", coptic: "Khnoum", note: "Khnum modelava os seres humanos e seus Kas no torno de oleiro." },
                hathors: { label: "Sete Hathors", g: "𓉗𓏏𓅃𓁐𓏥", tr: "Ḥwt-Ḥr (7)", pt: "As Sete Hathors (fadas do destino)", rubric: false, breakdown: "𓉗 (mansão ḥwt) + 𓅃 (Hórus ḥr) + plural", coptic: "Hathôr (ϩⲁⲑⲱⲣ)", note: "Visitavam recém-nascidos para anunciar seu destino — exatamente como as fadas madrinhas dos contos!" }
            }
        },
        {
            id: "irmaos-4",
            level: "Nível 3",
            duration: "4 min",
            category: "Escribas & Colofão",
            coverFile: "Capa3.jpg",
            coverPos: "center 30%",
            coverHiero: "𓇋𓅱𓊪𓅱 𓅓𓊵𓏏𓊪 𓇋𓈖𓈖𓄿𓀀",
            coverCaption: "Papiro d'Orbiney • Pág. XIX (Moldenke, 1898)",
            title: "Ỉw=f pw: O Colofão de Annana",
            subtitle: "O triunfo de Bata e a assinatura do copista",
            summary: "Após ressuscitar, virar touro e tornar-se Faraó de Kemet, a história se encerra com o recado bem-humorado do escriba Annana.",
            ref: "Papiro d'Orbiney • Págs. XIII–XIX, linhas 125–183 (Moldenke, 1898)",
            nemesIntro: "Anúbis encontrou o coração do irmão, reviveu Bata em água fresca e, depois de virar touro sagrado e duas árvores perseas, Bata renasceu príncipe e assumiu o trono! Olha o desfecho real do papiro:",
            storyHtml: "Bata voltou a {{viver}}, governou {{kemet}} por 30 anos e nomeou Anúbis seu sucessor. {{fim}} — diz o colofão em tinta vermelha! A cópia foi concluída {{empaz}} pelo bibliotecário-chefe {{annana}}, que deixou um recado: quem falar bem ou mal desta história terá que se acertar com {{thoth}}!",
            keywords: {
                viver: { label: "viver", g: "𓋹𓈖𓐍", tr: "ꜥnḫ", pt: "Viver / Vida (Ankh)", rubric: false, breakdown: "𓋹 (triliteral ꜥnḫ) + 𓈖 (comp. n) + 𓐍 (comp. ḫ)", coptic: "ônḫ (ⲱⲛϩ)", note: "Complementos fonéticos confirmam o final do triliteral 𓋹 sem repetir o som." },
                kemet: { label: "Kemet (Egito)", g: "𓆎𓅓𓏏𓊖", tr: "Kmt", pt: "Kemet — A Terra Negra", rubric: false, breakdown: "𓆎 (km) + 𓅓 (m) + 𓏏 (fem. -t) + 𓊖 (cidade/país)", coptic: "Kême (ⲕⲏⲙⲉ)", note: "Do egípcio antigo Kmt veio o copta Kême — origem do nome Kemet Studio!" },
                fim: { label: "Assim termina", g: "𓇋𓅱𓊪𓅱", tr: "ỉw=f pw", pt: "Está concluído / Fim da história", rubric: true, breakdown: "𓇋𓅱 (auxiliar ỉw) + 𓊪𓅱 (pw)", coptic: "— (rubrica final)", note: "Escrito em tinta vermelha — o equivalente antigo do nosso FIM nos livros." },
                empaz: { label: "em paz", g: "𓅓𓊵𓏏𓊪", tr: "m ḥtp", pt: "Em paz / Com inteira satisfação", rubric: false, breakdown: "𓅓 (m = em) + 𓊵 (ḥtp) + 𓏏 (t) + 𓊪 (p)", coptic: "hôtp (ϩⲱⲧⲡ)", note: "Saudação Em Hotep!, dedicada aos escribas do Tesouro Real no colofão." },
                annana: { label: "Escriba Annana", g: "𓇋𓈖𓈖𓄿𓀀", tr: "Ỉnnꜣ", pt: "Annana (Ennana), bibliotecário-chefe", rubric: false, breakdown: "𓇋 (ỉ) + 𓈖 (n) + 𓈖 (n) + 𓄿 (ꜣ) + 𓀀 (homem)", coptic: "— (nome histórico)", note: "Copista real da 19ª Dinastia (~1200 a.C.), ativo sob Ramsés II, Merenptah e Seti II!" },
                thoth: { label: "Thoth", g: "𓅝𓀭", tr: "Ḏḥwty", pt: "Thoth (Deus da Escrita)", rubric: false, breakdown: "𓅝 (íbis no estandarte) + 𓀭 (deus)", coptic: "Thoout (ⲑⲟⲟⲩⲧ)", note: "Patrono dos escribas: Annana invoca a bênção — ou a bronca — de Thoth sobre o leitor!" }
            }
        },
        {
            id: "salt-abidos",
            level: "Nível 4",
            duration: "3 min",
            category: "História da Decifração",
            coverFile: "Capa4.jpg",
            coverPos: "center 22%",
            coverHiero: "𓇳𓅭 𓍷 𓏏𓄿𓉔𓄿𓂋𓈎𓄿",
            coverCaption: "Tábua de Abidos & Cartuchos • Henry Salt (1825)",
            title: "Zꜣ Rꜥ: O Segredo de Abidos",
            subtitle: "Como Young, Champollion e Salt decifraram os reis",
            summary: "A corrida científica de 1818 a 1825 que provou que os cartuchos dos faraós antigos e núbios também usavam sinais fonéticos.",
            ref: "Henry Salt (1825) • Essay on Dr. Young's and M. Champollion's Phonetic System",
            nemesIntro: "Muita gente achava em 1822 que hieróglifos só tinham letras fonéticas para nomes gregos e romanos. Mas Henry Salt, explorando templos no Alto Egito e na Núbia, provou o contrário:",
            storyHtml: "Ao comparar o cartucho de {{ptolomeu}} com o de Cleópatra, os pesquisadores notaram que o ganso e o disco solar antes do nome real não eram apenas filho de, mas sim {{filhosol}}. Logo depois, Salt leu nas paredes de Medinet Habu o nome do rei núbio {{taharqa}} e em Elefantina o de {{psametico}}, provando que a escrita fonética já brilhava séculos antes dos gregos!",
            keywords: {
                ptolomeu: { label: "Ptolomeu", g: "𓊪𓏏𓍯𓃭𓅓𓇌𓋴", tr: "P-t-o-l-m-y-s", pt: "Ptolomeu (Pedra de Roseta)", rubric: false, breakdown: "𓊪(P) 𓏏(T) 𓍯(O) 𓃭(L) 𓅓(M) 𓇌(I) 𓋴(S)", coptic: "— (grego em hieróglifos)", note: "Ponto de partida de Thomas Young e Champollion na Pedra de Roseta." },
                filhosol: { label: "Filho do Sol", g: "𓇳𓅭", tr: "zꜣ Rꜥ", pt: "Filho de Rá / Filho do Sol", rubric: false, breakdown: "𓇳 (Rá = Sol, escrito antes por honra) + 𓅭 (ganso = zꜣ, filho)", coptic: "— (título real)", note: "Descoberta célebre de Salt (1825): corresponde exatamente ao grego Υιος Ηλιου da Pedra de Roseta!" },
                taharqa: { label: "Taharqa", g: "𓏏𓄿𓉔𓄿𓂋𓈎𓄿", tr: "T-a-h-a-r-q-a", pt: "Faraó Taharqa (25ª Dinastia)", rubric: false, breakdown: "𓏏(T) 𓄿(A) 𓉔(H) 𓄿(A) 𓂋(R) 𓈎(Q) 𓄿(A)", coptic: "— (rei kushita)", note: "Confirmou em 1825 a historicidade do rei Tirhakah citado no Livro dos Reis e em Isaías." },
                psametico: { label: "Psamético", g: "𓊪𓋴𓅓𓍿𓎡", tr: "P-s-m-t-k", pt: "Psamético (26ª Dinastia)", rubric: false, breakdown: "𓊪(P) 𓋴(S) 𓅓(M) 𓍿(T/TJ) 𓎡(K)", coptic: "— (Período Saíta)", note: "Sob Psamético I (~650 a.C.), a escrita demótica começou a se consolidar a partir do hierático." }
            }
        },
        {
            id: "roberson-hieratico",
            level: "Nível 5",
            duration: "3 min",
            category: "Casa da Vida • Hierático",
            coverFile: "Capa6.jpg",
            coverPos: "center 26%",
            coverHiero: "𓏞 𓉐𓋹 𓅓𓆓𓄿𓏏𓏛",
            coverCaption: "Ofício do Escriba • Roberson (2018) & Faulkner",
            title: "Pr-ꜥnḫ: O Pincel dos Escribas",
            subtitle: "Dos hieróglifos de pedra ao hierático e ao copta",
            summary: "Como funcionava a escrita cursiva do dia a dia nos papiros e óstracos — sempre da direita para a esquerda — e seus sinais vivos no copta.",
            ref: "Joshua A. Roberson (2018) • A Very Brief Introduction to Hieratic & Faulkner",
            nemesIntro: "Nos templos a gente esculpia hieróglifos para durar a eternidade, mas no corre-corre do dia a dia ninguém tinha tempo de desenhar uma coruja perfeita a cada frase! Era aí que entrava o hierático:",
            storyHtml: "Na {{casadavida}}, cada {{escriba}} sentava com seu pincel de junco e tinta preta e vermelha sobre um {{papiro}} ou óstraco, escrevendo a forma cursiva sempre da direita para a esquerda. Para ganhar velocidade, eles usavam o traço global dos sinais, datavam cartas pelo {{anoreinado}} do faraó e criaram formas tão marcantes que sete sinais egípcios chegaram vivos até o {{copta}}!",
            keywords: {
                casadavida: { label: "Casa da Vida", g: "𓉐𓋹", tr: "Pr-ꜥnḫ", pt: "Casa da Vida (scriptorium)", rubric: false, breakdown: "𓉐 (pr = casa) + 𓋹 (ꜥnḫ = vida)", coptic: "— (Faulkner p. 110)", note: "O centro intelectual dos templos onde literatura, medicina, astronomia e rituais eram copiados." },
                escriba: { label: "escriba", g: "𓏞", tr: "sš", pt: "Escriba / Escrever", rubric: false, breakdown: "𓏞 (paleta com dois potes de tinta, pote de água e estojo de juncos)", coptic: "sah (ⲥⲁϩ)", note: "Repare na capa: o escriba até guarda pincéis reservas presos atrás da orelha!" },
                papiro: { label: "papiro", g: "𓅓𓆓𓄿𓏏𓏛", tr: "mḏꜣt", pt: "Rolo de papiro / Livro", rubric: false, breakdown: "𓅓 (m) + 𓆓 (ḏ) + 𓄿 (ꜣ) + 𓏏 (t) + 𓏛 (rolo selado)", coptic: "— (Faulkner p. 152)", note: "O hierático nasceu já na 4ª Dinastia (reinado de Quéops) para agilizar registros em papiro e óstracos." },
                anoreinado: { label: "ano de reinado", g: "𓆳𓊗", tr: "ḥꜣt-sp", pt: "Ano de reinado (data oficial)", rubric: true, breakdown: "𓆳 (ramo de palmeira = ano) + 𓊗 (vez/ocasião)", coptic: "— (Roberson §8)", note: "As datas oficiais seguiam a ordem: Ano de reinado → Mês (1–4) → Estação (ꜣḫt, prt ou šmw) → Dia (1–30)." },
                copta: { label: "alfabeto copta", g: "𓈙 𓆑 𓎛 𓆓", tr: "ϣ ϥ ϩ ϫ", pt: "Sinais egípcios no Copta", rubric: false, breakdown: "𓈙→ϣ (sh), 𓆑→ϥ (f), 𓐍→ϧ (kh), 𓎛→ϩ (h), 𓆓→ϫ (dj), 𓈎→ϭ (ch), 𓏙→ϯ (ti)", coptic: "7 letras herdadas (Roberson Tab. 1)", note: "Quando o Egito adotou o alfabeto grego, pegou 7 sinais do demótico (vindos do hierático!) para sons que não existiam no grego." }
            }
        }
    ];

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
            saltNote: "Achado marcante de Salt em Medinet Habu e Jebel Barkal: confirmou o rei núbio citado no Livro dos Reis e em Isaías!",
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

    // ==================== 2. ESTADO INTERNO ====================
    let activeLevelId = "all";
    let currentDeckKey = "faulkner";
    let deckCards = [];
    let cardIndex = 0;
    let cardFlipped = false;
    let masteredKeys = new Set();
    let showOstraconGuide = true;
    let inkColor = "#1F242B";
    let brushSize = 5;
    let storyProgress = loadStoryProgress();

    function loadStoryProgress() {
        try {
            return JSON.parse(localStorage.getItem("kemet_story_progress_v5") || "{}");
        } catch (e) {
            return {};
        }
    }

    function saveStoryProgress(id, status) {
        storyProgress[id] = status;
        try {
            localStorage.setItem("kemet_story_progress_v5", JSON.stringify(storyProgress));
        } catch (e) { /* ignore */ }
    }

    function esc(s) {
        return String(s == null ? "" : s)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function getNemesAvatarHtml() {
        const existing = document.getElementById("nemesHeaderAvatar");
        if (existing && existing.innerHTML.trim()) return existing.innerHTML;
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
        } catch (e) { /* ignore */ }
        document.body.removeChild(ta);
    }

    // ==================== 3. ESTILOS DO NOVO LAYOUT (CORES OFICIAIS KEMET) ====================
    function injectAppStyles() {
        if (document.getElementById("kemetAppLayoutCss")) return;
        const style = document.createElement("style");
        style.id = "kemetAppLayoutCss";
        style.textContent = `
            main {
                padding-bottom: 104px !important;
            }
            #mainNav {
                display: none !important;
            }
            .kemet-app-card {
                background-color: var(--bg-card);
                border: 1px solid var(--border-color);
                border-radius: 24px;
                box-shadow: var(--shadow-sm);
                transition: transform 0.16s ease, box-shadow 0.2s ease, border-color 0.2s ease;
            }
            .kemet-accent-lapis { border-left: 5px solid var(--lapis) !important; }
            .kemet-accent-gold { border-left: 5px solid var(--gold) !important; }
            .kemet-accent-royal { border-left: 5px solid #7C3AED !important; }

            .kemet-hero-banner {
                background: linear-gradient(135deg, #1E4E79 0%, #163B5C 58%, #235A8C 100%);
                color: #FFFFFF;
                border-radius: 26px;
                border: 1px solid rgba(197, 155, 39, 0.45);
                box-shadow: 0 14px 32px rgba(22, 59, 92, 0.24);
            }
            [data-theme="dark"] .kemet-hero-banner {
                background: linear-gradient(135deg, #173B5E 0%, #112B45 60%, #1F4E7A 100%);
                border-color: rgba(229, 185, 76, 0.38);
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.48);
            }

            .kemet-pill-switch {
                display: grid;
                grid-template-columns: 1fr 1fr;
                background-color: var(--bg-subtle);
                border: 1px solid var(--border-color);
                border-radius: 999px;
                padding: 4px;
            }
            .kemet-pill-switch button {
                border-radius: 999px;
                padding: 10px 14px;
                font-size: 13px;
                font-weight: 800;
                cursor: pointer;
                transition: all 0.18s ease;
                color: var(--text-muted);
            }
            .kemet-pill-switch button.active {
                background-color: var(--bg-card);
                color: var(--text-main);
                box-shadow: var(--shadow-sm);
            }

            .kemet-cover-box {
