/* ============================================================================
   KEMET STUDIO — APP NATIVO + 12 BARALHOS + CÉREBRO NEMES BIBLIOGRÁFICO & MINI-RAG (v7)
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
        gurgel: {
            title: "Gramática Fundamental (Gurgel Pereira)",
            source: "Gurgel Pereira (2016) — Gramática Fundamental de Egípcio Hieroglífico",
            cards: [
                { g: "𓅓𓂋", tr: "jmj-rꜣ (mr)", pt: "Superintendente / Ministro / Administrador", tag: "Lição F1.3.1", tip: "Literalmente 'a fala de comando está nele' (nisba jmj + rꜣ). Ex.: jmj-rꜣ pr-ḥḏ (ministro do tesouro) e jmj-rꜣ mšꜥ (general)." },
                { g: "𓊹𓉗", tr: "ḥw.t-nṯr", pt: "Templo ('Recinto do Deus')", tag: "Lição E5", tip: "Antecipação honorífica: nṯr é escrito antes por reverência, mas a fala e a transliteração mantêm a ordem ḥw.t-nṯr." },
                { g: "𓈗𓏥", tr: "mw (Falso Plural)", pt: "Água (substantivo singular com Z2)", tag: "Lição E2 §1", tip: "Líquidos (mw, jrp), matérias-primas (nbw, snṯr), coletivos (mšꜥ) e abstratos (nfrw) usam os 3 traços Z2 mas continuam no singular!" },
                { g: "𓊖𓏤𓏤", tr: "njw.tj (Falso Dual)", pt: "Duas cidades OU Citadino / Urbano (nisba)", tag: "Lição E2 §2", tip: "Como o dual feminino -.tj e o adjetivo nisba coincidem graficamente, o contexto define se é 'duas cidades' ou 'habitante da cidade'." },
                { g: "𓄤𓁷𓏤", tr: "nfr ḥr", pt: "Aquele que tem rosto belo / Gentil", tag: "Lição F3 §3", tip: "Construção de posse: diferente de ḥr nfr ('rosto belo'), aqui o adjetivo vem ANTES do substantivo em status constructus." },
                { g: "𓎡𓇋", tr: "ky / k.t / kj.wj", pt: "Outro / Outra / Outros", tag: "Lição F3 §1", tip: "Exceção famosa à ordem dos adjetivos: ky sempre vem ANTES do substantivo modificado (ex.: k.t (j)ḫ.t = outra coisa)." },
                { g: "𓅨𓂋𓏤𓅨𓂋𓏥", tr: "wr wr.w", pt: "O maior de todos ('o grande dos grandes')", tag: "Lição F4.2", tip: "Superlativo por ligação genitiva direta! Outro clássico é nṯr nṯr.w ('Deus dos deuses') e wr jmj sꜥḥ.w ('o maior dos dignitários')." },
                { g: "𓈞𓏏𓈖𓏏𓃀", tr: "ḥm.t n.t wꜥb", pt: "A esposa do sacerdote purificador", tag: "Lição E4.4 §2", tip: "No genitivo indireto egípcio, o adjetivo genitivo (n, n.t, n.w) concorda com o PRIMEIRO substantivo (ḥm.t, feminino), e não com o segundo!" },
                { g: "𓊪𓄿𓇋𓆑𓉐", tr: "pꜣy=f pr", pt: "A casa dele (Artigo Possessivo)", tag: "Lição H2.4.1", tip: "Evolução do Egípcio Médio tardio: pꜣy concorda com o objeto possuído (pr, masc.) e =f concorda com o possuidor ('ele')." },
                { g: "𓆓𓂧𓇋𓈖𓆑", tr: "ḏd.jn=f", pt: "Então ele disse... (Sequencial Narrativo)", tag: "Lição S", tip: "O afixo -.jn encadeia eventos nas histórias (como O Náufrago e Papiro Westcar). Os outros sequenciais são -.ḫr e -.kꜣ." },
                { g: "𓇋𓅱𓀀𓃀𓎡𓅱𓇋", tr: "jw=j wꜥb.kwj", pt: "Eu estou puro (Estativo 1ª pessoa)", tag: "Lição T", tip: "O Estativo (pseudo-particípio) expressa o estado resultante. A terminação .kwj é marca exclusiva da 1ª pessoa do singular!" },
                { g: "𓏏𓅓", tr: "tm (verbo de negação)", pt: "Não fazer / Cessar de", tag: "Lição Z", tip: "Verbo auxiliar de negação usado para negar infinitivos, particípios, formas relativas e subjuntivos." },
                { g: "𓊗𓏤𓏤", tr: "sp 2", pt: "Duas vezes (Repetição / Intensidade)", tag: "Lição I3", tip: "Manda repetir uma fala (m snḏ sp 2 = 'Não tema! Não tema!') ou intensifica um adjetivo (wr sp 2 = 'muito grande')." },
                { g: "𓆓𓋴𓆑", tr: "ḏs=f", pt: "Ele mesmo / Próprio (Reflexivo)", tag: "Lição I2", tip: "Combina ḏs ('próprio') com o sufixo pronominal: jb=j ḏs=j ('meu próprio coração'), m rn Rꜥ ḏs=f ('em nome do próprio Rá')." }
            ]
        },
        cardoso: {
            title: "Sintaxe & Textos Reais (Ciro F. Cardoso)",
            source: "Ciro Flamarion Cardoso (2000) — Curso de Língua Egípcia",
            cards: [
                { g: "𓋴𓈎𓂋𓋹", tr: "sqr-ꜥnḫ", pt: "Prisioneiro / Cativo (lit. 'golpeado vivo')", tag: "Cardoso p. 4", tip: "Exemplo clássico de duas palavras fundidas por hífen formando um novo conceito composto." },
                { g: "𓄔𓅓𓏏𓅱𓆑", tr: "sḏm.tw=f", pt: "Ele é ouvido (Passivo impessoal)", tag: "Cardoso p. 27", tip: "A partícula .tw inserida após a raiz verbal gera a voz passiva tanto no presente quanto no passado (sḏm.n.tw=f)." },
                { g: "𓄔𓅓𓏏𓇋𓆑𓇋", tr: "sḏm.ty.fy", pt: "Aquele que vier a ouvir (Particípio Futuro)", tag: "Cardoso p. 69", tip: "Muito comum nas invocações aos vivos em estelas: swꜣ.t(y).sn ('aqueles que vierem a passar por esta tumba')." },
                { g: "𓋹𓏥𓁶𓏥𓇿", tr: "ỉ ꜥnḫw tpyw tꜣ", pt: "Ó vivos que estais sobre a terra!", tag: "Estela Userur (BM 579)", tip: "Abertura clássica da Invocação aos Vivos, pedindo aos passantes que recitem uma oferenda de voz." },
                { g: "𓇓𓏏𓈖𓊵𓏙𓊪𓄿𓇋𓏏𓈖", tr: "ḥtp-dỉ-nsw pꜣ Ỉtn ꜥnḫ", pt: "Oferenda real ao Aton vivo (Amarna)", tag: "Cardoso p. 75", tip: "No período de Akhenaton, o Aton vivo substituiu Osíris na fórmula funerária — uma ruptura radical na religião egípcia!" },
                { g: "𓇋𓅱𓎡𓏏𓎛𓈖𓏏𓇋", tr: "ỉw=k tḥn.t(ỉ) ꜥn.tỉ wsr.t(ỉ)", pt: "És resplandecente, formoso e forte", tag: "Pequeno Hino a Aton", tip: "Três estativos em sequência louvando o disco solar Aton ao nascer no horizonte (Tumba de Apy, Amarna)." },
                { g: "𓁶𓂋𓂧𓈖𓈞𓋴𓏏", tr: "tp-rd n ḥmst n ṯꜣty", pt: "Instrução para a audiência do Vizir", tag: "Tumba de Rekhmira", tip: "Abre 'As Obrigações do Vizir': o vizir sentava na cadeira phdw com 40 bastões de couro dispostos à sua frente." },
                { g: "𓇋𓅓𓈖𓊵𓏏𓊪𓅭𓇳", tr: "ḥr(y)-ỉst m st-mꜣꜥt", pt: "Capataz no Lugar da Verdade (Deir el-Medina)", tag: "Estela de Neferhotep", tip: "St-mꜣꜥt ('Lugar da Verdade') era o nome oficial da necrópole tebana dos construtores do Vale dos Reis!" },
                { g: "𓇋𓈖𓎡𓇓𓆓𓂧𓁹", tr: "ỉnk nsw ḏdw ỉrw", pt: "Eu sou um rei cuja fala é a ação", tag: "Estela de Semna II", tip: "Proclamação de Senusret III (Ano 16, 1862 a.C.) na fronteira da Núbia: combina dois particípios diretos (ḏdw ỉrw)." },
                { g: "𓅓𓂋𓂧𓇋𓅱", tr: "ḥdỉ / ḫntỉ", pt: "Navegar para o norte (ḥdỉ) / para o sul (ḫntỉ)", tag: "Cardoso p. 33", tip: "No Egito o Nilo guia tudo: descer a correnteza é ir ao norte (ḥdỉ); subir a vela contra a corrente é ir ao sul (ḫntỉ)!" },
                { g: "𓂋𓂧𓂋𓆑", tr: "r-ḏr=f / mỉ-qd=f", pt: "Inteiro / Todo ('até seu limite' / 'como sua forma')", tag: "Cardoso p. 43", tip: "Duas expressões idiomáticas super frequentes para dizer 'o país inteiro' (tꜣ pn r-ḏr=f) ou 'toda a rua' (mỉ-qd=s)." },
                { g: "𓈖𓏏𓏏𓂜𓏏𓏏", tr: "ntt ỉwtt", pt: "Tudo ('o que existe e o que não existe')", tag: "Cardoso p. 59", tip: "Combina o nisba relativo afirmativo ntt com o negativo ỉwtt — jeito poético egípcio de abranger a totalidade!" }
            ]
        },
        oliveira: {
            title: "Dicionário Hieróglifo–Português (Francis Oliveira)",
            source: "Francis L. R. de Oliveira (2008) — A Escrita Sagrada do Egito Antigo",
            cards: [
                { g: "𓇋𓅱𓅓𓊵𓏏𓊪", tr: "ỉw m ḥtp", pt: "Venha em paz!", tag: "Oliveira — Epígrafe", tip: "Saudação hospitaleira que abre o dicionário brasileiro de Francis Oliveira." },
                { g: "𓎡𓆑𓄿𓄣", tr: "kfꜣ-ỉb", pt: "Cuidadoso / Atento / Discreto", tag: "Oliveira p. 25", tip: "Mais uma expressão formada com ỉb ('coração/mente'): o egípcio descreve traços de caráter pelo estado do coração!" },
                { g: "𓂧𓈖𓋴𓄣", tr: "dns-ỉb", pt: "Discreto / Ponderado ('pesado de coração')", tag: "Oliveira p. 28", tip: "Ter o coração 'pesado/firme' (dns) significava ser sério, confiável e saber guardar segredos." },
                { g: "𓁷𓏤𓂝𓏤𓏤", tr: "ḥr-ꜥwy", pt: "Imediatamente / Na mesma hora", tag: "Oliveira p. 39", tip: "Literalmente 'sobre os dois braços' — expressão muito comum em ordens reais e narrativas!" },
                { g: "𓋴𓈙𓏏𓍔𓄿𓏴𓏥", tr: "sštꜣ", pt: "Segredo / Mistério sagrado", tag: "Oliveira p. 107", tip: "Usada em títulos sacerdotais como ḥry-sštꜣ ('chefe dos segredos / mestre dos mistérios')." },
                { g: "𓐍𓈖𓅓𓋴𓀙", tr: "ḫnms", pt: "Amigo / Companheiro", tag: "Oliveira p. 129", tip: "Na Estela do harpista Neferhotep, foi justamente seu ḫnms (amigo) quem encomendou a estela em sua homenagem." },
                { g: "𓇆𓅨𓂋𓈙", tr: "wꜣḏ-wr", pt: "Mar ('O Grande Verde')", tag: "Oliveira p. 125", tip: "Nome poético dado pelos egípcios ao Mar Mediterrâneo e ao Mar Vermelho: literalmente 'o grande verde'!" },
                { g: "𓆤𓏏𓏊𓏥", tr: "bỉt", pt: "Mel", tag: "Oliveira p. 23", tip: "A mesma abelha 𓆤 que simboliza o Baixo Egito (bỉty) escreve a palavra 'mel' (bỉt)!" },
                { g: "𓆓𓂝𓊡", tr: "ḏꜥ", pt: "Tempestade / Ventania", tag: "Oliveira p. 29", tip: "Leva o determinativo da vela enfunada 𓊡 (P5) — a mesma de ṯꜣw ('vento / sopro da vida')." },
                { g: "𓋴𓐍𓂋𓏛", tr: "sḫr", pt: "Plano / Conselho / Pensamento / Modo de agir", tag: "Oliveira p. 103", tip: "Aparece tanto na Estela de Seti I quanto em O Náufrago: 'o plano / desígnio' de um rei ou deus." },
                { g: "𓂋𓈙𓅱𓏏𓂉𓏛", tr: "ršwt", pt: "Alegria / Regozijo", tag: "Oliveira p. 95", tip: "Repare no determinativo do nariz 𓂉 (D19): para os egípcios, respirar fundo e sentir alegria estavam ligados!" },
                { g: "𓋴𓏠𓈖𓐍𓍊𓏛", tr: "smnḫ", pt: "Aperfeiçoar / Restaurar / Embelezar", tag: "Oliveira p. 103", tip: "Verbo causativo (s- + mnḫ) favorito dos faraós ao restaurar templos e monumentos antigos." },
                { g: "𓋴𓋹𓈖𓐍", tr: "sꜥnḫ", pt: "Fazer viver / Perpetuar / Nutrir", tag: "Oliveira p. 105", tip: "Causativo de ꜥnḫ ('viver'): sꜥnḫ rn=f ('fazer viver o nome dele') era o maior presente a um ancestral." },
                { g: "𓊪𓏏𓂋𓁻", tr: "ptr", pt: "Contemplar / Observar", tag: "Oliveira p. 88", tip: "Com o determinativo do olho pintado 𓁻 (D6), significa contemplar; sem ele, ptr é o interrogativo 'Quem? / O quê?'!" }
            ]
        },
        fontoura: {
            title: "Templos, Estelas & Fórmulas (Antonio Fontoura)",
            source: "Antonio Fontoura (2017) — Hieróglifos Egípcios",
            cards: [
                { g: "𓅃𓊁", tr: "Ḥr (Nome de Hórus)", pt: "1º dos 5 Grandes Nomes do Faraó (no Serekh)", tag: "Fontoura Cap. 5", tip: "O falcão Hórus pousado sobre a fachada do palácio (serekh) representa o faraó como Hórus vivo." },
                { g: "𓅒", tr: "Nbty ('As Duas Damas')", pt: "2º Grande Nome (Nekhbet do Sul + Wadjet do Norte)", tag: "Fontoura Cap. 5", tip: "Une a deusa-abutre do Alto Egito e a deusa-cobra do Baixo Egito sobre dois cestos nb." },
                { g: "𓅉", tr: "Ḥr-nbw (Hórus de Ouro)", pt: "3º Grande Nome do Faraó", tag: "Fontoura Cap. 5", tip: "Falcão Hórus pousado sobre o colar de ouro 𓋞 (nbw), simbolizando eternidade e brilho divino." },
                { g: "𓎟𓁹𓐍𓏏", tr: "nb ỉrt-ḫt", pt: "Senhor dos Rituais ('Mestre das Oferendas')", tag: "Fontoura Cap. 5", tip: "Título real frequentíssimo antes dos cartuchos nos templos: destaca o faraó como oficiante supremo." },
                { g: "𓎂𓋹𓇉𓄿𓆑𓎟", tr: "sꜣ ꜥnḫ ḥꜣ=f nb", pt: "Toda proteção e toda vida ao redor dele", tag: "Fontoura Cap. 8", tip: "A clássica Fórmula de Proteção gravada nas costas do faraó nas cenas de oferenda dos templos!" },
                { g: "𓆓𓂧𓌃𓇋𓈖", tr: "ḏd mdw ỉn...", pt: "Palavras ditas por [Divindade]:", tag: "Fontoura Cap. 8", tip: "Abre todas as falas dos deuses nos templos — o pronome 'eu' costuma ficar implícito na própria imagem do deus." },
                { g: "𓂞𓈖𓀀𓈖𓎡𓋹𓌀𓎟", tr: "dỉ.n(=ỉ) n=k ꜥnḫ wꜣs nb", pt: "Eu dei para ti toda vida e todo poder", tag: "Fontoura Cap. 8", tip: "Resposta clássica de Montu, Amon ou Sokar após receberem a oferenda do faraó (ex.: Capela Branca de Sesóstris I)." },
                { g: "𓈞𓏏𓇓𓅨𓂋𓏏", tr: "ḥmt-nsw wrt", pt: "Grande Esposa Real (Rainha principal)", tag: "Painel de Nefertari", tip: "Título de Nefertari em sua tumba: 'Grande Esposa Real, Senhora das Duas Terras, Nefertari Merit-en-Mut'." },
                { g: "𓈖𓂓𓈖", tr: "n kꜣ n", pt: "Para o Ka de...", tag: "Fontoura Cap. 7", tip: "Parte 5 da Fórmula de Oferenda nas estelas: direciona todo o banquete ritual para a força vital (Ka) do falecido." },
                { g: "𓌨𓂋𓎛𓃀", tr: "ẖry-ḥbt", pt: "Sacerdote-Leitor ('o que carrega o rolo ritual')", tag: "Fontoura Cap. 7", tip: "Era o sacerdote letrado responsável por recitar os hinos e fórmulas sagradas nos templos e funerais." },
                { g: "𓄟𓋴𓈖", tr: "ms n / ỉr n", pt: "Nascido de (mãe) / Gerado por (pai)", tag: "Fontoura Cap. 7", tip: "Nas estelas funerárias, ms n identifica a mãe do falecido e ỉr n identifica o pai — ouro puro para genealogia!" },
                { g: "𓁹𓅱𓊪𓏏", tr: "ỉrp ỉr=f dỉ ꜥnḫ", pt: "Oferecer vinho, para que ele dê a vida", tag: "Deir el-Bahari (Tutmés III)", tip: "Legenda típica entre o rei e o deus nos templos: a ação ritual aparece no infinitivo (oferecer vinho, incenso ou pão branco)." }
            ]
        },
        africakush: {
            title: "Kemet, Núbia & Cuxe (Nei Lopes & Darnell)",
            source: "Nei Lopes (2011) & John C. Darnell — Estela de Seti I em Kurkur",
            cards: [
                { g: "𓇿𓐮𓈉", tr: "Tꜣ-Sty", pt: "Ta-Seti — A Núbia ('A Terra do Arco')", tag: "Nei Lopes & Darnell", tip: "Nome egípcio da Núbia e do 1º Nomo do Sul, celebrando a lendária perícia dos arqueiros núbios." },
                { g: "𓇿𓊹", tr: "Tꜣ-nṯr", pt: "Ta-Netjer ('A Terra do Sagrado')", tag: "Nei Lopes — Introdução", tip: "Nome reverente dado pelos egípcios às regiões sagradas a sudeste (Etiópia, Punt e terras do incenso)." },
                { g: "𓎡𓄿𓈙𓈉", tr: "Kꜣš (Kš)", pt: "Reino de Cuxe (Querma, Napata e Meroe)", tag: "Nei Lopes — Verbete Cuxe", tip: "Grande civilização núbia que governou todo o vale do Nilo na 25ª Dinastia (Piye, Xabaca, Taharca e Tanutamon)." },
                { g: "𓇳𓏠𓆄", tr: "Mn-Mꜣꜥt-Rꜥ (Seti I)", pt: "Menmaatre ('Eterna é a Justiça de Rá')", tag: "Darnell — Estela Kurkur", tip: "Prenome de Seti I gravado na Estela do Oásis de Kurkur (Ano 4, 3º mês de Peret, dia 20), diante do deus Khnum." },
                { g: "𓌲𓈖𓁨𓏥", tr: "ỉkm n ḥḥw", pt: "Escudo para milhões", tag: "Estela de Seti I (Kurkur)", tip: "Epíteto militar poético de Seti I na fronteira núbia, seguido por sbty n ḥfnw ('muralha para centenas de milhares')." },
                { g: "𓁝𓎟𓋀𓏏", tr: "Ḫnmw nb ỉmntt", pt: "Khnum, Senhor do Oeste (e das Cataratas)", tag: "Estela de Seti I (Kurkur)", tip: "Na estela de Kurkur, Seti I oferece dois potes nw a Khnum, guardião de Elefantina, Biggeh e das rotas do deserto." },
                { g: "𓎡𓂧𓎡𓁐", tr: "Kdke (Candace)", pt: "Rainha-Mãe soberana de Meroe (Cuxe)", tag: "Nei Lopes — Candace", tip: "Do meroítico ktke/kdke: soberanas como Amanirenas, Amani-xaquete e Amanitare governaram Cuxe com poder civil e militar!" },
                { g: "𓇋𓅓𓊵𓏏𓊪", tr: "Ỉmḥtp (Imhotep)", pt: "Imhotep ('Aquele que vem em paz')", tag: "Nei Lopes — Imhotep", tip: "Chanceler, arquiteto da Pirâmide de Degraus de Djoser (~2700 a.C.), médico e filósofo — deificado séculos depois!" },
                { g: "𓋴𓃀𓄿𓇋𓏏", tr: "Sbꜣyt (Seboyet)", pt: "Ensinamentos / Filosofia sapiencial de Kemet", tag: "Nei Lopes — Amenemope", tip: "Gênero de sábios como Ptah-hotep, Kagemni e Amenemope; para Obenga, a raiz sbꜣ ('saber') ecoa na tradição filosófica antiga." },
                { g: "𓊨𓏏𓆄", tr: "St-Mꜣꜥt (Deir el-Medina)", pt: "Vila dos artesãos e escribas do Vale dos Reis", tag: "Nei Lopes — Deir el-Medina", tip: "Enquanto a alfabetização geral no Egito era de 1–2%, em Deir el-Medina a maioria dos homens sabia ler e escrever!" },
                { g: "𓈋𓃀𓂋𓎡", tr: "Ḏw-wꜥb (Djebel Barcal)", pt: "A Montanha Pura ('Olimpo dos Núbios')", tag: "Nei Lopes — Djebel Barcal", tip: "Santuário sagrado de Amon em Napata (próximo à 4ª Catarata), onde os reis de Cuxe eram legitimados e coroados." },
                { g: "𓌃𓏞", tr: "Escrita Meroítica", pt: "Alfabeto próprio do Reino de Meroe (séc. III–II a.C.)", tag: "Nei Lopes — Meroítica", tip: "Inspirada nos hieróglifos egípcios, tinha formas hieroglífica e cursiva com valores alfabéticos e separador de palavras!" }
            ]
        },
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
    let currentDeckKey = "gurgel";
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
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 9;
                border-radius: 18px;
                overflow: hidden;
                background: linear-gradient(135deg, #163B5C 0%, #1E4E79 52%, #2B2418 100%);
                border: 1px solid var(--border-color);
            }
            .kemet-cover-box::after {
                content: "";
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 46%;
                background: linear-gradient(to top, rgba(15, 23, 42, 0.65), transparent);
                z-index: 3;
                pointer-events: none;
            }
            .kemet-cover-doc {
                position: absolute;
                inset: 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 16px;
                text-align: center;
                background:
                    radial-gradient(circle at 20% 20%, rgba(229, 185, 76, 0.22), transparent 55%),
                    linear-gradient(145deg, #142F4B 0%, #1E4E79 55%, #111827 100%);
            }
            .kemet-cover-img {
                position: relative;
                z-index: 2;
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
            }
            .kemet-cover-badge {
                position: absolute;
                left: 12px;
                bottom: 12px;
                z-index: 5;
                padding: 5px 12px;
                border-radius: 999px;
                background: rgba(15, 23, 42, 0.85);
                color: #FDE68A;
                font-size: 11px;
                font-weight: 800;
                backdrop-filter: blur(4px);
                border: 1px solid rgba(229, 185, 76, 0.4);
            }

            #kemetBottomNav {
                position: fixed;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 35;
                background-color: var(--bg-card);
                border-top: 1px solid var(--border-color);
                box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.08);
                padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px));
            }
            [data-theme="dark"] #kemetBottomNav {
                box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.45);
            }
            .kemet-bnav-inner {
                max-width: 680px;
                margin: 0 auto;
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                gap: 4px;
            }
            .kemet-bnav-btn {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 2px;
                padding: 7px 4px;
                border-radius: 14px;
                color: var(--text-muted);
                font-size: 11px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.16s ease;
                border: none;
                background: transparent;
            }
            .kemet-bnav-btn.active {
                background-color: var(--lapis-soft);
                color: var(--lapis);
                font-weight: 800;
            }
            .kemet-bnav-btn svg {
                width: 20px;
                height: 20px;
                stroke-width: 2;
            }

            #nemesChatPanel { bottom: 84px !important; }
            #toastContainer { bottom: 84px !important; }
        `;
        document.head.appendChild(style);
    }

    // ==================== 4. BARRA INFERIOR FIXA (5 ABAS) ====================
    function setupBottomNav() {
        if (document.getElementById("kemetBottomNav")) return;

        const nav = document.createElement("nav");
        nav.id = "kemetBottomNav";
        nav.setAttribute("aria-label", "Navegação principal");
        nav.innerHTML = `
            <div class="kemet-bnav-inner">
                <button type="button" class="kemet-bnav-btn" data-btab="inicio">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"/></svg>
                    <span>Início</span>
                </button>
                <button type="button" class="kemet-bnav-btn" data-btab="curso">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.25v13.5m0-13.5C10.5 5.1 8.3 4.5 5.5 4.5A2.5 2.5 0 003 7v11.5A2.5 2.5 0 015.5 21c2.8 0 5 .6 6.5 1.75m0-16.5C13.5 5.1 15.7 4.5 18.5 4.5A2.5 2.5 0 0121 7v11.5a2.5 2.5 0 01-2.5 2.5c-2.8 0-5 .6-6.5 1.75"/></svg>
                    <span>Curso</span>
                </button>
                <button type="button" class="kemet-bnav-btn" data-btab="historias">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 4h11a2 2 0 012 2v13a1 1 0 01-1 1H6a2 2 0 01-2-2V6a2 2 0 012-2zm0 0v14m4-10h5m-5 4h5"/></svg>
                    <span>Histórias</span>
                </button>
                <button type="button" class="kemet-bnav-btn" data-btab="praticar">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l2.651 2.651M7.5 19.5l-4 1 1-4L15.362 5.638a1.875 1.875 0 012.651 0l.35.35a1.875 1.875 0 010 2.651L7.5 19.5z"/></svg>
                    <span>Praticar</span>
                </button>
                <button type="button" class="kemet-bnav-btn" data-btab="criar">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>
                    <span>Criar</span>
                </button>
            </div>
        `;
        document.body.appendChild(nav);

        nav.querySelectorAll(".kemet-bnav-btn").forEach(btn => {
            btn.addEventListener("click", () => navigateTo(btn.dataset.btab));
        });
    }

    function hideAllMainPanels() {
        document.querySelectorAll("main > .tab-panel, main > .kemet-app-panel").forEach(el => {
            el.classList.add("hidden");
            el.classList.remove("block");
        });
    }

    function navigateTo(tab, opts) {
        hideAllMainPanels();

        document.querySelectorAll(".kemet-bnav-btn").forEach(b => {
            b.classList.toggle("active", b.dataset.btab === tab);
        });

        if (tab === "inicio") {
            const p = document.getElementById("kemet-panel-inicio");
            if (p) { p.classList.remove("hidden"); p.classList.add("block"); }
            syncHomeDashboard();
        } else if (tab === "curso") {
            const p = document.getElementById("tab-trilha");
            if (p) { p.classList.remove("hidden"); p.classList.add("block"); }
            applyLevelFilter();
        } else if (tab === "historias") {
            const p = document.getElementById("kemet-panel-historias");
            if (p) { p.classList.remove("hidden"); p.classList.add("block"); }
            if (opts && opts.storyId) openStoryReader(opts.storyId);
            else renderStoriesList();
        } else if (tab === "praticar") {
            const p = document.getElementById("kemet-panel-praticar");
            if (p) { p.classList.remove("hidden"); p.classList.add("block"); }
            setPracticeView((opts && opts.sub) || "hub", opts && opts.deck);
        } else if (tab === "criar") {
            const p = document.getElementById("tab-construtor");
            if (p) { p.classList.remove("hidden"); p.classList.add("block"); }
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // ==================== 5. ABA INÍCIO ====================
    function setupHomePanel() {
        const mainEl = document.querySelector("main");
        if (!mainEl || document.getElementById("kemet-panel-inicio")) return;

        const sec = document.createElement("section");
        sec.id = "kemet-panel-inicio";
        sec.className = "kemet-app-panel max-w-2xl mx-auto space-y-4 hidden";
        sec.innerHTML = `
            <div class="kemet-hero-banner p-6 space-y-4">
                <span class="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider"
                      style="background: rgba(255,255,255,0.16); color: #FDE68A;">
                    SEU CURSO • CASA DA VIDA
                </span>
                <div>
                    <h1 id="homeGreeting" class="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">Olá, Escriba!</h1>
                    <p class="text-sm text-blue-100 mt-1.5 leading-relaxed">
                        Sua ponte para ler hieróglifos. Curso completo de Escriba Júnior a Faraó, no seu ritmo.
                    </p>
                </div>
                <div class="text-xs text-blue-100 space-y-0.5">
                    <div class="font-bold">📅 Progresso da jornada: <span id="homeHeroLessons" class="text-amber-300">0 / 90 lições</span></div>
                    <div class="italic opacity-90">Cada sinal decifrado mantém viva a língua de Kemet.</div>
                </div>
                <div class="grid grid-cols-2 gap-3 pt-1">
                    <div class="p-3.5 rounded-2xl" style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.18);">
                        <div class="flex items-center gap-2 text-2xl font-extrabold">
                            <span>🔥</span><span id="homeStreakVal">1</span>
                        </div>
                        <div class="text-xs text-blue-100 mt-0.5">dias estudados</div>
                    </div>
                    <div class="p-3.5 rounded-2xl" style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.18);">
                        <div class="flex items-center gap-2 text-2xl font-extrabold">
                            <span>⭐</span><span id="homeXpVal">0</span>
                        </div>
                        <div class="text-xs text-blue-100 mt-0.5">XP total</div>
                    </div>
                </div>
            </div>

            <div class="kemet-app-card kemet-accent-lapis p-5 space-y-4">
                <div class="flex items-center gap-3.5">
                    <div class="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                         style="background-color: var(--lapis-soft); border: 2px solid var(--lapis);">
                        <span class="hiero text-3xl text-lapis">𓆄</span>
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-[11px] font-extrabold uppercase tracking-wider text-lapis">Continue aprendendo</span>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold"
                                  style="background-color: var(--lapis); color: #FFFFFF;">Nível 1</span>
                        </div>
                        <div class="text-base font-extrabold mt-0.5 truncate">Trilha de Hieróglifos</div>
                        <div class="flex items-center gap-2 mt-2">
                            <div class="flex-1 h-2 rounded-full theme-subtle overflow-hidden">
                                <div id="homeProgressBar" class="h-full rounded-full transition-all duration-300"
                                     style="width: 0%; background: linear-gradient(90deg, var(--lapis), var(--gold));"></div>
                            </div>
                            <span id="homeProgressLabel" class="text-xs font-bold text-muted shrink-0">0/90 · 0%</span>
                        </div>
                    </div>
                </div>
                <button id="homeContinueBtn" type="button" class="w-full py-3 rounded-full btn-primary text-sm font-extrabold cursor-pointer shadow-sm">
                    Continuar agora ›
                </button>
            </div>

            <div class="kemet-app-card kemet-accent-gold p-5 space-y-4">
                <div class="flex items-center gap-3.5">
                    <div class="relative w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                         style="background-color: var(--gold-soft); border: 2px solid var(--gold);">
                        <span class="text-2xl">✨</span>
                        <span class="absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold"
                              style="background-color: var(--lapis); color: #FFFFFF;">112</span>
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Revisão inteligente</div>
                        <div class="text-base font-extrabold mt-0.5">112 verbetes em 12 baralhos</div>
                        <div class="text-xs text-muted mt-0.5">Gurgel Pereira, Cardoso, Oliveira, Fontoura, Nei Lopes, Darnell, Faulkner e d'Orbiney.</div>
                    </div>
                </div>
                <button id="homeReviewBtn" type="button" class="w-full py-3 rounded-full text-sm font-extrabold cursor-pointer shadow-sm"
                        style="background: linear-gradient(135deg, var(--gold), #A87F1B); color: #FFFFFF;">
                    Revisar agora ›
                </button>
            </div>

            <div class="space-y-2.5 pt-1">
                <h2 class="text-base font-extrabold px-1">Explore</h2>
                <div class="grid grid-cols-2 gap-3">
                    <button id="homeExpStories" type="button" class="kemet-app-card p-4 text-left cursor-pointer hover:scale-[1.01]">
                        <div class="text-xl mb-1">📜</div>
                        <div class="text-sm font-extrabold">Histórias</div>
                        <div class="text-xs text-muted mt-0.5">6 capítulos com o Nemes</div>
                    </button>
                    <button id="homeExpOstracon" type="button" class="kemet-app-card p-4 text-left cursor-pointer hover:scale-[1.01]">
                        <div class="text-xl mb-1">✍️</div>
                        <div class="text-sm font-extrabold">Óstraco</div>
                        <div class="text-xs text-muted mt-0.5">Desenhe os hieróglifos</div>
                    </button>
                    <button id="homeExpCreate" type="button" class="kemet-app-card p-4 text-left cursor-pointer hover:scale-[1.01]">
                        <div class="text-xl mb-1">𓍷</div>
                        <div class="text-sm font-extrabold">Cartuchos</div>
                        <div class="text-xs text-muted mt-0.5">Construtor &amp; Salt 1825</div>
                    </button>
                    <button id="homeExpNemes" type="button" class="kemet-app-card p-4 text-left cursor-pointer hover:scale-[1.01]">
                        <div class="text-xl mb-1">💬</div>
                        <div class="text-sm font-extrabold">Tutor Nemes</div>
                        <div class="text-xs text-muted mt-0.5">Tire dúvidas ao vivo</div>
                    </button>
                </div>
            </div>
        `;
        mainEl.insertBefore(sec, mainEl.firstChild);

        document.getElementById("homeContinueBtn").addEventListener("click", () => navigateTo("curso"));
        document.getElementById("homeReviewBtn").addEventListener("click", () => navigateTo("praticar", { sub: "flashcards", deck: "gurgel" }));
        document.getElementById("homeExpStories").addEventListener("click", () => navigateTo("historias"));
        document.getElementById("homeExpOstracon").addEventListener("click", () => navigateTo("praticar", { sub: "ostracon" }));
        document.getElementById("homeExpCreate").addEventListener("click", () => navigateTo("criar"));
        document.getElementById("homeExpNemes").addEventListener("click", () => {
            const btn = document.getElementById("nemesHeaderBtn");
            if (btn) btn.click();
        });

        ["hudStreak", "hudXp", "overallProgressText", "headerSubtitle"].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                new MutationObserver(syncHomeDashboard).observe(el, { childList: true, characterData: true, subtree: true });
            }
        });
        syncHomeDashboard();
    }

    function syncHomeDashboard() {
        const streak = (document.getElementById("hudStreak") || {}).textContent || "1";
        const xp = (document.getElementById("hudXp") || {}).textContent || "0";
        const progText = (document.getElementById("overallProgressText") || {}).textContent || "0 / 90 lições (0%)";
        const progBar = document.getElementById("overallProgressBar");
        const subText = (document.getElementById("headerSubtitle") || {}).textContent || "";

        const namePart = subText.split("•")[0].trim() || "Escriba";
        const greetEl = document.getElementById("homeGreeting");
        if (greetEl) greetEl.textContent = `Olá, ${namePart}!`;

        const sEl = document.getElementById("homeStreakVal");
        const xEl = document.getElementById("homeXpVal");
        const hlEl = document.getElementById("homeHeroLessons");
        const plEl = document.getElementById("homeProgressLabel");
        const pbEl = document.getElementById("homeProgressBar");

        if (sEl) sEl.textContent = streak;
        if (xEl) xEl.textContent = xp;
        if (hlEl) hlEl.textContent = progText.replace(/\s*\(.*\)/, "");
        if (plEl) plEl.textContent = progText.replace(" lições ", " · ").replace(/[()]/g, "");
        if (pbEl && progBar) pbEl.style.width = progBar.style.width || "0%";
    }

    // ==================== 6. SESSÕES POR NÍVEIS NA ABA CURSO ====================
    function setupLevelSessions() {
        const unitsContainer = document.getElementById("unitsContainer");
        if (!unitsContainer || document.getElementById("kemetLevelBar")) return;

        const bar = document.createElement("div");
        bar.id = "kemetLevelBar";
        bar.className = "kemet-app-card p-4 space-y-3";
        bar.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div class="text-xs font-extrabold uppercase tracking-wider text-gold">Sessões por Níveis</div>
                    <p id="kemetLevelDesc" class="text-xs text-muted mt-0.5">${esc(LEVELS[0].desc)}</p>
                </div>
                <button id="kemetTrainThisLevelBtn" type="button"
                    class="px-3.5 py-1.5 rounded-full text-xs font-extrabold cursor-pointer transition hover:scale-[1.02]"
                    style="background-color: var(--gold-soft); color: var(--gold); border: 1px solid var(--border-color);">
                    ✏️ Praticar sem questões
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
            btn.className = "kemet-level-pill px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition";
            btn.textContent = lv.label;
            btn.addEventListener("click", () => {
                activeLevelId = lv.id;
                applyLevelFilter();
            });
            pillsWrap.appendChild(btn);
        });

        document.getElementById("kemetTrainThisLevelBtn").addEventListener("click", () => {
            const targetDeck = activeLevelId === "all" ? "faulkner" : activeLevelId;
            navigateTo("praticar", { sub: "flashcards", deck: targetDeck });
        });

        new MutationObserver(applyLevelFilter).observe(unitsContainer, { childList: true });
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

    // ==================== 7. ABA HISTÓRIAS (6 CAPAS REAIS + LEITOR DO NEMES) ====================
    function setupStoriesPanel() {
        const mainEl = document.querySelector("main");
        if (!mainEl || document.getElementById("kemet-panel-historias")) return;

        const sec = document.createElement("section");
        sec.id = "kemet-panel-historias";
        sec.className = "kemet-app-panel max-w-2xl mx-auto space-y-4 hidden";
        sec.innerHTML = `
            <div id="storiesListView" class="space-y-4">
                <div class="flex items-center justify-between px-1">
                    <h2 class="text-base sm:text-lg font-extrabold flex items-center gap-2">
                        <span>⭐</span><span>Histórias reais da bibliografia</span>
                    </h2>
                    <span class="text-xs font-bold text-muted">${STORIES.length} capítulos</span>
                </div>
                <div id="storiesCardsGrid" class="space-y-4"></div>
            </div>

            <div id="storyReaderView" class="hidden space-y-4"></div>
        `;
        mainEl.appendChild(sec);
        renderStoriesList();
    }

    function renderStoriesList() {
        const listView = document.getElementById("storiesListView");
        const readerView = document.getElementById("storyReaderView");
        const grid = document.getElementById("storiesCardsGrid");
        if (!listView || !readerView || !grid) return;

        listView.classList.remove("hidden");
        readerView.classList.add("hidden");

        grid.innerHTML = STORIES.map(st => {
            const stStatus = storyProgress[st.id];
            const statusBadge = stStatus === "done"
                ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold" style="background-color: var(--success-bg); color: var(--success);">concluída</span>`
                : stStatus === "reading"
                ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold" style="background-color: var(--lapis-soft); color: var(--lapis);">em andamento</span>`
                : "";
            const kwCount = Object.keys(st.keywords).length;
            const btnLabel = stStatus === "reading" ? "Continuar" : stStatus === "done" ? "Reler história" : "Ler história";

            return `
                <article class="kemet-app-card p-4 sm:p-5 space-y-3.5">
                    <div class="kemet-cover-box">
                        <div class="kemet-cover-doc">
                            <div class="hiero text-3xl sm:text-4xl" style="color: #FDE68A;">${esc(st.coverHiero)}</div>
                            <div class="text-[11px] font-bold mt-2" style="color: rgba(255,255,255,0.82);">${esc(st.coverCaption)}</div>
                        </div>
                        <img src="${esc(st.coverFile)}" alt="${esc(st.title)}" class="kemet-cover-img" style="object-position: ${esc(st.coverPos || "center center")};" onerror="this.style.display='none'">
                        <span class="kemet-cover-badge">${esc(st.level)} · ${esc(st.duration)}</span>
                    </div>

                    <div class="space-y-1.5 px-1">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-xs font-bold text-muted">${esc(st.category)}</span>
                            ${statusBadge}
                        </div>
                        <h3 class="text-lg font-extrabold leading-snug">${esc(st.title)}</h3>
                        <div class="text-sm italic text-muted">${esc(st.subtitle)}</div>
                        <p class="text-sm text-muted leading-relaxed pt-1">${esc(st.summary)}</p>
                        <div class="text-xs font-bold text-muted pt-1">${kwCount} palavras-chave em hieróglifos</div>
                    </div>

                    <div class="pt-1 px-1">
                        <button type="button" data-open-story="${esc(st.id)}"
                            class="px-6 py-2.5 rounded-full btn-primary text-sm font-extrabold cursor-pointer shadow-sm">
                            ${esc(btnLabel)}
                        </button>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll("[data-open-story]").forEach(btn => {
            btn.addEventListener("click", () => openStoryReader(btn.dataset.openStory));
        });
    }

    function openStoryReader(storyId) {
        const st = STORIES.find(s => s.id === storyId) || STORIES[0];
        if (storyProgress[st.id] !== "done") saveStoryProgress(st.id, "reading");

        const listView = document.getElementById("storiesListView");
        const readerView = document.getElementById("storyReaderView");
        listView.classList.add("hidden");
        readerView.classList.remove("hidden");

        const keys = Object.keys(st.keywords);
        const renderedStory = esc(st.storyHtml).replace(/\{\{(\w+)\}\}/g, (_, k) => {
            const w = st.keywords[k];
            if (!w) return "";
            const accent = w.rubric ? "#DC2626" : "var(--lapis)";
            return `<button type="button" data-word-key="${esc(k)}" class="story-inline-word inline-flex items-baseline gap-1 px-2 py-0.5 mx-0.5 rounded-lg font-extrabold cursor-pointer transition hover:scale-[1.03]" style="background-color: var(--gold-soft); color: ${accent}; border: 1px solid var(--border-color);"><span class="hiero text-lg">${esc(w.g)}</span><span>${esc(w.label)}</span></button>`;
        });

        const stIndex = STORIES.findIndex(s => s.id === st.id);
        const nextStory = STORIES[(stIndex + 1) % STORIES.length];

        readerView.innerHTML = `
            <div class="flex items-center justify-between gap-2">
                <button id="backToStoriesBtn" type="button" class="px-4 py-2 rounded-full theme-card text-xs font-extrabold cursor-pointer">← Voltar às Histórias</button>
                <span class="text-xs font-bold text-gold">${esc(st.level)} · ${esc(st.duration)}</span>
            </div>

            <div class="kemet-app-card p-5 space-y-4">
                <div class="kemet-cover-box">
                    <div class="kemet-cover-doc">
                        <div class="hiero text-3xl sm:text-4xl" style="color: #FDE68A;">${esc(st.coverHiero)}</div>
                        <div class="text-[11px] font-bold mt-2" style="color: rgba(255,255,255,0.82);">${esc(st.coverCaption)}</div>
                    </div>
                    <img src="${esc(st.coverFile)}" alt="${esc(st.title)}" class="kemet-cover-img" style="object-position: ${esc(st.coverPos || "center center")};" onerror="this.style.display='none'">
                    <span class="kemet-cover-badge">${esc(st.category)}</span>
                </div>

                <div>
                    <h2 class="text-xl font-extrabold">${esc(st.title)}</h2>
                    <div class="text-xs font-bold text-lapis mt-0.5">${esc(st.ref)}</div>
                </div>

                <div class="flex items-start gap-3 p-4 rounded-2xl"
                     style="background-color: var(--lapis-soft); border: 1px solid var(--border-color);">
                    <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden"
                         style="background: linear-gradient(135deg, #1E4E79, #153655); border: 2px solid var(--gold);">
                        ${getNemesAvatarHtml()}
                    </div>
                    <div>
                        <div class="text-xs font-extrabold text-gold">Nemes narra:</div>
                        <p class="text-xs sm:text-sm text-muted leading-relaxed mt-0.5">${esc(st.nemesIntro)}</p>
                    </div>
                </div>

                <div class="p-4 rounded-2xl theme-subtle space-y-2.5">
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-muted">Toque nas palavras destacadas para ver o Raio-X hieroglífico:</div>
                    <p id="readerNarrative" class="text-sm sm:text-base leading-relaxed font-medium">${renderedStory}</p>
                </div>

                <div id="readerWordXray" class="p-4 rounded-2xl theme-card border-2 space-y-2" style="border-color: var(--gold);"></div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <button id="markStoryDoneBtn" type="button" class="px-4 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
                        style="background-color: var(--success-bg); color: var(--success); border: 1px solid var(--border-color);">
                        ${storyProgress[st.id] === "done" ? "✅ Concluída" : "✅ Marcar como lida"}
                    </button>
                    <button id="nextStoryBtn" type="button" class="px-5 py-2.5 rounded-full btn-primary text-xs font-extrabold cursor-pointer">
                        Próxima: ${esc(nextStory.title.split(":")[0])} →
                    </button>
                </div>
            </div>
        `;

        document.getElementById("backToStoriesBtn").addEventListener("click", renderStoriesList);
        document.getElementById("markStoryDoneBtn").addEventListener("click", () => {
            saveStoryProgress(st.id, "done");
            openStoryReader(st.id);
        });
        document.getElementById("nextStoryBtn").addEventListener("click", () => openStoryReader(nextStory.id));

        readerView.querySelectorAll(".story-inline-word").forEach(btn => {
            btn.addEventListener("click", () => renderStoryXray(st, btn.dataset.wordKey));
        });

        renderStoryXray(st, keys[0]);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function renderStoryXray(st, key) {
        const w = st.keywords[key];
        const box = document.getElementById("readerWordXray");
        if (!w || !box) return;

        box.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="hiero text-4xl px-3 py-1 rounded-2xl theme-subtle" style="color: ${w.rubric ? "#DC2626" : "var(--lapis)"};">${esc(w.g)}</div>
                <div>
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Raio-X ${w.rubric ? "• 🔴 Tinta Vermelha (Rubrica)" : ""}</div>
                    <div class="text-base font-extrabold">${esc(w.pt)} <span class="text-gold">(${esc(w.tr)})</span></div>
                    <div class="text-xs text-muted">Copta: <strong>${esc(w.coptic)}</strong></div>
                </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                <div class="p-3 rounded-xl theme-subtle">
                    <div class="font-extrabold text-lapis mb-0.5">🔎 Decomposição</div>
                    <div class="text-muted">${esc(w.breakdown)}</div>
                </div>
                <div class="p-3 rounded-xl theme-subtle">
                    <div class="font-extrabold text-gold mb-0.5">💬 Nota do Nemes</div>
                    <div class="text-muted">${esc(w.note)}</div>
                </div>
            </div>
        `;
    }

    // ==================== 8. ABA PRATICAR ====================
    function setupPracticePanel() {
        const mainEl = document.querySelector("main");
        if (!mainEl || document.getElementById("kemet-panel-praticar")) return;

        const sec = document.createElement("section");
        sec.id = "kemet-panel-praticar";
        sec.className = "kemet-app-panel max-w-2xl mx-auto space-y-4 hidden";
        sec.innerHTML = `
            <div class="kemet-pill-switch">
                <button id="switchToPracticeBtn" type="button" class="active">✏️ Praticar</button>
                <button id="switchToVocabBtn" type="button">📖 Vocabulário</button>
            </div>

            <div id="practiceHubView" class="space-y-4">
                <p class="text-xs sm:text-sm text-muted px-1">Treine no seu ritmo, sem questões de prova e sem perder vidas.</p>

                <div class="kemet-app-card kemet-accent-royal p-5 space-y-4">
                    <div class="flex items-start gap-3.5">
                        <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                             style="background: rgba(124, 58, 237, 0.14); color: #7C3AED;">🔄</div>
                        <div>
                            <div class="text-[11px] font-extrabold uppercase tracking-wider" style="color: #7C3AED;">Não esqueça</div>
                            <h3 class="text-lg font-extrabold leading-tight">Revisão inteligente</h3>
                        </div>
                    </div>
                    <p class="text-sm text-muted leading-relaxed">
                        Flashcards livres com 12 baralhos curados: Gurgel Pereira, Ciro F. Cardoso, Francis Oliveira, Antonio Fontoura, Nei Lopes, Darnell, Faulkner, Dois Irmãos e Níveis 1–5.
                    </p>
                    <div>
                        <span class="inline-block px-3 py-1 rounded-full theme-subtle text-xs font-extrabold">112 verbetes • 12 baralhos bibliográficos</span>
                    </div>
                    <button id="openFlashcardsBtn" type="button" class="w-full py-3 rounded-full text-sm font-extrabold text-white cursor-pointer shadow-sm"
                            style="background: linear-gradient(135deg, #7C3AED, #6D28D9);">
                        Começar revisão
                    </button>
                </div>

                <div class="kemet-app-card kemet-accent-gold p-5 space-y-4">
                    <div class="flex items-start gap-3.5">
                        <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                             style="background-color: var(--gold-soft); color: var(--gold);">✍️</div>
                        <div>
                            <div class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Treino rápido</div>
                            <h3 class="text-lg font-extrabold leading-tight">Prancheta de Óstraco</h3>
                        </div>
                    </div>
                    <p class="text-sm text-muted leading-relaxed">
                        Desenhe hieróglifos com tinta preta ou vermelha sobre uma guia suave para memorizar o traço como um escriba real.
                    </p>
                    <div class="flex items-center gap-2.5">
                        <select id="hubOstraconSelect" class="px-3.5 py-2.5 rounded-full theme-input text-xs font-bold"></select>
                        <button id="openOstraconBtn" type="button" class="flex-1 py-2.5 px-4 rounded-full text-sm font-extrabold text-white cursor-pointer shadow-sm"
                                style="background: linear-gradient(135deg, var(--gold), #A87F1B);">
                            Começar prática
                        </button>
                    </div>
                </div>

                <div class="kemet-app-card kemet-accent-lapis p-5 space-y-4">
                    <div class="flex items-start gap-3.5">
                        <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                             style="background-color: var(--lapis-soft); color: var(--lapis);">⚡</div>
                        <div>
                            <div class="text-[11px] font-extrabold uppercase tracking-wider text-lapis">Gramática ativa</div>
                            <h3 class="text-lg font-extrabold leading-tight">Verbos &amp; Tempos</h3>
                        </div>
                    </div>
                    <p class="text-sm text-muted leading-relaxed">
                        Conjugador interativo dos 20 verbos essenciais do Egípcio Médio com pronomes sufixos e Regra de Gunn.
                    </p>
                    <button id="openVerbsBtn" type="button" class="w-full py-3 rounded-full btn-primary text-sm font-extrabold cursor-pointer shadow-sm">
                        Abrir conjugador
                    </button>
                </div>
            </div>

            <div id="practiceFlashcardsView" class="hidden space-y-4">
                <div class="flex items-center justify-between gap-2">
                    <button id="fcBackBtn" type="button" class="px-4 py-2 rounded-full theme-card text-xs font-extrabold cursor-pointer">← Voltar</button>
                    <span id="fcCounter" class="text-xs font-extrabold text-lapis">1 / 13</span>
                </div>
                <div class="kemet-app-card p-4 flex flex-wrap items-center justify-between gap-2">
                    <select id="fcDeckSelect" class="flex-1 min-w-[200px] px-3 py-2 rounded-xl theme-input text-xs font-bold"></select>
                    <button id="fcShuffleBtn" type="button" class="px-3 py-2 rounded-xl theme-subtle text-xs font-bold cursor-pointer">🔀 Embaralhar</button>
                </div>
                <div id="fcCardBox" class="kemet-app-card p-8 text-center cursor-pointer select-none min-h-[260px] flex flex-col items-center justify-center gap-3"></div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <button id="fcPrevBtn" type="button" class="px-4 py-2.5 rounded-full theme-card text-xs font-extrabold cursor-pointer">← Anterior</button>
                    <div class="flex gap-2">
                        <button id="fcFlipBtn" type="button" class="px-4 py-2.5 rounded-full btn-primary text-xs font-extrabold cursor-pointer">🔄 Virar</button>
                        <button id="fcMasterBtn" type="button" class="px-4 py-2.5 rounded-full text-xs font-extrabold cursor-pointer"
                            style="background-color: var(--success-bg); color: var(--success); border: 1px solid var(--border-color);">✅ Já fixei</button>
                    </div>
                    <button id="fcNextBtn" type="button" class="px-4 py-2.5 rounded-full theme-card text-xs font-extrabold cursor-pointer">Próximo →</button>
                </div>
            </div>

            <div id="practiceOstraconView" class="hidden space-y-4">
                <div class="flex items-center justify-between gap-2">
                    <button id="ostBackBtn" type="button" class="px-4 py-2 rounded-full theme-card text-xs font-extrabold cursor-pointer">← Voltar</button>
                    <div id="ostraconTitle" class="text-sm font-extrabold text-gold">Ankh (Vida) — ꜥnḫ</div>
                </div>
                <div class="kemet-app-card p-4 space-y-3.5">
                    <div class="flex flex-wrap items-center justify-between gap-1.5">
                        <div class="flex flex-wrap gap-1.5">
                            <button id="inkBlackBtn" type="button" class="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer btn-primary">⚫ Preta</button>
                            <button id="inkRedBtn" type="button" class="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer theme-subtle" style="color: #B91C1C;">🔴 Vermelha</button>
                            <button id="toggleGuideBtn" type="button" class="px-3 py-1.5 rounded-full theme-subtle text-xs font-bold cursor-pointer">👁️ Guia: ON</button>
                        </div>
                        <button id="clearCanvasBtn" type="button" class="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer"
                            style="background-color: var(--danger-bg); color: var(--danger);">Limpar</button>
                    </div>

                    <div class="relative rounded-2xl overflow-hidden border-2"
                         style="border-color: var(--gold); background: radial-gradient(circle at center, #FAF3E0 0%, #EFE2C2 100%);">
                        <div id="ostraconWatermark" class="hiero pointer-events-none select-none absolute inset-0 flex items-center justify-center text-[170px] sm:text-[200px]"
                             style="color: rgba(30, 78, 121, 0.16);">𓋹</div>
                        <canvas id="ostraconCanvas" class="relative z-10 w-full h-[300px] sm:h-[340px] block cursor-crosshair" style="touch-action: none;"></canvas>
                    </div>

                    <div class="flex items-center gap-3 text-xs text-muted">
                        <label for="brushSizeRange" class="font-bold">Pincel:</label>
                        <input id="brushSizeRange" type="range" min="2" max="14" value="5" class="accent-amber-600 cursor-pointer">
                        <span id="brushSizeVal" class="font-extrabold text-lapis">5px</span>
                    </div>

                    <div id="ostraconPicker" class="grid grid-cols-5 sm:grid-cols-7 gap-1.5 pt-1"></div>
                </div>
            </div>
        `;
        mainEl.appendChild(sec);

        const verbsTab = document.getElementById("tab-verbos");
        if (verbsTab && !document.getElementById("verbsBackToPractice")) {
            const backBar = document.createElement("div");
            backBar.id = "verbsBackToPractice";
            backBar.className = "mb-4";
            backBar.innerHTML = `<button type="button" class="px-4 py-2 rounded-full theme-card text-xs font-extrabold cursor-pointer">← Voltar para Praticar</button>`;
            backBar.querySelector("button").addEventListener("click", () => navigateTo("praticar", { sub: "hub" }));
            verbsTab.insertBefore(backBar, verbsTab.firstChild);
        }

        const hubSel = document.getElementById("hubOstraconSelect");
        OSTRACON_GLYPHS.forEach((item, idx) => {
            const opt = document.createElement("option");
            opt.value = String(idx);
            opt.textContent = `${item.g} ${item.name}`;
            hubSel.appendChild(opt);
        });

        document.getElementById("switchToPracticeBtn").addEventListener("click", () => setPracticeView("hub"));
        document.getElementById("switchToVocabBtn").addEventListener("click", () => setPracticeView("vocabulario"));
        document.getElementById("openFlashcardsBtn").addEventListener("click", () => setPracticeView("flashcards", "gurgel"));
        document.getElementById("openOstraconBtn").addEventListener("click", () => {
            selectOstraconGlyph(Number(hubSel.value) || 0);
            setPracticeView("ostracon");
        });
        document.getElementById("openVerbsBtn").addEventListener("click", () => setPracticeView("verbos"));
        document.getElementById("fcBackBtn").addEventListener("click", () => setPracticeView("hub"));
        document.getElementById("ostBackBtn").addEventListener("click", () => setPracticeView("hub"));

        initFlashcards();
        initOstracon();
    }

    function setPracticeView(mode, optionalDeck) {
        const pPanel = document.getElementById("kemet-panel-praticar");
        const hub = document.getElementById("practiceHubView");
        const fc = document.getElementById("practiceFlashcardsView");
        const ost = document.getElementById("practiceOstraconView");
        const verbsTab = document.getElementById("tab-verbos");
        const bibTab = document.getElementById("tab-biblioteca");
        const swP = document.getElementById("switchToPracticeBtn");
        const swV = document.getElementById("switchToVocabBtn");

        [hub, fc, ost].forEach(el => el && el.classList.add("hidden"));
        if (verbsTab) { verbsTab.classList.add("hidden"); verbsTab.classList.remove("block"); }
        if (bibTab) { bibTab.classList.add("hidden"); bibTab.classList.remove("block"); }

        if (swP && swV) {
            swP.classList.toggle("active", mode !== "vocabulario");
            swV.classList.toggle("active", mode === "vocabulario");
        }

        if (mode === "vocabulario") {
            if (pPanel) { pPanel.classList.remove("hidden"); pPanel.classList.add("block"); }
            if (bibTab) { bibTab.classList.remove("hidden"); bibTab.classList.add("block"); bibTab.style.marginTop = "16px"; }
        } else if (mode === "verbos") {
            if (pPanel) { pPanel.classList.add("hidden"); pPanel.classList.remove("block"); }
            if (verbsTab) { verbsTab.classList.remove("hidden"); verbsTab.classList.add("block"); }
        } else if (mode === "flashcards") {
            if (pPanel) { pPanel.classList.remove("hidden"); pPanel.classList.add("block"); }
            if (fc) fc.classList.remove("hidden");
            if (optionalDeck && FLASHCARD_DECKS[optionalDeck]) {
                const sel = document.getElementById("fcDeckSelect");
                if (sel) sel.value = optionalDeck;
                loadDeck(optionalDeck);
            }
        } else if (mode === "ostracon") {
            if (pPanel) { pPanel.classList.remove("hidden"); pPanel.classList.add("block"); }
            if (ost) ost.classList.remove("hidden");
            setTimeout(resizeOstraconCanvas, 40);
        } else {
            if (pPanel) { pPanel.classList.remove("hidden"); pPanel.classList.add("block"); }
            if (hub) hub.classList.remove("hidden");
        }
    }

    // ==================== 9. FLASHCARDS & ÓSTRACO ====================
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
        loadDeck("gurgel");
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

    let canvasEl, ctx, isDrawing = false;

    function initOstracon() {
        const picker = document.getElementById("ostraconPicker");
        canvasEl = document.getElementById("ostraconCanvas");
        if (!picker || !canvasEl) return;
        ctx = canvasEl.getContext("2d");

        OSTRACON_GLYPHS.forEach((item, idx) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "p-1.5 rounded-xl theme-subtle hover:scale-105 transition cursor-pointer text-center";
            b.innerHTML = `<div class="hiero text-2xl text-lapis">${esc(item.g)}</div><div class="text-[9px] font-bold text-muted truncate">${esc(item.tr)}</div>`;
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
        const item = OSTRACON_GLYPHS[idx] || OSTRACON_GLYPHS[0];
        document.getElementById("ostraconWatermark").textContent = item.g;
        document.getElementById("ostraconTitle").textContent = `${item.name} — ${item.tr}`;
        clearOstracon();
    }

    // ==================== 10. GALERIA DE CARTUCHOS (NA ABA CRIAR / CONSTRUTOR) ====================
    function setupCartouchesInBuilder() {
        const builderTab = document.getElementById("tab-construtor");
        if (!builderTab || document.getElementById("kemetSaltCartouchesCard")) return;

        const card = document.createElement("div");
        card.id = "kemetSaltCartouchesCard";
        card.className = "kemet-app-card p-5 mt-5 space-y-4";
        card.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Decifração Histórica • Young, Champollion &amp; Henry Salt (1825)</span>
                    <h3 class="text-base font-extrabold">Galeria de Cartuchos Reais — Soletração Sinal por Sinal</h3>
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
            b.className = "salt-btn px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition";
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
                    <button id="copySaltCartoucheBtn" type="button" class="px-3 py-1 rounded-full btn-primary text-[11px] font-bold cursor-pointer">📋 Copiar</button>
                </div>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2">${lettersHtml}</div>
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
        if (copyBtn) copyBtn.addEventListener("click", () => copyText(c.glyphs, "Cartucho copiado: "));
    }


    // ==================== 11. CÉREBRO OFFLINE TURBINADO + MINI-RAG DO NEMES (v7) ====================
    const NEMES_KB = [
        // --- GURGEL PEREIRA (2016) ---
        {
            id: "afro-asiatica",
            title: "Família Afro-Asiática e os 5 Estágios do Egípcio",
            source: "Gurgel Pereira (2016), Lição A",
            keywords: ["familia", "origem", "afro-asiatica", "camito-semitica", "estagios", "evolucao", "copta", "demotico", "hieratico", "neo-egipcio", "egipcio medio", "egipcio arcaico", "lingua egipcia"],
            answer: "A língua egípcia antiga pertence à família afro-asiática (junto com semítico, berbere, chádico, cuchítico e omótico) e teve mais de 4.000 anos de uso contínuo em 5 estágios: Egípcio Arcaico (3000–2000 a.C.), Egípcio Médio/Clássico (2000–1300 a.C.), Neo-Egípcio (1300–700 a.C.), Demótico (séc. VII a.C.–V d.C.) e Copta (séc. IV–XII d.C.).",
            example: "𓆎𓅓𓏏𓊖 (Kmt) no Egípcio Médio sobreviveu quase idêntica no Copta como Kême (ⲕⲏⲙⲉ)!",
            curiosity: "O termo antigo 'camito-semítico' foi abandonado após Joseph Greenberg (1949) provar que os ramos africanos tinham características próprias e independentes.",
            followups: ["Como o Copta ajudou na decifração?", "Diferença entre hieróglifo e hierático", "O que é o Manuel de Codage?"]
        },
        {
            id: "decifracao",
            title: "Pedra de Roseta e a Decifração dos Hieróglifos",
            source: "Gurgel Pereira (Lição B) & Henry Salt (1825)",
            keywords: ["roseta", "rosetta", "champollion", "young", "kircher", "lepsius", "decifracao", "decifrar", "horapolo", "akerblad", "salt", "ptolomeu", "cleopatra"],
            answer: "Encontrada em 1799, a Pedra de Roseta traz um decreto de Ptolomeu V (196 a.C.) em três escritas: hieroglífica, demótica e grega. Thomas Young provou que cartuchos guardam nomes reais e descobriu a direção de leitura; Champollion (1822) decifrou o sistema provando que ele mistura fonogramas e determinativos; e Karl Lepsius confirmou que vogais eram omitidas.",
            example: "𓊪𓏏𓍯𓃭𓅓𓇌𓋴 (P-t-o-l-m-y-s) foi o cartucho-chave comparado com Cleópatra para mapear as primeiras consoantes!",
            curiosity: "Em 1825, Henry Salt provou lendo os cartuchos de Taharqa e Psamético que a escrita fonética já era usada séculos antes dos gregos — não apenas para nomes estrangeiros!",
            followups: ["Como ler a direção dos hieróglifos?", "O que são determinativos?", "Me fala sobre o faraó Taharqa"]
        },
        {
            id: "funcoes-sinais",
            title: "As 3 Funções dos Hieróglifos (Fonograma, Logograma e Determinativo)",
            source: "Gurgel Pereira (Lição C1) & Fontoura (Cap. 2)",
            keywords: ["fonograma", "logograma", "ideograma", "determinativo", "semagrama", "uniliteral", "biliteral", "triliteral", "rebus", "traco vertical", "como funciona"],
            answer: "Os hieróglifos não são simples desenhinhos: são um sistema logo-fonográfico com 3 funções. Fonogramas representam 1, 2 ou 3 consoantes (uniliterais, biliterais, triliterais); Logogramas representam a própria palavra (geralmente marcados pelo traço vertical 𓏤); e Determinativos (semagramas) vêm no final, são mudos e revelam a categoria semântica da palavra.",
            example: "O marreco G39 (𓅭) pode ser logograma de 'pato', determinativo de aves (smn = ganso) ou fonograma sꜣ em 'filho' (𓅭𓀀) pelo princípio rébus!",
            curiosity: "Os egípcios não escreviam vogais! Por convenção moderna, egiptólogos colocam um 'e' entre consoantes (pronúncia egiptológica) só para conseguir falar as palavras em voz alta.",
            followups: ["O que são complementos fonéticos?", "Como funciona o Falso Plural?", "Me explica o Manuel de Codage"]
        },
        {
            id: "complementos-foneticos",
            title: "Complementos Fonéticos e Cadrats (Quadrados Visuais)",
            source: "Gurgel Pereira (Lição C2–C3) & Fontoura (Cap. 4)",
            keywords: ["complemento", "fonetico", "redundante", "cadrat", "quadrado", "estetica", "organizacao", "espaco", "soletrar"],
            answer: "Complementos fonéticos são sinais uniliterais redundantes colocados ao lado de biliterais e triliterais para ajudar o leitor a confirmar o som — e NÃO são repetidos na transliteração! Além disso, os escribas agrupavam os sinais em quadrados imaginários (cadrats) por pura harmonia estética.",
            example: "𓋹𓈖𓐍 escreve ꜥnḫ + n + ḫ, mas lemos simplesmente ꜥnḫ ('vida'), nunca 'ankhnkh'! O mesmo vale para 𓊵𓏏𓊪 (ḥtp) e 𓆣𓂋 (ḫpr).",
            curiosity: "Na estela inacabada de User-Ur (British Museum), ainda dá para ver a grade vermelha original que os escribas desenhavam antes de esculpir os hieróglifos!",
            followups: ["Qual a direção de leitura?", "O que é antecipação honorífica?", "Como funciona a transliteração?"]
        },
        {
            id: "mdc-transliteracao",
            title: "Transliteração e Manuel de Codage (MdC)",
            source: "Gurgel Pereira (Lição D1 §2–§4)",
            keywords: ["transliteracao", "transcricao", "manuel de codage", "mdc", "ponto", "igual", "hifen", "colchete", "lacuna", "consoantes fracas"],
            answer: "Na convenção da Gramática Fundamental: o ponto (.) separa afixos de gênero/número ou verbais (sn.t, sḏm.n); o sinal de igual (=) separa pronomes sufixos (pr=f, sḏm=k); e o hífen (-) liga palavras compostas (ḥw.t-nṯr). Já o Manuel de Codage (MdC, 1984) converte símbolos especiais em letras comuns de teclado: ꜣ→A, ꜥ→a, ḥ→H, ḫ→x, ẖ→X, š→S, ṯ→T, ḏ→D.",
            example: "Na transcrição de papiros danificados: [...] restaura texto destruído, (...) repõe letras omitidas pelo escriba e <...> corrige um erro do próprio escriba antigo!",
            curiosity: "Sem a transliteração você não consegue pesquisar em nenhum dicionário de hieróglifos (como o de Faulkner ou o Wörterbuch), pois todos seguem a ordem das consoantes transliteradas!",
            followups: ["Como funcionam os pronomes sufixos?", "O que são consoantes fracas?", "Me explica o Falso Plural"]
        },
        {
            id: "falso-plural-dual",
            title: "Falso Plural e Falso Dual",
            source: "Gurgel Pereira (Lição E2 §1–§2) & Cardoso (p. 7)",
            keywords: ["falso plural", "falso dual", "plural", "dual", "tres tracos", "z2", "agua", "ouro", "vinho", "coletivo", "abstrato", "liquidos"],
            answer: "Em egípcio, o plural usa -.w / -.wt e os três traços Z2 (𓏥). Porém, existe o Falso Plural: líquidos (mw água, jrp vinho), matérias-primas (nbw ouro, snṯr incenso), coletivos (mšꜥ exército) e abstratos (nfrw perfeição) carregam os 3 traços Z2, mas são gramaticalmente SINGULARES! Já o Falso Dual acontece quando o dual feminino -.tj coincide com um adjetivo nisba.",
            example: "𓊖𓏤𓏤 (njw.tj) pode significar 'duas cidades' (dual) OU 'citadino / habitante da cidade' (nisba) — só o contexto resolve!",
            curiosity: "Os 3 traços do plural são uma abreviação prática do Reino Antigo, quando os escribas literalmente desenhavam o hieróglifo três vezes seguidas (ex.: 𓊹𓊹𓊹 = deuses)!",
            followups: ["O que é um adjetivo nisba?", "Como funciona o gênero feminino?", "Me dá um exemplo de genitivo"]
        },
        {
            id: "genitivo-posse",
            title: "Genitivo Direto, Genitivo Indireto e Antecipação Honorífica",
            source: "Gurgel Pereira (Lição E4.4–E5) & Cardoso (p. 43–44)",
            keywords: ["genitivo", "posse", "direto", "indireto", "status constructus", "antecipacao", "inversao", "honorifica", "respeitosa", "de", "concordancia"],
            answer: "Para dizer 'A de B', o egípcio usa o Genitivo Direto (justaposição direta: nb tꜣ.wj = 'Senhor das Duas Terras') ou o Genitivo Indireto com o adjetivo n(j) / n.t / n.w. Pegadinha clássica: diferente do português, o adjetivo genitivo concorda com o PRIMEIRO substantivo (A), e não com o segundo! Quando B é um deus ou rei no genitivo direto, ele é escrito na frente por respeito (Antecipação Honorífica).",
            example: "𓈞𓏏𓈖𓏏𓃀 (ḥm.t n.t wꜥb = 'a esposa do sacerdote'): usa n.t (feminino) concordando com ḥm.t! E em 𓊹𓉗 (ḥw.t-nṯr = templo), nṯr vem escrito antes mas lido depois.",
            curiosity: "Na antecipação honorífica, a inversão é só gráfica (na pedra ou papiro). Na hora de falar ou transliterar, sempre devolvemos a ordem natural: ḥm-nṯr ('servo do deus'), nunca 'nṯr-ḥm'!",
            followups: ["O que significa jmj-rꜣ?", "Como funcionam os adjetivos em egípcio?", "Me explica a fórmula htp-di-nsw"]
        },
        {
            id: "adjetivos-nisba",
            title: "Adjetivos, Nisbas, Posse (nfr ḥr) e Superlativos",
            source: "Gurgel Pereira (Lição F) & Cardoso (p. 40–42, 57)",
            keywords: ["adjetivo", "nisba", "jmj-ra", "superintendente", "ministro", "ky", "nb", "nfr hr", "comparativo", "superlativo", "wr", "epitetos"],
            answer: "Adjetivos atributivos vêm DEPOIS do substantivo e concordam em gênero e número (ex.: s.t nfr.t = mulher bela) — exceto ky ('outro'), que vem antes! Os adjetivos 'nisba' (termo vindo do árabe) derivam de substantivos ou preposições com final -j/-y: de m ('em') nasce jmj ('o que está em'); de sḫt ('campo') nasce sḫty ('camponês').",
            example: "Compare: ḥr nfr = 'rosto belo' (adjetivo depois), mas 𓄤𓁷𓏤 (nfr ḥr) = 'aquele que tem rosto belo / gentil' (construção de posse)! E 𓅓𓂋 (jmj-rꜣ) = 'superintendente' (lit. 'a fala está nele').",
            curiosity: "Para fazer o superlativo ('o maior de todos'), o egípcio repete a palavra no singular + plural: wr wr.w ('o grande dos grandes') ou nṯr nṯr.w ('Deus dos deuses')!",
            followups: ["Qual a diferença de nb antes e depois?", "Como funciona o comparativo com r?", "Quais são as preposições principais?"]
        },
        {
            id: "nb-senhor-todo",
            title: "A Palavra nb: 'Senhor' vs. 'Todo/Cada'",
            source: "Gurgel Pereira (Lição F1.1) & Fontoura (Cap. 5)",
            keywords: ["nb", "neb", "senhor", "todo", "toda", "cada", "dono", "cesto", "v30"],
            answer: "O cesto 𓎟 (nb) é um dos sinais mais frequentes dos textos egípcios e muda totalmente de sentido conforme a posição: ANTES do substantivo significa 'Senhor / Dono' (substantivo em genitivo direto); DEPOIS do substantivo significa 'todo / cada / qualquer' (adjetivo primário).",
            example: "𓎟𓊹𓏥 (nb nṯr.w) = 'Senhor dos Deuses', enquanto 𓊹𓏥𓎟 (nṯr.w nb.w) = 'Todos os deuses'! E 𓎟𓏏𓉐 (nb.t pr) = 'Senhora da Casa'.",
            curiosity: "Cuidado para não confundir o cesto sem alça 𓎟 (nb) com o cesto COM alça 𓎡 (k = você/teu)! Na pedra desgastada, essa alcinha faz toda a diferença.",
            followups: ["Me mostra os 5 grandes nomes do Faraó", "Como funcionam os pronomes sufixos?", "O que é o Falso Plural?"]
        },
        {
            id: "preposicoes",
            title: "Preposições Simples, Compostas e Sentidos Especializados",
            source: "Gurgel Pereira (Lição G) & Fontoura (Cap. 4)",
            keywords: ["preposicao", "preposicoes", "m", "n", "r", "hr", "hnc", "mj", "xr", "xft", "locucao", "comparacao"],
            answer: "As três preposições monoconsonantais campeãs são: 𓅓 m ('em, como, com, de' — vira jm antes de sufixo), 𓈖 n ('para, a, por causa de') e 𓂋 r ('para, em direção a, mais do que' em comparações). Há ainda multiconsonantais como ḥr ('sobre'), ḥnꜥ ('com/e'), mj ('como') e ẖr ('sob'), além de dezenas de locuções como m-ḥꜣt ('diante de') e r-gs ('ao lado de').",
            example: "Em comparações, r significa 'mais do que': ꜥꜣ sw r Rꜥ = 'Ele é maior do que Rá'! E mḥ ẖr ḥnqt significa 'encher DE cerveja' (sentido especializado de ẖr).",
            curiosity: "A preposição 𓅓 (m) com sentido de equivalência ('na qualidade de') supre o verbo 'ser' em frases como Rꜥ m jt=k ('Rá é teu pai').",
            followups: ["Como funcionam os verbos com hr + infinitivo?", "O que são pronomes sufixos?", "Como funciona o advérbio sp 2?"]
        },
        {
            id: "pronomes",
            title: "Os 3 Tipos de Pronomes Pessoais + Artigos Possessivos",
            source: "Gurgel Pereira (Lição H) & Cardoso (p. 12–15)",
            keywords: ["pronome", "pronomes", "sufixo", "sufixal", "dependente", "independente", "possessivo", "demonstrativo", "pn", "tn", "pf", "pay", "ink", "ntk", "sw"],
            answer: "O Egípcio Médio tem três famílias de pronomes pessoais: 1) Sufixais (=j, =k, =ṯ, =f, =s, =n, =ṯn, =sn), colados no fim de substantivos (posse: pr=f = 'casa dele'), verbos (sujeito: sḏm=f) e preposições; 2) Dependentes (wj, ṯw, sw, sj, st), usados como objeto direto de verbos ou sujeito de adjetivos; 3) Independentes (jnk, ntk, ntf...), usados em frases nominais ('Eu sou o escriba' = jnk sš).",
            example: "No Egípcio Médio tardio surgiram os artigos possessivos 𓊪𓄿𓇋𓆑 (pꜣy=f pr = 'a casa dele'), onde pꜣy concorda com a coisa possuída e =f com o dono!",
            curiosity: "A série demonstrativa pfj / tfj podia ganhar tom pejorativo quando aplicada a inimigos: ḫftj pfj = 'esse vil inimigo'!",
            followups: ["Como funciona o reflexivo ds=f?", "Como se fazem perguntas em egípcio?", "Me explica o verbo sdm=f"]
        },
        {
            id: "interrogacao-negacao",
            title: "Interrogação, Negação (nj / nn / tm) e Regra de Gunn",
            source: "Gurgel Pereira (Lição H3, K1 §9) & Cardoso (p. 83–88)",
            keywords: ["pergunta", "interrogacao", "interrogativo", "negacao", "negar", "nao", "nj", "nn", "tm", "gunn", "ptr", "isst", "jn-jw", "n sp"],
            answer: "Perguntas de 'sim/não' começam com 𓇋𓈖 jn ou jn-jw; perguntas abertas usam ptr ('quem/o quê?'), jšst ('o quê?'), sy ('qual?') e tnj ('onde?'). Já na negação, vale a famosa Regra de Gunn: 𓂜 n + sḏm=f nega o PASSADO ('ele não ouviu'), enquanto 𓂜 n + sḏm.n=f nega o PRESENTE/hábito ('ele não ouve'), e nn + sḏm=f nega o FUTURO!",
            example: "Para negar infinitivos, imperativos e formas relativas, os egípcios usavam verbos negativos especiais: 𓏏𓅓 tm ('não fazer') e o imperativo m ('não faças!', ex.: m snḏ = 'Não tenha medo!').",
            curiosity: "A expressão n sp ('nunca/jamais') significa literalmente 'não [uma] vez', e nfr pw significa 'inexiste' (vindo de nfrw = esgotamento/zero)!",
            followups: ["Como funciona o Estativo?", "Quais são os 6 tipos de sdm=f?", "O que significa sp 2?"]
        },
        {
            id: "verbos-sdmf",
            title: "Sistema Verbal: Verbos Fortes, Fracos, Geminados e Formas sḏm=f",
            source: "Cardoso (p. 16–30) & Gurgel Pereira (Lição B2)",
            keywords: ["verbo", "verbos", "sdm", "sedjem", "perfectivo", "imperfectivo", "prospectivo", "passivo", "geminado", "fraco", "forte", "sequencial", "dd.jn", "passado", "futuro", "presente"],
            answer: "Os verbos egípcios se dividem em fortes (só consoantes, como sḏm 'ouvir'), fracos (terminam em ỉ/w que cai, como mrỉ 'amar') e geminados (duas últimas letras iguais, como mꜣꜣ 'ver', wnn 'existir'). A base de conjugação é o paradigma sḏm=f ('ele ouve'), com aspectos perfectivo (ação pontual), imperfectivo (ação contínua/habitual — verbos fracos duplicam a penúltima letra: mrr!) e prospectivo (futuro/desejo).",
            example: "Formas complexas essenciais: sḏm.n=f (passado ativo: 'ele ouviu'), sḏm.tw=f (passivo: 'ele é ouvido'), sḏm.jn=f (passado narrativo: 'então ele ouviu'), sḏm.ḫr=f e sḏm.kꜣ=f (futuro resultante).",
            curiosity: "O verbo 'ser/estar' não existe no presente para identidade ou lugar! Em vez disso, usa-se a partícula proclítica jw ('acontece que') ou o verbo wnn ('existir').",
            followups: ["O que é o Estativo?", "O que é a forma sdm.ty.fy?", "Como funciona o Infinitivo?"]
        },
        {
            id: "estativo",
            title: "O Estativo Verbal (Pseudo-particípio)",
            source: "Cardoso (p. 31–36) & Gurgel Pereira (Lição T)",
            keywords: ["estativo", "pseudoparticipio", "kwj", "kwi", "ti", "estado", "resultado", "snb", "ankh", "wda"],
            answer: "Peculiar às línguas afro-asiáticas, o Estativo indica um ESTADO resultante de uma ação passada (como 'estar sentado', 'estar alegre', 'estar puro'), e não a ação em movimento. Recebe desinências próprias: 1ª sing. .kwj, 2ª sing. e 3ª fem. .tỉ, 3ª masc. .w, 1ª pl. .wyn, 2ª pl. .tỉwny.",
            example: "𓇋𓅱𓀀𓃀𓎡𓅱𓇋 (jw=j wꜥb.kwj = 'Eu estou puro!') e a célebre bênção real 𓋹𓍑𓋴 (ꜥnḫ(.w) wḏꜣ(.w) snb(.w) = 'que ele viva, seja próspero e saudável!').",
            curiosity: "Na 1ª pessoa do singular (.kwj), o estativo pode ser usado de forma independente em narrativas de verbos de movimento, como no Conto do Náufrago: ꜥḥꜥ.n=j šm.kwj ('Então eu fui').",
            followups: ["Me explica o Pequeno Hino a Aton", "Como funciona o Infinitivo?", "O que é a fórmula htp-di-nsw?"]
        },
        {
            id: "participios-relativas",
            title: "Infinitivo, Particípios, sḏm.ty.fy e Forma Verbal Relativa",
            source: "Cardoso (p. 45–73)",
            keywords: ["infinitivo", "participio", "relativa", "sdm.ty.fy", "nty", "iwty", "gerundio", "hr", "causativo"],
            answer: "O Infinitivo funciona como substantivo (masculino em verbos fortes como sḏm; feminino em -t nos fracos como mrt 'amar'). Combinado com ḥr + infinitivo equivale ao nosso gerúndio ('está correndo'), e r + infinitivo indica futuro ou finalidade ('para ver'). Já os Particípios ('aquele que ouve'), a forma futura sḏm.ty.fy ('aquele que vier a ouvir') e a Forma Verbal Relativa ('o homem que eu ouço') constroem orações relativas determinativas.",
            example: "Na Invocação aos Vivos: ỉ ꜥnḫw tpyw tꜣ swꜣ.t(y).sn ḥr ỉs pn = 'Ó vivos sobre a terra que vierem a passar por esta tumba!' (swꜣ.t(y).sn usa sḏm.ty.fy!).",
            curiosity: "Colocando o prefixo s- antes de uma raiz verbal você cria um verbo causativo ('fazer acontecer'): de nfr ('ser belo') nasce snfr ('embelezar'); de ꜥnḫ ('viver') nasce sꜥnḫ ('fazer viver')!",
            followups: ["Como funcionava a Invocação aos Vivos?", "O que significa ntt iwtt?", "Me explica o Estativo"]
        },
        {
            id: "adverbios-sp2",
            title: "Advérbios, Reflexivo ḏs=f e o Multiplicador sp 2",
            source: "Gurgel Pereira (Lição I) & Cardoso (p. 34–35, 41)",
            keywords: ["adverbio", "sp 2", "duas vezes", "repeticao", "reflexivo", "ds", "mesmo", "proprio", "hoje", "ontem", "amanha", "eternamente", "nhh", "dt"],
            answer: "Os advérbios ficam no fim da frase (mjn 'hoje', sf 'ontem', dwꜣw 'amanhã', ḏ.t e nḥḥ 'eternamente'). Para o reflexivo ('eu mesmo', 'ele próprio'), usa-se 𓆓𓋴 ḏs + pronome sufixo (jnk ḏs=j, jb=j ḏs=j). E para não escrever duas vezes a mesma palavra, os escribas usavam 𓊗𓏤𓏤 sp 2 ('duas vezes')!",
            example: "No Conto do Náufrago: m snḏ sp 2 nḏs=j = 'Não tema! Não tema, pequenino!'. E junto a um adjetivo, sp 2 vira superlativo: wr sp 2 = 'muito grande / grandiosíssimo'!",
            curiosity: "No Livro dos Mortos (cap. 125), o falecido declara jw(=j) wꜥb.kwj sp 4 — ou seja, 'Eu estou puro!' repetido quatro vezes!",
            followups: ["Como eram os números e frações?", "Como funciona o calendário egípcio?", "Me conta uma curiosidade do Náufrago"]
        },
        {
            id: "numeros-matematica",
            title: "Números, Frações Unitárias, Olho de Hórus e Medidas",
            source: "Gurgel Pereira (Lição J) & Fontoura (Cap. 6)",
            keywords: ["numero", "numeros", "matematica", "fracao", "fracoes", "olho de horus", "udjat", "heqat", "cubito", "deben", "zero", "soma", "multiplicacao", "divisao", "rhind"],
            answer: "O sistema numérico egípcio era decimal (1 𓏤, 10 𓎆, 100 𓍢, 1.000 𓆼, 10.000 𓂭, 100.000 𓆐, 1.000.000 𓁨), sem símbolo fixo para o zero (usavam espaço em branco ou nfr 'esgotamento'). Nas frações, trabalhavam quase só com frações unitárias (1/n, com a boca 𓂋 'parte' sobre o número), exceto 2/3 e 3/4!",
            example: "No volume de grãos (heqat ≈ 4,8 L), cada parte do Olho de Hórus (wḏꜣ.t 𓂀) valia uma fração binária: 1/2, 1/4, 1/8, 1/16, 1/32 e 1/64! E o cúbito real (mḥ) media ~52,5 cm (7 palmos = 28 dedos).",
            curiosity: "A multiplicação egípcia (como no Papiro Rhind) era feita por duplicações sucessivas — uma lógica binária que lembra como computadores modernos multiplicam!",
            followups: ["Como funcionava o calendário egípcio?", "O que era a matemática na África Antiga?", "Como se datavam as estelas?"]
        },
        {
            id: "calendario-datas",
            title: "Calendário Civil (365 dias), Estações do Nilo e Datas Reais",
            source: "Gurgel Pereira (Lição J6) & Fontoura (Cap. 6)",
            keywords: ["calendario", "data", "datas", "estacao", "estacoes", "akhet", "peret", "shemu", "inundacao", "cultivo", "colheita", "epagomenos", "sirius", "sothis", "ano", "mes", "hora"],
            answer: "O calendário civil egípcio tinha 365 dias: 3 estações ligadas ao Nilo — ꜣḫ.t (Inundação), pr(j).t (Cultivo/Emergência) e šmw (Colheita) — cada uma com 4 meses de 30 dias (3 semanas de 10 dias), mais 5 dias intercalados (ḥrw rnp.t, epagômenos) celebrando os nascimentos de Osíris, Hórus, Seth, Ísis e Néftis!",
            example: "Fórmula oficial de datação: 𓆳𓊗 rnp.t-ḥsb.t (ou ḥꜣt-sp) + ano de reinado + mês + estação + dia + ḫr ḥm n ('sob a majestade de [Faraó]').",
            curiosity: "Os nomes dos meses do Reino Novo (como Thoth, Hathor, Mesorê) sobreviveram por mais de 3.000 anos no calendário copta usado até hoje na Igreja Copta!",
            followups: ["Qual a data da Estela de Seti I em Kurkur?", "Qual a data da Estela de Semna II?", "Me fala dos 5 nomes do Faraó"]
        },
        {
            id: "cinco-nomes-farao",
            title: "Os 5 Grandes Nomes do Faraó e Títulos Reais",
            source: "Fontoura (Cap. 5) & Nei Lopes (Faraó)",
            keywords: ["farao", "cinco nomes", "5 nomes", "titulatura", "serekh", "nebty", "horus de ouro", "nsw-bity", "sa ra", "cartucho", "pr-aa", "titulo real"],
            answer: "A partir do Reino Médio, todo faraó recebia 5 grandes nomes: 1) Nome de Hórus (no serekh 𓊁); 2) Nome Nebty ('As Duas Damas' 𓅒: Nekhbet e Wadjet); 3) Hórus de Ouro (𓅉); 4) Nome de Trono/Prenome, precedido por nsw-bỉty ('Rei do Alto e Baixo Egito' 𓇓𓆤); e 5) Nome de Nascimento, precedido por zꜣ Rꜥ ('Filho de Rá' 𓅭𓇳) — os dois últimos dentro de cartuchos!",
            example: "A palavra 'Faraó' vem de 𓉐𓉻 (pr-ꜥꜣ = 'Casa Grande'), que originalmente designava o palácio real e só na 18ª Dinastia passou a nomear o próprio soberano!",
            curiosity: "Mesmo sendo mulher, Hatshepsut manteve o título tradicional nsw-bỉty ('Rei') em sua titulatura, combinando-o com epítetos femininos como 'Hórus feminino' e 'Filha de Rá'!",
            followups: ["Como funciona a Fórmula de Proteção nos templos?", "Me explica o Painel de Nefertari", "Como se escreve nome estrangeiro em hieróglifo?"]
        },
        {
            id: "formula-oferenda",
            title: "A Fórmula de Oferenda (ḥtp-dỉ-nsw) em 6 Partes",
            source: "Fontoura (Cap. 7) & Cardoso (p. 74–78)",
            keywords: ["formula de oferenda", "htp-di-nsw", "oferenda", "estela", "funeraria", "prt-xrw", "oferenda de voz", "ka", "venerado", "imahu", "maa-xrw", "justo de voz"],
            answer: "Quase toda estela funerária egípcia segue 6 blocos: 1) 𓇓𓏏𓈖𓊵𓏙 ḥtp-dỉ-nsw ('Uma oferenda que o rei dá'); 2) Nome e epítetos do deus (Osíris Khentimentu, Anúbis ou, em Amarna, o Aton vivo); 3) dỉ=f ('que ele conceda'); 4) 𓉐𓂋𓏏𓊤 prt-ḫrw (oferendas invocadas: pão, cerveja, bois, aves, alabastro, linho e tudo de bom e puro de que um deus vive); 5) n kꜣ n ('para o Ka de...'); 6) Títulos, filiação (ms n / ỉr n), nome do falecido e mꜣꜥ-ḫrw ('justo de voz').",
            example: "Na Estela de Pepi (12ª Dinastia), Pepi se identifica como 'chefe dos oleiros, nascido da senhora da casa Itit', garantindo oferendas eternas para ele e toda a família!",
            curiosity: "Os egípcios acreditavam que só de um visitante ler a fórmula em voz alta ('saída à voz' = prt-ḫrw), a comida e a bebida se materializavam magicamente para o Ka do falecido!",
            followups: ["O que era a Invocação aos Vivos?", "O que significam Ka, Ba e Akh?", "Me explica os textos dos templos"]
        },
        {
            id: "templos-protecao",
            title: "Textos nos Templos: Palavras da Divindade e Fórmula de Proteção",
            source: "Fontoura (Cap. 8)",
            keywords: ["templo", "templos", "dd mdw", "palavras ditas", "protecao", "formula de protecao", "sa ankh", "oferenda no templo", "divindade", "karnak", "deir el-bahari"],
            answer: "Nas paredes dos templos, as cenas entre o faraó e os deuses são emolduradas pela terra (tꜣ), pelo céu (pt) e por pilares em forma de cetro was (wꜣs). A legenda da ação do rei vem no infinitivo ('oferecer vinho', 'oferecer incenso'), o deus responde sempre com 𓆓𓂧𓌃 ḏd mdw ('Palavras ditas [por...]': 'Eu dei para ti toda vida, estabilidade e poder'), e atrás do rei aparece a Fórmula de Proteção!",
            example: "𓎂𓋹𓇉𓄿𓆑𓎟 (sꜣ ꜥnḫ ḥꜣ=f nb) = 'Toda proteção e toda vida que o cercam!' — gravada nas costas do faraó em centenas de templos, inclusive na Estela de Seti I em Kurkur!",
            curiosity: "Quando um deus fala 'Eu dei para ti...' (dỉ.n(=ỉ) n=k), o escriba quase nunca desenha o pronome 'eu' — a própria imagem esculpida do deus faz o papel do pronome!",
            followups: ["Me fala da Estela de Seti I em Kurkur", "Quais são os 5 nomes do Faraó?", "O que é o Painel de Nefertari?"]
        },
        {
            id: "hino-aton-amarna",
            title: "O Pequeno Hino a Aton e o Período de Amarna",
            source: "Cardoso (p. 75–76, 105–107) & Nei Lopes (Aquenaton)",
            keywords: ["aton", "akhenaton", "aquenaton", "amarna", "hino", "akhetaton", "disco solar", "monoteismo", "nefertiti", "tutancamon"],
            answer: "Durante o reinado de Amenhotep IV / Akhenaton (XVIIIª Dinastia, 1353–1335 a.C.), o disco solar Aton foi alçado a divindade suprema e a capital mudou para Akhetaton (Amarna). O Pequeno Hino a Aton (atribuído ao próprio faraó, preservado na tumba de Apy) celebra a luz do sol que desperta flores, animais e pássaros que abrem as asas em adoração.",
            example: "No hino: ỉw=k tḥn.t(ỉ) ꜥn.tỉ wsr.t(ỉ) ('És resplandecente, formoso e forte') e ṯꜣw n ꜥnḫ r fnḏw ('o sopro de vida dirige-se às narinas').",
            curiosity: "Em Amarna até a fórmula funerária mudou: em vez de Osíris, as estelas passaram a pedir oferendas diretamente ao 'Aton vivo' (ḥtp-dỉ-nsw pꜣ Ỉtn ꜥnḫ)!",
            followups: ["Me fala sobre As Obrigações do Vizir", "Me fala da Estela de Semna II", "Quem era Neferhotep de Deir el-Medina?"]
        },
        {
            id: "textos-cardoso",
            title: "Textos Históricos: Vizir Rekhmira, Semna II e Carro de Tutmés IV",
            source: "Ciro Flamarion Cardoso (2000), Segunda Parte",
            keywords: ["vizir", "rekhmira", "semna", "senusret", "sesostris", "tutmes", "carro de guerra", "neferhotep", "obrigacoes", "estela", "fronteira", "nubia"],
            answer: "O curso de Ciro F. Cardoso traz joias traduzidas direto dos hieróglifos: 1) O Carro de Guerra de Tutmés IV (achado por Carter em 1903), com louvores a Montu e Astarté; 2) 'As Obrigações do Vizir' (tumba de Rekhmira), detalhando o protocolo dos 40 bastões de couro, canais de irrigação, minas e terras; 3) A Estela de Neferhotep, capataz de Deir el-Medina; e 4) A Segunda Estela de Semna (1862 a.C.), onde Senusret III marca a fronteira sul na Núbia.",
            example: "Na Estela de Semna II, Senusret III declara: 𓇋𓈖𓎡𓇓𓆓𓂧𓁹 (ỉnk nsw ḏdw ỉrw = 'Eu sou um rei cuja fala é a ação')!",
            curiosity: "A Estela de Semna II mistura proclamação real com literatura sapiencial (ensinamento de pai para filho), antecipando o estilo da Königsnovelle!",
            followups: ["O que era Deir el-Medina?", "Me fala da Estela de Seti I em Kurkur", "Me conta sobre o Reino de Cuxe"]
        },
        {
            id: "seti-kurkur",
            title: "A Estela de Seti I no Oásis de Kurkur (Deserto Núbio)",
            source: "John Coleman Darnell — A Stela of Seti I from the Region of Kurkur Oasis",
            keywords: ["seti", "kurkur", "oasis", "darnell", "khnum", "irem", "sinn el-kaddab", "menmaatre", "escudo", "muralha", "medjay", "wawat"],
            answer: "Descoberta em 1992 perto do Oásis de Kurkur (escarpa de Sinn el-Kaddab, rota de caravanas a sudoeste de Assuã), esta estela de arenito de Seti I (Ano 4, 3º mês de Peret, dia 20) mostra o faraó inclinado piedosamente oferecendo dois potes nw ao deus Khnum (Senhor do Oeste e das Cataratas) e celebrando a refundação das fronteiras de Ta-Seti (Núbia).",
            example: "Nos epítetos militares, Seti I é chamado de 𓌲𓈖𓁨𓏥 ỉkm n ḥḥw ('escudo para milhões') e sbty n ḥfnw ('muralha para centenas de milhares')!",
            curiosity: "Darnell mostra que a data da estela (III Pr.t 20) cai exatamente 7 dias após o início da batalha de Seti I contra o povo de Irem (III Pr.t 13), indicando o dia exato da vitória!",
            followups: ["O que significa Ta-Seti?", "Me conta sobre o Reino de Cuxe", "O que eram os Medjay?"]
        },
        {
            id: "cuxe-nubia-candaces",
            title: "Kemet, Ta-Seti, Reino de Cuxe, 25ª Dinastia e Candaces",
            source: "Nei Lopes (2011) — Dicionário da Antiguidade Africana",
            keywords: ["cuxe", "kush", "nubia", "ta-seti", "ta-neter", "querma", "napata", "meroe", "candace", "kdke", "25 dinastia", "piye", "xabaca", "taharqa", "taharco", "djebel barcal", "meroita", "meroitica", "africa"],
            answer: "Os egípcios chamavam a Núbia de Ta-Seti ('A Terra do Arco') e a região da Etiópia/Punt de Ta-Netjer ('A Terra do Sagrado'). No coração da Núbia floresceu o poderoso Reino de Cuxe (com capitais em Querma, Napata e Meroe). Na 25ª Dinastia (séc. VIII–VII a.C.), faraós cuxitas como Cachta, Piye, Xabaca, Taharca e Tanutamon reunificaram e governaram todo o vale do Nilo do Mediterrâneo até Cartum!",
            example: "Em Meroe, grandes rainhas-mães soberanas governaram com poder civil e militar sob o título 𓎡𓂧𓎡𓁐 kdke (Candace) — como Amani-xaquete, Amanirenas (que negociou paz com o imperador romano Augusto!) e Amanitare.",
            curiosity: "Entre os séculos III e II a.C., Meroe criou sua própria escrita alfabética (hieroglífica e cursiva) inspirada nos hieróglifos, mas com um avanço: usava um sinal separador entre palavras! E o Djebel Barcal era chamado de 'Olimpo dos Núbios'.",
            followups: ["Quem foi Imhotep?", "Me fala sobre a filosofia e medicina em Kemet", "Como eram as escolas em Deir el-Medina?"]
        },
        {
            id: "filosofia-medicina-deirelmedina",
            title: "Imhotep, Sabedoria (Sbꜣyt), Medicina e Deir el-Medina",
            source: "Nei Lopes (2011) & Gurgel Pereira (Gêneros Literários I)",
            keywords: ["imhotep", "filosofia", "medicina", "sunt", "ebers", "deir el-medina", "seboyet", "sbayt", "ptah-hotep", "amenemope", "maat", "escriba", "literatura", "autobiografia", "instrucao"],
            answer: "Kemet brilhou muito além das pirâmides: Imhotep (~2700 a.C., arquiteto de Djoser) foi médico, astrônomo e filósofo deificado séculos depois; sábios como Ptah-hotep, Kagemni e Amenemope criaram as 'Instruções' (sbꜣyt) centradas em Maat; e a medicina egípcia (sunt, registrada no Papiro Ebers com 811 receitas) já tinha oftalmologia, cirurgia, odontologia e até testes de gravidez!",
            example: "Em Deir el-Medina (St-Mꜣꜥt, 'Lugar da Verdade'), vila dos construtores e escribas do Vale dos Reis, a maioria dos homens sabia ler e escrever — enquanto no resto do Egito a alfabetização ficava entre 1% e 2%!",
            curiosity: "A literatura egípcia nasceu dentro das tumbas privadas do Reino Antigo: primeiro as listas de oferendas, depois as autobiografias morais e as Instruções de pai para filho!",
            followups: ["O que são Ka, Ba e Akh?", "Me conta sobre o Conto dos Dois Irmãos", "Como funcionava a escrita hierática?"]
        },
        {
            id: "ka-ba-akh",
            title: "Os Três Princípios da Alma: Ka, Ba e Akh",
            source: "Nei Lopes (2011) & Faulkner",
            keywords: ["ka", "ba", "akh", "alma", "espirito", "identidade", "pesagem", "coracao", "imortalidade", "porta falsa"],
            answer: "Para os antigos egípcios, o ser humano possuía três princípios espirituais essenciais: o Ka (𓂓, força vital/duplo que nascia com o corpo e se alimentava das oferendas através da porta falsa da tumba), o Ba (𓅽, pássaro com cabeça humana que representava a personalidade móvel presente na pesagem do coração) e o Akh (𓅜, a íbis com crista — o espírito transfigurado e imortal entre as estrelas).",
            example: "Na fórmula funerária, todas as oferendas são direcionadas ao Ka: 𓈖𓂓𓈖 (n kꜣ n = 'para o Ka de...').",
            curiosity: "Nei Lopes destaca que entre os povos Acã (Gana/Costa do Marfim), a alma se chama 'kra', e entre os Dogon (Mali) o símbolo do ancestral tem o mesmo desenho de braços erguidos do Ka egípcio!",
            followups: ["Me explica a Fórmula de Oferenda", "Como era a pesagem do coração?", "O que significa mꜣꜥ-ḫrw?"]
        },
        {
            id: "dois-irmaos-hieratico",
            title: "O Conto dos Dois Irmãos e a Escrita Hierática",
            source: "Moldenke (1898) & Roberson (2018)",
            keywords: ["dois irmaos", "anubis", "bata", "orbiney", "annana", "rubrica", "tinta vermelha", "hieratico", "papiro", "ostraco", "jsesh", "software"],
            answer: "O Conto dos Dois Irmãos (Papiro d'Orbiney, ~1200 a.C., copiado pelo bibliotecário Annana) foi escrito em Hierático — a forma cursiva dos hieróglifos usada no dia a dia em papiros e óstracos, sempre da direita para a esquerda! Os escribas trocavam o pincel para tinta vermelha (rubrica) para abrir capítulos e encerrar histórias (ỉw=f pw = 'Fim').",
            example: "Sete sinais vindos do hierático/demótico entraram no alfabeto copta: 𓈙→ϣ (sh), 𓆑→ϥ (f), 𓐍→ϧ (kh), 𓎛→ϩ (h), 𓆓→ϫ (dj), 𓈎→ϭ (ch) e 𓏙→ϯ (ti)!",
            curiosity: "Quer digitar seus próprios hieróglifos no PC? Antonio Fontoura recomenda o software gratuito JSesh (jsesh.qenherkhopeshef.org), feito por egiptólogos e usado nos livros modernos!",
            followups: ["Quero ler o Conto dos Dois Irmãos!", "O que é o Manuel de Codage?", "Me dá um mini-desafio agora!"]
        },
        {
            id: "nomes-estrangeiros",
            title: "Como Escrever Seu Nome em Hieróglifos (Método Ptolemaico)",
            source: "Antonio Fontoura (Cap. 3 — Desafio)",
            keywords: ["meu nome", "escrever nome", "nome estrangeiro", "pedro", "cleopatra", "vogal", "vogais", "leao", "l", "o"],
            answer: "Nomes egípcios eram pequenas frases cheias de significado (ex.: Ramsés = 'Rá o gerou'). Para nomes estrangeiros (como Cleópatra, Ptolomeu ou o seu próprio!), os escribas ptolomaicos adaptaram sinais fonéticos pelo SOM (não letra por letra): 𓄿 para A, 𓇋 para E, 𓇌 para I, 𓅱 para U, 𓍯 para O e o leão 𓃭 para L!",
            example: "Pelo som, 'J' (como em João ou Rogério) usa a cobra 𓆓 (dj), nunca 𓎼 (que soa sempre 'g' duro como em gato). E você pode testar seu nome agora mesmo na aba Criar (Construtor de Cartucho)!",
            curiosity: "Em nomes femininos, os egípcios costumavam fechar o cartucho com o pão 𓏏 (t) e o ovo 𓆇 ou mulher sentada 𓁐!",
            followups: ["Quais são os 5 grandes nomes do Faraó?", "O que é o Cartucho?", "Me dá um mini-desafio agora!"]
        }
    ];

    const nemesSession = {
        usedKbIds: [],
        seenAngles: {},
        lastKbId: null,
        usedCuriosityIdx: [],
        pendingQuiz: null
    };

    function normText(s) {
        return String(s || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
           .replace(/[^a-z0-9\s=.\-\u{13000}-\u{1342F}]/gu, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    const STOPWORDS = new Set([
        "a", "o", "as", "os", "um", "uma", "uns", "umas", "de", "do", "da", "dos", "das",
        "em", "no", "na", "nos", "nas", "por", "para", "pra", "com", "sem", "sob", "sobre",
        "que", "qual", "quais", "quem", "como", "onde", "quando", "porque", "por", "me",
        "te", "se", "eu", "voce", "ele", "ela", "nos", "eles", "elas", "isso", "isto",
        "esse", "essa", "este", "esta", "aqui", "ali", "la", "muito", "mais", "menos",
        "e", "ou", "mas", "tambem", "ja", "nao", "sim", "ser", "estar", "ter", "fazer",
        "pode", "explica", "explicar", "fala", "falar", "conta", "contar", "diga", "diz",
        "sobre", "nemes", "significa", "significado", "palavra", "egipcio", "egipcia", "hieroglifo", "hieroglifos"
    ]);

    function tokenize(s) {
        return normText(s).split(" ").filter(t => t.length >= 2 && !STOPWORDS.has(t));
    }

    function getAllFlashcardsFlat() {
        const list = [];
        Object.keys(FLASHCARD_DECKS).forEach(dk => {
            const deck = FLASHCARD_DECKS[dk];
            deck.cards.forEach(c => {
                list.push({ ...c, deckKey: dk, deckTitle: deck.title, source: deck.source });
            });
        });
        return list;
    }

    function searchKnowledge(queryText, topN) {
        const qNorm = normText(queryText);
        const tokens = tokenize(queryText);
        const scored = NEMES_KB.map(item => {
            let score = 0;
            const titleN = normText(item.title);
            const ansN = normText(item.answer + " " + item.example + " " + item.curiosity);
            item.keywords.forEach(kw => {
                const kN = normText(kw);
                if (kN && qNorm.includes(kN)) score += (kN.includes(" ") ? 14 : 9);
            });
            tokens.forEach(t => {
                if (titleN.includes(t)) score += 6;
                if (item.keywords.some(kw => normText(kw).includes(t))) score += 5;
                if (ansN.includes(t)) score += 2;
            });
            // Pequena penalidade se já foi respondida recentemente (evita ficar preso)
            if (nemesSession.usedKbIds.slice(-3).includes(item.id) && score < 12) {
                score -= 2;
            }
            return { item, score };
        }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

        return scored.slice(0, topN || 3);
    }

    function searchFlashcards(queryText) {
        const qNorm = normText(queryText);
        const tokens = tokenize(queryText);
        const all = getAllFlashcardsFlat();
        let best = null;
        let bestScore = 0;

        all.forEach(c => {
            let sc = 0;
            if (c.g && queryText.includes(c.g)) sc += 30;
            const ptN = normText(c.pt);
            const trN = normText(c.tr);
            const tipN = normText(c.tip);
            const mainPt = ptN.split("/")[0].split("(")[0].trim();
            if (mainPt.length >= 3 && qNorm.includes(mainPt)) sc += 14;
            if (trN.length >= 2 && qNorm.includes(trN)) sc += 12;
            tokens.forEach(t => {
                if (t.length >= 3 && ptN.includes(t)) sc += 5;
                if (t.length >= 2 && trN.includes(t)) sc += 4;
                if (t.length >= 4 && tipN.includes(t)) sc += 2;
            });
            if (sc > bestScore) {
                bestScore = sc;
                best = c;
            }
        });
        return bestScore >= 6 ? best : null;
    }

    function updateDynamicNemesChips(suggestions) {
        const chipsBox = document.getElementById("nemesChips");
        if (!chipsBox) return;
        const list = (suggestions && suggestions.length)
            ? suggestions.slice(0, 3)
            : ["📖 Explicar lição atual", "🎭 Outra curiosidade", "🎯 Mini-desafio"];

        chipsBox.innerHTML = "";
        list.forEach(label => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "px-2.5 py-1 rounded-full theme-subtle text-[11px] font-bold cursor-pointer hover:scale-[1.03] transition";
            btn.textContent = label;
            btn.addEventListener("click", () => {
                const inp = document.getElementById("nemesInput");
                const sendBtn = document.getElementById("nemesSendBtn");
                if (inp && sendBtn) {
                    inp.value = label.replace(/^[^a-zA-Z0-9À-ú\u{13000}-\u{1342F}]+/u, "").trim();
                    sendBtn.click();
                }
            });
            chipsBox.appendChild(btn);
        });
    }

    function buildMiniQuiz() {
        const all = getAllFlashcardsFlat();
        const card = all[Math.floor(Math.random() * all.length)];
        nemesSession.pendingQuiz = card;
        updateDynamicNemesChips(["💡 Dica do desafio", "👀 Revelar resposta", "🎲 Outro desafio"]);
        return {
            mood: "funny",
            text: `🎯 Mini-desafio da Casa da Vida! O que significa ${card.g} (${card.tr})? [${card.source}] — Arrisca a tradução ou pede uma dica!`
        };
    }

    function smartOfflineReply(userText, ctx) {
        const nome = (ctx && ctx.scribeName) || "escriba";
        const qNorm = normText(userText);
        const rawLower = String(userText || "").toLowerCase();

        // 0. Se houver um mini-desafio ativo
        if (nemesSession.pendingQuiz) {
            const pq = nemesSession.pendingQuiz;
            if (qNorm.includes("dica")) {
                return {
                    mood: "happy",
                    text: `💡 Dica pro desafio de ${pq.g} (${pq.tr}): ${pq.tip}`
                };
            }
            if (qNorm.includes("revelar") || qNorm.includes("resposta") || qNorm.includes("nao sei") || qNorm.includes("desisto")) {
                nemesSession.pendingQuiz = null;
                updateDynamicNemesChips(["🎯 Outro desafio", "🎭 Curiosidade inédita", "📚 Falso Plural"]);
                return {
                    mood: "eureka",
                    text: `A resposta era "${pq.pt}"! ${pq.g} (${pq.tr}) — ${pq.tip} (${pq.source})`
                };
            }
            if (qNorm.includes("outro desafio") || qNorm.includes("mini desafio")) {
                return buildMiniQuiz();
            }
            // Checa se o usuário acertou
            const ansTokens = tokenize(pq.pt);
            const hit = ansTokens.some(t => t.length >= 3 && qNorm.includes(t));
            if (hit) {
                nemesSession.pendingQuiz = null;
                updateDynamicNemesChips(["🎯 Outro desafio", "🎭 Curiosidade inédita", "📜 Me conta sobre Cuxe"]);
                return {
                    mood: "eureka",
                    text: `Boa, ${nome}! Acertou em cheio! 🎉 ${pq.g} (${pq.tr}) = "${pq.pt}". ${pq.tip}`
                };
            }
        }

        // 1. Mini-desafio sob demanda
        if (qNorm.includes("desafio") || qNorm.includes("quiz") || qNorm.includes("me testa") || qNorm.includes("testar")) {
            return buildMiniQuiz();
        }

        // 2. Saudações e agradecimentos variados (anti-repetição!)
        if (/^(oi|ola|opa|e ai|eai|salve|bom dia|boa tarde|boa noite|em hotep|m htp|tudo bem)\b/.test(qNorm) && qNorm.length <= 28) {
            const greetings = [
                `Em Hotep, ${nome}! 𓆄 Minha estante acabou de ganhar Gurgel Pereira, Ciro Cardoso, Francis Oliveira, Fontoura, Nei Lopes e Darnell. O que vamos decifrar hoje?`,
                `Salve, ${nome}! 𓋹 Já estou com o papiro aberto e o pincel molhado. Quer tirar uma dúvida de gramática, caçar uma palavra ou encarar um mini-desafio?`,
                `Opa, ${nome}! Tudo em equilíbrio segundo Maat por aqui 𓆄. Me pergunta sobre qualquer sinal de Gardiner, regra gramatical ou história de Kemet e Cuxe!`
            ];
            updateDynamicNemesChips(["🎯 Mini-desafio", "📚 O que é Falso Plural?", "👑 Os 5 nomes do Faraó"]);
            return { mood: "happy", text: greetings[Math.floor(Math.random() * greetings.length)] };
        }
        if (/^(obrigad|valeu|show|top|perfeito|entendi|massa|legal|boa)\b/.test(qNorm) && qNorm.length <= 32) {
            const thanks = [
                `Tamo junto, ${nome}! 𓆄 Qualquer nó nos hieróglifos, pode chamar.`,
                `Sempre às ordens na Casa da Vida, ${nome}! Quer puxar outro tópico ou tentar um mini-desafio?`,
                `Que bom que curtiu! 𓋹 Quando quiser aprofundar outro capítulo das suas bibliografias, é só mandar.`
            ];
            return { mood: "happy", text: thanks[Math.floor(Math.random() * thanks.length)] };
        }

        // 3. Aprofundar o último tópico ("mais", "exemplo", "continua", "aprofundar")
        if (nemesSession.lastKbId && /^(mais|exemplo|outro exemplo|continua|aprofund|curiosidade sobre|detalh)/.test(qNorm)) {
            const lastItem = NEMES_KB.find(k => k.id === nemesSession.lastKbId);
            if (lastItem) {
                const seen = nemesSession.seenAngles[lastItem.id] || 0;
                nemesSession.seenAngles[lastItem.id] = seen + 1;
                if (seen % 2 === 0) {
                    return { mood: "eureka", text: `📌 Exemplo prático de "${lastItem.title}" (${lastItem.source}): ${lastItem.example}` };
                } else {
                    return { mood: "funny", text: `🎭 Curiosidade extra sobre "${lastItem.title}": ${lastItem.curiosity}` };
                }
            }
        }

        // 4. Curiosidade inédita (sem repetir até zerar o baralho!)
        if (qNorm.includes("curiosidade") || qNorm.includes("palestra")) {
            const pool = [
                ...((ctx && ctx.curiosities) || []),
                ...NEMES_KB.map(k => `${k.curiosity} [${k.source}]`)
            ];
            if (nemesSession.usedCuriosityIdx.length >= pool.length) {
                nemesSession.usedCuriosityIdx = [];
            }
            const avail = pool.map((_, i) => i).filter(i => !nemesSession.usedCuriosityIdx.includes(i));
            const pickIdx = avail[Math.floor(Math.random() * avail.length)];
            nemesSession.usedCuriosityIdx.push(pickIdx);
            updateDynamicNemesChips(["🎭 Outra curiosidade", "🎯 Mini-desafio", "📜 Reino de Cuxe e Candaces"]);
            return {
                mood: "funny",
                text: `Anota essa pra arrasar na palestra, ${nome}: ${pool[pickIdx]}`
            };
        }

        // 5. Lição atual / Modo livre
        if (qNorm.includes("modo livre")) {
            const total = (ctx && ctx.totalLessons) || 90;
            const done = (ctx && ctx.doneCount) || 0;
            const rem = Math.max(0, total - done);
            return {
                mood: (ctx && ctx.completedOnce) ? "eureka" : "happy",
                text: (ctx && ctx.completedOnce)
                    ? `O Modo Livre já está desbloqueado pra você, ${nome}! Pode ligar ou desligar lá no topo.`
                    : `O Modo Livre começa trancado (🔒) para garantir uma jornada completa! Faltam ${rem} de ${total} lições para liberar tudo — e enquanto isso você pode treinar livremente nos 112 flashcards e no Óstraco na aba Praticar!`
            };
        }
        if (qNorm.includes("licao atual") || (qNorm.includes("explicar") && qNorm.includes("licao"))) {
            if (ctx && ctx.activeLesson) {
                const al = ctx.activeLesson;
                return { mood: "eureka", text: `Na lição "${al.title}" (${al.src || "Trilha"}): ${al.brief} 💡 Dica: ${al.nemesTip}` };
            }
            return { mood: "happy", text: `Abre qualquer lição na aba Curso, ${nome}, e clica aqui de novo que eu te explico tim-tim por tim-tim!` };
        }

        // 6. Busca exata por código de Gardiner (ex: G1, S34, D21) ou hieróglifo digitado
        if (ctx && ctx.glyphs) {
            const byGlyph = ctx.glyphs.find(g => userText.includes(g.glyph));
            const byCode = ctx.glyphs.find(g => new RegExp("(^|[^a-z0-9])" + g.gardiner.toLowerCase() + "($|[^a-z0-9])").test(rawLower));
            const gHit = byGlyph || byCode;
            if (gHit) {
                updateDynamicNemesChips(["🎯 Mini-desafio", "📚 Complementos fonéticos", "🎭 Curiosidade inédita"]);
                return {
                    mood: "eureka",
                    text: `Achei na Lista de Gardiner! ${gHit.glyph} (${gHit.gardiner}) tem som "${gHit.sound}", significa "${gHit.meaning}" e retrata: ${gHit.depiction}. ${gHit.note || ""}`
                };
            }
        }

        // 7. Busca na Base de Conhecimento Bibliográfica (NEMES_KB)
        const kbHits = searchKnowledge(userText, 3);
        const fcHit = searchFlashcards(userText);

        // Se o usuário perguntou "como se escreve X" ou "o que significa X", prioriza flashcard/vocabulário quando muito relevante
        const askingWord = qNorm.includes("como se escreve") || qNorm.includes("significa") || qNorm.includes("traduz") || qNorm.includes("palavra");
        if (askingWord && fcHit) {
            updateDynamicNemesChips(["🎯 Mini-desafio", "🎭 Curiosidade inédita", "📚 Genitivo e posse"]);
            return {
                mood: "eureka",
                text: `Achei no léxico! ${fcHit.g} (${fcHit.tr}) = "${fcHit.pt}". 💬 ${fcHit.tip} [${fcHit.source}]`
            };
        }

        if (kbHits.length > 0 && kbHits[0].score >= 6) {
            const best = kbHits[0].item;
            const seenCount = nemesSession.seenAngles[best.id] || 0;
            nemesSession.seenAngles[best.id] = seenCount + 1;
            nemesSession.lastKbId = best.id;
            nemesSession.usedKbIds.push(best.id);
            if (nemesSession.usedKbIds.length > 10) nemesSession.usedKbIds.shift();

            updateDynamicNemesChips(best.followups);

            // Varia o ângulo se o usuário voltar ao mesmo assunto!
            if (seenCount === 0) {
                return {
                    mood: "eureka",
                    text: `📚 ${best.title} (${best.source}): ${best.answer}\n\n📌 Exemplo: ${best.example}`
                };
            } else if (seenCount === 1) {
                return {
                    mood: "funny",
                    text: `Aprofundando em ${best.title} (${best.source}): ${best.curiosity}\n\n📌 Olha na prática: ${best.example}`
                };
            } else {
                const related = kbHits[1] ? kbHits[1].item : NEMES_KB.find(k => !nemesSession.usedKbIds.includes(k.id)) || best;
                return {
                    mood: "eureka",
                    text: `Pra não ficar repetitivo sobre ${best.title}, olha um tema que conecta direto com isso — ${related.title} (${related.source}): ${related.answer}`
                };
            }
        }

        // 8. Busca nos 112 flashcards bibliográficos
        if (fcHit) {
            updateDynamicNemesChips(["🎯 Mini-desafio", "🎭 Curiosidade inédita", "📚 Explicar Falso Plural"]);
            return {
                mood: "eureka",
                text: `Encontrei nos flashcards (${fcHit.source})! ${fcHit.g} (${fcHit.tr}) significa "${fcHit.pt}". ${fcHit.tip}`
            };
        }

        // 9. Busca nos compostos e significados de Gardiner do index.html
        if (ctx && ctx.compounds) {
            const foundComp = ctx.compounds.find(c =>
                rawLower.includes(c.pt.toLowerCase().split("(")[0].trim()) ||
                rawLower.includes(c.s.toLowerCase())
            );
            if (foundComp) {
                return {
                    mood: "eureka",
                    text: `Essa eu sei! ${foundComp.g} (${foundComp.s}) significa "${foundComp.pt}". ${foundComp.note}`
                };
            }
        }
        if (ctx && ctx.glyphs) {
            const byMeaning = ctx.glyphs.find(g =>
                g.meaning.length > 3 && !g.meaning.startsWith("Sinal ") &&
                rawLower.includes(g.meaning.toLowerCase().split("/")[0].trim())
            );
            if (byMeaning) {
                return {
                    mood: "eureka",
                    text: `Achei no meu papiro! ${byMeaning.glyph} (Gardiner ${byMeaning.gardiner}) tem som "${byMeaning.sound}", significa "${byMeaning.meaning}" e retrata: ${byMeaning.depiction}. ${byMeaning.note || ""}`
                };
            }
        }

        // 10. Fallback inteligente e variado (nunca a mesma frase travada!)
        const unseen = NEMES_KB.filter(k => !nemesSession.usedKbIds.includes(k.id));
        const pool = unseen.length >= 2 ? unseen : NEMES_KB;
        const s1 = pool[Math.floor(Math.random() * pool.length)];
        const s2 = pool[(pool.indexOf(s1) + 1) % pool.length];
        updateDynamicNemesChips([`📚 ${s1.title.split("(")[0].trim().slice(0, 26)}`, `📚 ${s2.title.split("(")[0].trim().slice(0, 26)}`, "🎯 Mini-desafio"]);

        const fallbacks = [
            `Essa me pegou desprevenido no Modo Offline, ${nome}! 😅 Mas posso te ajudar com qualquer código de Gardiner (ex.: G1, S34, V30), gramática (Falso Plural, Estativo, Regra de Gunn, Genitivo), estelas (Semna II, Seti I em Kurkur) ou Reino de Cuxe!`,
            `Ainda não tenho uma ficha exata pra isso no modo offline, ${nome}, mas dá uma olhada nos botões aqui embaixo ou pergunta sobre uma palavra em português/transliteração (ex.: "como se escreve amigo" ou "o que é nb?")!`,
            `Boa pergunta, ${nome}! No modo offline eu respondo sobre as 10 bibliografias do Kemet Studio, os 1.072 sinais de Gardiner e os 112 flashcards. Quer tentar um mini-desafio ou escolher um dos temas sugeridos abaixo?`
        ];
        return {
            mood: "surprised",
            text: fallbacks[Math.floor(Math.random() * fallbacks.length)]
        };
    }

    function getRagContext(userText) {
        const kbHits = searchKnowledge(userText, 3);
        const fcHit = searchFlashcards(userText);
        const parts = [];
        kbHits.forEach(h => {
            parts.push(`[${h.item.source}] ${h.item.title}: ${h.item.answer} Exemplo: ${h.item.example}`);
        });
        if (fcHit) {
            parts.push(`[Flashcard • ${fcHit.source}] ${fcHit.g} (${fcHit.tr}) = ${fcHit.pt}. ${fcHit.tip}`);
        }
        return parts.join("\n");
    }

    window.KemetNemesBrain = {
        reply: smartOfflineReply,
        getRagContext: getRagContext,
        kbCount: NEMES_KB.length
    };

    // ==================== 12. BOOT BLINDADO ====================
    let booted = false;
    function boot() {
        if (booted) return;
        booted = true;
        try { injectAppStyles(); } catch (e) { console.error("[Kemet v5] CSS:", e); }
        try { setupBottomNav(); } catch (e) { console.error("[Kemet v5] BottomNav:", e); }
        try { setupHomePanel(); } catch (e) { console.error("[Kemet v5] Início:", e); }
        try { setupLevelSessions(); } catch (e) { console.error("[Kemet v5] Níveis:", e); }
        try { setupStoriesPanel(); } catch (e) { console.error("[Kemet v5] Histórias:", e); }
        try { setupPracticePanel(); } catch (e) { console.error("[Kemet v5] Praticar:", e); }
        try { setupCartouchesInBuilder(); } catch (e) { console.error("[Kemet v5] Cartuchos:", e); }
        try {
            const lbl = document.getElementById("nemesStatusLabel");
            if (lbl && lbl.textContent.includes("Modo Offline")) {
                lbl.textContent = "Cérebro Bibliográfico • 10 fontes";
            }
        } catch (e) {}
        try { navigateTo("inicio"); } catch (e) { console.error("[Kemet v5] Nav:", e); }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot);
    } else {
        boot();
    }
    window.addEventListener("load", boot);
})();
