/* ============================================================================
   KEMET STUDIO — MÓDULO DE NÍVEIS, OFICINA DE TREINO & 4 NOVAS BIBLIOGRAFIAS
   Plug-and-play: não altera suas 820 questões nem a sincronização do Supabase.
   ============================================================================ */
(function () {
    'use strict';

    const LEVELS = [
        { id: 'all', label: 'Todos (12)', short: 'Todos', units: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], desc: 'Visualize todas as 12 unidades da jornada completa.' },
        { id: 'n1', label: 'Nível 1 • Aprendiz', short: 'Nível 1', units: [0, 1], desc: 'Unidades 1–2: Alfabeto uniliteral, direção de leitura, cadrats e primeiras palavras.' },
        { id: 'n2', label: 'Nível 2 • Escriba', short: 'Nível 2', units: [2, 3, 4], desc: 'Unidades 3–5: Biliterais, triliterais de poder, determinativos, feminino e plural.' },
        { id: 'n3', label: 'Nível 3 • Sacerdote', short: 'Nível 3', units: [5, 6], desc: 'Unidades 6–7: Pronomes, genitivos, transposição honorífica e Panteão Egípcio.' },
        { id: 'n4', label: 'Nível 4 • Vizir', short: 'Nível 4', units: [7, 8], desc: 'Unidades 8–9: Verbos, Regra de Gunn, numerais, calendário e cartuchos célebres.' },
        { id: 'n5', label: 'Nível 5 • Casa da Vida', short: 'Nível 5', units: [9, 10, 11], desc: 'Unidades 10–12: Estelas funerárias, cidades sagradas de Kemet e dinastias reais.' }
    ];

    // Decks de Flashcards (Níveis + Léxico de Faulkner)
    const FLASHCARD_DECKS = {
        faulkner: {
            title: 'Léxico de Faulkner (Egípcio Médio)',
            source: 'Faulkner — A Concise Dictionary of Middle Egyptian',
            cards: [
                { g: '𓉐𓋹', tr: 'Pr-ꜥnḫ', pt: 'Casa da Vida (scriptorium do templo)', tag: 'Faulkner p. 110', tip: 'Centro de sabedoria onde os escribas copiavam textos médicos, literários e sagrados.' },
                { g: '𓆄𓊤', tr: 'mꜣꜥ-ḫrw', pt: 'Justo de voz / Vindicado / Triunfante', tag: 'Faulkner p. 127', tip: 'Epíteto gravado após o nome de quem passava no julgamento do coração — e também de Hórus.' },
                { g: '𓌃𓊹', tr: 'mdw-nṯr', pt: 'Palavras do Deus / Escrita Sagrada', tag: 'Faulkner p. 151', tip: 'Nome nativo dos hieróglifos: literalmente "fala divina" ou "escrituras sagradas".' },
                { g: '𓄫𓏏𓄣', tr: 'ꜣwt-ỉb', pt: 'Alegria / Felicidade (lit. "largura de coração")', tag: 'Faulkner p. 2', tip: 'Expressão idiomática clássica: ter o coração "longo/amplo" significa estar radiante.' },
                { g: '𓄣𓏤', tr: 'ỉb', pt: 'Coração, mente, entendimento e vontade', tag: 'Faulkner p. 18', tip: 'Em Egípcio Médio, ỉb vai muito além do órgão físico: é a sede da inteligência e do caráter.' },
                { g: '𓋹𓍑𓋴', tr: 'ꜥnḫ wḏꜣ snb', pt: 'Que ele viva, seja próspero e saudável!', tag: 'Faulkner p. 91', tip: 'Fórmula protetora abreviada logo após mencionar o Faraó ou o palácio real.' },
                { g: '𓊵𓏙𓇓', tr: 'ḥtp-dỉ-nsw', pt: 'Uma oferenda que o rei dá', tag: 'Faulkner p. 221', tip: 'Abertura universal das estelas funerárias, com transposição honorífica do rei (nsw).' },
                { g: '𓆣𓂋', tr: 'ḫpr', pt: 'Vir a ser / Transformar-se / Acontecer', tag: 'Faulkner p. 232', tip: 'Verbo central da cosmogonia egípcia: o escaravelho simboliza o próprio ato de existir.' },
                { g: '𓄤𓆑𓂋', tr: 'nfr', pt: 'Belo, bom, feliz, perfeito', tag: 'Faulkner p. 163', tip: 'Usado para aparência, caráter, qualidade e até para desejar "hrw nfr" (um dia feliz / feriado).' },
                { g: '𓈖𓎛𓇳𓎛', tr: 'nḥḥ ḏt', pt: 'Para todo o sempre (eternidade cíclica e linear)', tag: 'Faulkner p. 170', tip: 'Os egípcios combinavam nḥḥ (tempo cíclico do sol) e ḏt (eternidade imutável) para expressar "para sempre".' },
                { g: '𓂋𓈖𓏤', tr: 'rn', pt: 'Nome / Identidade', tag: 'Faulkner p. 186', tip: 'Manter o nome preservado e pronunciado garantia a continuidade espiritual.' },
                { g: '𓄿𓏏𓇳', tr: 'ꜣt', pt: 'Instante, momento ("num piscar de olhos")', tag: 'Faulkner p. 1', tip: 'Aparece na expressão "m km n ꜣt" (num instante) em Sinuhe e nas inscrições da 18ª Dinastia.' }
            ]
        },
        n1: {
            title: 'Nível 1 • Aprendiz (Uniliterais & Base)',
            source: 'Unidades 1 e 2',
            cards: [
                { g: '𓄿', tr: 'ꜣ (a)', pt: 'Abutre-egípcio (aleph)', tag: 'Gardiner G1', tip: 'Primeira consoante do alfabeto egípcio; lemos como "a" suave.' },
                { g: '𓇋', tr: 'ỉ (i)', pt: 'Junco florido', tag: 'Gardiner M17', tip: 'Som de "i/y". Abre palavras como Anúbis (ỉnpw) e Amon (ỉmn).' },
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
                { g: '𓅝', tr: 'ḏḥwty', pt: 'Thoth (Deus da Escrita e Sabedoria)', tag: 'Gardiner G26', tip: 'Patrono oficial dos escribas e juiz das palavras no Papiro d\'Orbiney.' },
                { g: '𓂀', tr: 'wḏꜣt', pt: 'Olho de Hórus (Udjat)', tag: 'Gardiner D10', tip: 'Símbolo de proteção, integridade e também das frações de medida heqat.' }
            ]
        },
        n4: {
            title: 'Nível 4 • Vizir (Verbos, Números & Cartuchos)',
            source: 'Unidades 8 e 9',
            cards: [
                { g: '𓄔𓅓𓆑', tr: 'sḏm=f', pt: 'Ele ouve (Presente)', tag: 'Verbo-modelo', tip: 'Sem infixo .n, expressa presente/ação simples.' },
                { g: '𓄔𓅓𓈖𓆑', tr: 'sḏm.n=f', pt: 'Ele ouviu (Passado Narrativo)', tag: 'Infixo .n', tip: 'Inseriu 𓈖 (.n) entre a raiz e o pronome? Foi para o passado!' },
                { g: '𓂜𓄔𓅓𓆑', tr: 'n sḏm=f', pt: 'Ele NÃO ouviu (Regra de Gunn)', tag: 'Negação', tip: 'Com 𓂜 (n), o tempo inverte: sem .n nega o passado; com .n nega o presente.' },
                { g: '𓇳𓏠𓆣', tr: 'mn-ḫpr-rꜥ', pt: 'Menkheperre (Tutmés III)', tag: 'Cartucho Real', tip: '"Duradoura é a manifestação de Rá" — um dos cartuchos mais célebres.' },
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

    // Passagens interativas de "O Conto dos Dois Irmãos" (Papiro d'Orbiney — Moldenke, 1898)
    const TWO_BROTHERS_CHAPTERS = [
        {
            title: 'Capítulo I — Anúbis e Bata (Abertura do Papiro)',
            ref: 'Papiro d\'Orbiney, Página I, linhas 1–4',
            intro: 'Na escrita egípcia, as aberturas de seção eram escritas em tinta vermelha (rubricas). Toque em qualquer palavra abaixo para inspecionar sua leitura e seu descendente em Copta:',
            words: [
                { g: '𓐍𓂋𓇋𓂋', tr: 'ḫr ỉr', pt: 'Era uma vez / Aconteceu que', rubric: true, coptic: '—', note: 'Fórmula narrativa clássica escrita em tinta vermelha no papiro original para marcar o início da história.' },
                { g: '𓌢𓈖𓀀𓏥𓏤𓏤', tr: 'snwy', pt: 'dois irmãos', rubric: false, coptic: 'son (ⲥⲟⲛ)', note: 'De sn ("irmão") + numeral dois. A palavra sobreviveu quase idêntica no copta.' },
                { g: '𓈖𓅐𓏏𓁐𓌡𓏏', tr: 'n mwt wꜥt', pt: 'de uma mesma mãe', rubric: false, coptic: 'maau (ⲙⲁⲁⲩ)', note: 'mwt (abutre G14) = "mãe". Moldenke destaca a variação hierática do abutre nesta linha.' },
                { g: '𓇋𓏏𓆑𓀀𓌡', tr: 'ỉtf wꜥ', pt: 'e de um mesmo pai', rubric: false, coptic: 'iôt (ⲓⲱⲧ)', note: 'ỉtf = "pai". A víbora 𓆑 originalmente marcava a terminação da palavra.' },
                { g: '𓇋𓈖𓊪𓅱𓀭', tr: 'Ỉnpw', pt: 'Anúbis (o irmão mais velho)', rubric: false, coptic: 'Anoup (ⲁⲛⲟⲩⲡ)', note: 'O irmão mais velho leva o nome do deus guardião Anúbis; ele tinha casa e esposa.' },
                { g: '𓃀𓄿𓏏𓄿𓀭', tr: 'Bꜣtꜣ', pt: 'Bata (o irmão mais novo)', rubric: false, coptic: '—', note: 'Trabalhador exemplar que entendia até a fala do gado e carregava o peso da fazenda.' },
                { g: '𓉐𓏤', tr: 'pr', pt: 'casa', rubric: false, coptic: 'pê (ⲡⲏ / ⲏⲓ)', note: 'Planta baixa O1: "Anúbis possuía uma casa e uma esposa".' },
                { g: '𓈞𓏏𓁐', tr: 'ḥmt', pt: 'esposa / mulher', rubric: false, coptic: 'hime (ϩⲓⲙⲉ)', note: 'Com o determinativo feminino B1 (𓁐). Peça-chave do conflito inicial do conto.' }
            ]
        },
        {
            title: 'Capítulo II — A Fuga e o Julgamento de Rá-Harakhty',
            ref: 'Papiro d\'Orbiney, Páginas V–VI, linhas 53–61',
            intro: 'Acusado injustamente e perseguido pelo irmão, Bata clama ao deus-sol Rá-Harakhty, que cria um rio cheio de crocodilos entre os dois:',
            words: [
                { g: '𓇳𓅃𓈌𓏤𓏤𓀭', tr: 'Rꜥ-Ḥr-ꜣḫty', pt: 'Rá-Harakhty ("Hórus dos Dois Horizontes")', rubric: false, coptic: 'Rê (ⲣⲏ)', note: 'Invocado por Bata como juiz supremo entre o culpado e o inocente.' },
                { g: '𓎟𓀀𓄤', tr: 'nb=i nfr', pt: 'Ó meu bom Senhor', rubric: false, coptic: 'nêb (ⲛⲏⲃ)', note: 'Súplica respeitosa combinando nb ("senhor"), =i ("meu") e nfr ("bom/gracioso").' },
                { g: '𓆄𓏏𓏛', tr: 'mꜣꜥt', pt: 'a verdade / o que é justo', rubric: false, coptic: 'me (ⲙⲉ / ⲙⲏⲓ)', note: 'Bata pede que Rá julgue segundo Maat entre a verdade e a falsidade.' },
                { g: '𓈗𓉻', tr: 'mw ꜥꜣ', pt: 'um grande rio / grandes águas', rubric: false, coptic: 'moou (ⲙⲟⲟⲩ)', note: 'Rá atende à prece e faz surgir instantaneamente um grande curso d\'água.' },
                { g: '𓅓𓋴𓎛𓆊𓏥', tr: 'msḥw', pt: 'crocodilos', rubric: false, coptic: 'emsah (ⲉⲙⲥⲁϩ)', note: 'Determinado pelo próprio crocodilo 𓆊 (I3) + marca de plural. Impediu Anúbis de atravessar.' },
                { g: '𓄣𓏤𓆑', tr: 'ḥꜣty=f / ỉb=f', pt: 'o coração dele', rubric: false, coptic: 'hêt (ϩⲏⲧ)', note: 'Bata revela que esconderá seu coração na flor mais alta da árvore de cedro/acácia.' }
            ]
        },
        {
            title: 'Capítulo III — O Colofão do Escriba Annana',
            ref: 'Papiro d\'Orbiney, Página XIX, linhas 180–183',
            intro: 'No final do papiro, o copista assina a obra e pede a proteção de Thoth — um vislumbre real da vida dos escribas na 19ª Dinastia (~1200 a.C.):',
            words: [
                { g: '𓇋𓅱𓊪𓅱', tr: 'ỉw=f pw', pt: 'Assim termina (está concluído)', rubric: true, coptic: '—', note: 'Fórmula tradicional em tinta vermelha que encerra manuscritos literários egípcios.' },
                { g: '𓅓𓊵𓏏𓊪', tr: 'm ḥtp', pt: 'em paz / para inteira satisfação', rubric: false, coptic: 'hôtp (ϩⲱⲧⲡ)', note: 'Expressa que a cópia foi finalizada em harmonia para os escribas do Tesouro.' },
                { g: '𓏞𓉐𓌉', tr: 'sš pr-ḥḏ', pt: 'escriba do Tesouro Real ("Casa Branca")', rubric: false, coptic: 'sah (ⲥⲁϩ)', note: 'pr-ḥḏ ("Casa da Prata/Branca") era o tesouro do Estado; citado para o escriba Qagabu.' },
                { g: '𓇋𓈖𓈖𓄿𓀀', tr: 'Ỉnnꜣ', pt: 'Annana (Ennana), o bibliotecário-chefe', rubric: false, coptic: '—', note: 'Escriba histórico ativo sob Ramsés II, Merenptah e Seti II que copiou este papiro.' },
                { g: '𓅝𓀭', tr: 'Ḏḥwty', pt: 'Thoth (patrono dos livros)', rubric: false, coptic: 'Thoout (ⲑⲟⲟⲩⲧ)', note: 'O colofão avisa: quem falar mal da história será punido por Thoth!' },
                { g: '𓆎𓅓𓏏𓊖', tr: 'Kmt', pt: 'Egito (reino de Bata por 30 anos)', rubric: false, coptic: 'Kême (ⲕⲏⲙⲉ)', note: 'No desfecho do conto, Bata renasce, torna-se Faraó do Egito por 30 anos e nomeia Anúbis seu herdeiro.' }
            ]
        }
    ];

    // Ponte Hieróglifo -> Copta (Roberson, Tabela 1)
    const COPTIC_BRIDGE = [
        { hiero: '𓈙', tr: 'š', coptic: 'ϣ', name: 'shai', sound: 'sh / ch', note: 'Do lago N37, passando pelo hierático e demótico até o copta.' },
        { hiero: '𓆑', tr: 'f', coptic: 'ϥ', name: 'fai', sound: 'f', note: 'Da víbora-de-chifres I9 — a forma cursiva preservou o traço da cabeça e da cauda.' },
        { hiero: '𓐍', tr: 'ḫ', coptic: 'ϧ', name: 'chai', sound: 'kh (gutural)', note: 'Som ausente no grego; mantido no dialeto boáirico do copta.' },
        { hiero: '𓎛', tr: 'ḥ', coptic: 'ϩ', name: 'hori', sound: 'h aspirado', note: 'Derivado do pavio torcido V28 (e 𓉔), essencial para a aspiração egípcia.' },
        { hiero: '𓆓', tr: 'ḏ', coptic: 'ϫ', name: 'djandja', sound: 'dj / j', note: 'Da cobra I10 — manteve o som palatal forte até o egípcio tardio.' },
        { hiero: '𓈎', tr: 'q / k', coptic: 'ϭ', name: 'chima', sound: 'ky / tch', note: 'Evoluiu das oclusivas velares/palatais para sons inexistentes no alfabeto grego.' },
        { hiero: '𓏙', tr: 'dỉ', coptic: 'ϯ', name: 'ti', sound: 'ti', note: 'Ligadura do verbo "dar" (dỉ) que virou uma letra silábica própria no copta!' }
    ];

    // Galeria de Decifração de Cartuchos (Henry Salt, 1825)
    const SALT_CARTOUCHES = [
        {
            name: 'Ptolomeu (Ptolemaios)',
            glyphs: '𓊪𓏏𓍯𓃭𓅓𓇌𓋴',
            titlePrefix: '𓇳𓅭 (zꜣ Rꜥ — Filho do Sol)',
            saltNote: 'Ponto de partida na Pedra de Roseta: Thomas Young identificou os primeiros sinais e Champollion confirmou a leitura fonética completa.',
            modernNote: 'Salt (1825) demonstrou com brilho que o ganso + disco solar antes do cartucho significa "Filho do Sol" (zꜣ Rꜥ), e não apenas "filho de".'
        },
        {
            name: 'Cleópatra (Kleopatra)',
            glyphs: '𓈎𓃭𓇋𓍯𓊪𓄿𓂧𓂋𓄿𓏏𓆇',
            titlePrefix: '𓏏𓆇 (Marca feminina no final)',
            saltNote: 'Identificada em 1818 por W. J. Bankes no obelisco de Filas e em Diospolis Parva; cruzar Ptolomeu × Cleópatra revelou P, T, O, L.',
            modernNote: 'O pão (t) + ovo (H8) no fim confirmam que o cartucho pertence a uma rainha.'
        },
        {
            name: 'Tutmés III (Menkheperre)',
            glyphs: '𓇳𓏠𓆣',
            titlePrefix: '𓇓𓆤 (Rei do Alto e Baixo Egito)',
            saltNote: 'Salt comprovou em 1824–1825 que os sinais fonéticos não serviam só para gregos e romanos, mas também para faraós antigos!',
            modernNote: 'Lemos com transposição honorífica: mn-ḫpr-rꜥ ("Duradoura é a manifestação de Rá").'
        },
        {
            name: 'Ramsés II (Usermaatre)',
            glyphs: '𓇳𓄊𓆄𓍉𓈖',
            titlePrefix: '𓇓𓆤 • 19ª Dinastia',
            saltNote: 'Descrito por Salt nos monumentos de Karnak, Medinet Habu e Abu Simbel como o ápice da arquitetura faraônica.',
            modernNote: 'Em 1825, Salt lia "Rameses me Amun"; hoje distinguimos seu nome de trono (Usermaatre Setepenre) do nome de nascimento (Ramessu Meryamun).'
        },
        {
            name: 'Taharqa (Tirhakah — 25ª Dinastia)',
            glyphs: '𓏏𓄿𓉔𓄿𓂋𓈎𓄿',
            titlePrefix: '𓇳𓅭 • Faraó Kushita / Núbio',
            saltNote: 'Descoberta emocionante de Salt em Medinet Habu e Jebel Barkal: confirmou historicamente o rei núbio citado no Livro dos Reis e em Isaías!',
            modernNote: 'Provou em 1825 que a escrita fonética já estava ativa pelo menos 700 anos antes da Era Cristã (na verdade, desde o início da história egípcia!).'
        },
        {
            name: 'Psamético (Psamtek — 26ª Dinastia)',
            glyphs: '𓊪𓋴𓅓𓍿𓎡',
            titlePrefix: '𓇳𓅭 • Renascimento Saíta',
            saltNote: 'Copiado por Salt nas rochas de granito de Elefantina e numa coluna caída em Karnak, usando o sinal da corda 𓍿 para "t/tj".',
            modernNote: 'Foi justamente no reinado de Psamético I (~650 a.C.) que a escrita demótica começou a se consolidar a partir do hierático anormal.'
        }
    ];

    const OSTRACON_GLYPHS = [
        { g: '𓋹', name: 'Ankh (Vida)', tr: 'ꜥnḫ' },
        { g: '𓆄', name: 'Pena de Maat', tr: 'mꜣꜥt' },
        { g: '𓂀', name: 'Olho de Hórus', tr: 'wḏꜣt' },
        { g: '𓅓', name: 'Coruja (m)', tr: 'm' },
        { g: '𓄿', name: 'Abutre (ꜣ)', tr: 'ꜣ' },
        { g: '𓈖', name: 'Água (n)', tr: 'n' },
        { g: '𓂋', name: 'Boca (r)', tr: 'r' },
        { g: '𓉐', name: 'Casa (pr)', tr: 'pr' },
        { g: '𓄤', name: 'Belo (nfr)', tr: 'nfr' },
        { g: '𓆣', name: 'Escaravelho', tr: 'ḫpr' },
        { g: '𓊽', name: 'Pilar Djed', tr: 'ḏd' },
        { g: '𓌀', name: 'Cetro Was', tr: 'wꜣs' },
        { g: '𓇳', name: 'Sol / Rá', tr: 'rꜥ' },
        { g: '𓏞', name: 'Estojo Escriba', tr: 'sš' }
    ];

    // Estado interno do módulo
    let activeLevelId = 'all';
    let currentDeckKey = 'faulkner';
    let deckCards = [];
    let cardIndex = 0;
    let cardFlipped = false;
    let masteredKeys = new Set();
    let activeChapterIdx = 0;
    let activeSaltIdx = 0;
    let activeOstraconIdx = 0;
    let showOstraconGuide = true;
    let inkColor = '#1F242B';
    let brushSize = 5;

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // ==================== 1. FILTRO DE NÍVEIS NA TRILHA ====================
    function setupLevelSessions() {
        const unitsContainer = document.getElementById('unitsContainer');
        if (!unitsContainer || document.getElementById('kemetLevelBar')) return;

        const bar = document.createElement('div');
        bar.id = 'kemetLevelBar';
        bar.className = 'theme-card rounded-2xl p-4 space-y-3';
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

        const pillsWrap = document.getElementById('kemetLevelPills');
        LEVELS.forEach(lv => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.dataset.level = lv.id;
            btn.className = 'kemet-level-pill px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition';
            btn.textContent = lv.label;
            btn.addEventListener('click', () => {
                activeLevelId = lv.id;
                applyLevelFilter();
            });
            pillsWrap.appendChild(btn);
        });

        document.getElementById('kemetTrainThisLevelBtn').addEventListener('click', () => {
            const targetDeck = activeLevelId === 'all' ? 'faulkner' : activeLevelId;
            openTrainingTab(targetDeck);
        });

        // Reaplica filtro se o app principal re-renderizar #unitsContainer
        const observer = new MutationObserver(() => applyLevelFilter());
        observer.observe(unitsContainer, { childList: true });

        applyLevelFilter();
    }

    function applyLevelFilter() {
        const unitsContainer = document.getElementById('unitsContainer');
        const descEl = document.getElementById('kemetLevelDesc');
        if (!unitsContainer) return;

        const lv = LEVELS.find(l => l.id === activeLevelId) || LEVELS[0];
        if (descEl) descEl.textContent = lv.desc;

        document.querySelectorAll('.kemet-level-pill').forEach(btn => {
            const isActive = btn.dataset.level === lv.id;
            btn.classList.toggle('btn-primary', isActive);
            btn.classList.toggle('theme-subtle', !isActive);
        });

        const children = Array.from(unitsContainer.children);
        children.forEach((child, idx) => {
            const visible = lv.units.includes(idx);
            child.style.display = visible ? '' : 'none';
        });
    }

    // ==================== 2. NOVA ABA: OFICINA DE TREINAMENTO ====================
    function setupTrainingTab() {
        const mainNav = document.getElementById('mainNav');
        const mainEl = document.querySelector('main');
        if (!mainNav || !mainEl || document.getElementById('tab-treinamento')) return;

        // Botão no menu superior
        const navBtn = document.createElement('button');
        navBtn.type = 'button';
        navBtn.id = 'navBtnTreinamento';
        navBtn.dataset.tab = 'treinamento';
        navBtn.className = 'nav-btn px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition';
        navBtn.textContent = '🛠️ Oficina (Treino)';
        mainNav.appendChild(navBtn);

        // Painel principal da Oficina
        const section = document.createElement('section');
        section.id = 'tab-treinamento';
        section.className = 'tab-panel hidden';
        section.innerHTML = `
            <div class="max-w-5xl mx-auto space-y-5">
                <!-- Banner de boas-vindas do Treinamento Livre -->
                <div class="theme-card rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-1.5"
                              style="background-color: var(--gold-soft); color: var(--gold);">
                            Modo Livre • Sem Questões &amp; Sem Perder Vidas
                        </span>
                        <h2 class="font-display text-lg sm:text-xl font-extrabold">Oficina do Escriba (Per-Ankh)</h2>
                        <p class="text-xs text-muted mt-1">
                            Pratique no seu ritmo com flashcards, desenho em óstraco, leitura interativa do <em>Conto dos Dois Irmãos</em> e laboratório de datas, hierático e cartuchos.
                        </p>
                    </div>
                    <div id="trainingSubNav" class="flex flex-wrap gap-1.5 shrink-0">
                        <button type="button" data-sub="flashcards" class="train-sub-btn px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer btn-primary">🃏 Flashcards</button>
                        <button type="button" data-sub="ostracon" class="train-sub-btn px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer theme-subtle">✍️ Óstraco</button>
                        <button type="button" data-sub="papiro" class="train-sub-btn px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer theme-subtle">📜 Dois Irmãos</button>
                        <button type="button" data-sub="lab" class="train-sub-btn px-3 py-2 rounded-xl text-xs font-extrabold cursor-pointer theme-subtle">🏛️ Datas &amp; Cartuchos</button>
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
                            <span id="fcCounter" class="text-xs font-extrabold text-lapis">1 / 12</span>
                            <button id="fcShuffleBtn" type="button" class="px-3 py-1.5 rounded-xl theme-subtle text-xs font-bold cursor-pointer">🔀 Embaralhar</button>
                        </div>
                    </div>

                    <div id="fcCardBox" class="theme-card rounded-3xl p-8 text-center cursor-pointer select-none transition hover:scale-[1.005] min-h-[270px] flex flex-col items-center justify-center gap-3"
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
                        <p class="text-xs text-muted">Desenhe por cima do contorno suave para memorizar o traço como um aprendiz em Deir el-Medina.</p>
                        <div id="ostraconPicker" class="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 max-h-[360px] overflow-y-auto pr-1"></div>
                    </div>

                    <div class="lg:col-span-8 theme-card rounded-2xl p-5 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <div id="ostraconTitle" class="text-base font-extrabold">Ankh (Vida) — ꜥnḫ</div>
                                <div class="text-xs text-muted">Use o mouse ou o dedo diretamente sobre o óstraco abaixo.</div>
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <button id="inkBlackBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer btn-primary">⚫ Tinta Preta</button>
                                <button id="inkRedBtn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer theme-subtle" style="color: #B91C1C;">🔴 Tinta Vermelha</button>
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

                <!-- SUB 3: LEITOR INTERATIVO — CONTO DOS DOIS IRMÃOS -->
                <div id="train-sub-papiro" class="train-sub-panel hidden space-y-4">
                    <div class="theme-card rounded-2xl p-5 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <div class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Literatura Egípcia • Papiro d'Orbiney (Moldenke, 1898)</div>
                                <h3 class="text-base font-extrabold">Leitor Interativo — O Conto dos Dois Irmãos</h3>
                            </div>
                            <div id="papiroChapterBtns" class="flex flex-wrap gap-1.5"></div>
                        </div>

                        <p id="papiroIntro" class="text-xs text-muted leading-relaxed"></p>
                        <div id="papiroRef" class="text-[11px] font-bold text-lapis"></div>

                        <div id="papiroWordsWrap" class="flex flex-wrap gap-2.5 p-4 rounded-2xl theme-subtle"></div>

                        <div id="papiroInspector" class="p-4 rounded-2xl theme-card border space-y-1.5" style="border-color: var(--gold);">
                            <div class="text-xs text-muted">Clique em qualquer palavra do papiro acima para ver a tradução, o paralelo em Copta e a nota filológica.</div>
                        </div>
                    </div>
                </div>

                <!-- SUB 4: LABORATÓRIO DE DATAS, HIERÁTICO & CARTUCHOS -->
                <div id="train-sub-lab" class="train-sub-panel hidden space-y-5">
                    <!-- Montador de Datas Regnais (Roberson §8-9) -->
                    <div class="theme-card rounded-2xl p-5 space-y-4">
                        <div>
                            <span class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Roberson (§8–9) • Datas Administrativas</span>
                            <h3 class="text-base font-extrabold">Montador de Data Regnal Egípcia</h3>
                            <p class="text-xs text-muted">Ajuste os controles para ver como os escribas datavam cartas e documentos oficiais (repare no Dia 30 = <em>ꜥrqy</em>!).</p>
                        </div>

                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div>
                                <label class="block text-[11px] font-bold text-muted mb-1">Ano de Reinado</label>
                                <input id="dateYearInput" type="number" min="1" max="67" value="4" class="w-full px-3 py-2 rounded-xl theme-input text-xs font-bold">
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-muted mb-1">Mês (1 a 4)</label>
                                <select id="dateMonthInput" class="w-full px-3 py-2 rounded-xl theme-input text-xs font-bold">
                                    <option value="1">1º Mês</option>
                                    <option value="2">2º Mês</option>
                                    <option value="3" selected>3º Mês</option>
                                    <option value="4">4º Mês</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-muted mb-1">Estação</label>
                                <select id="dateSeasonInput" class="w-full px-3 py-2 rounded-xl theme-input text-xs font-bold">
                                    <option value="akhet">ꜣḫt — Inundação</option>
                                    <option value="peret" selected>prt — Inverno / Plantio</option>
                                    <option value="shemu">šmw — Verão / Colheita</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-muted mb-1">Dia (1 a 30)</label>
                                <input id="dateDayInput" type="number" min="1" max="30" value="15" class="w-full px-3 py-2 rounded-xl theme-input text-xs font-bold">
                            </div>
                        </div>

                        <div class="p-4 rounded-2xl theme-subtle text-center space-y-2">
                            <div id="dateHieroOut" class="hiero text-3xl sm:text-4xl text-lapis"></div>
                            <div id="dateTranslitOut" class="text-sm font-extrabold text-gold"></div>
                            <div id="datePtOut" class="text-xs text-muted font-semibold"></div>
                        </div>
                    </div>

                    <!-- Ponte Hieróglifo -> Copta (Roberson Tabela 1) -->
                    <div class="theme-card rounded-2xl p-5 space-y-3">
                        <div>
                            <span class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Roberson (Tabela 1) • Evolução da Escrita</span>
                            <h3 class="text-base font-extrabold">Os 7 Sinais que Viajaram dos Hieróglifos ao Alfabeto Copta</h3>
                            <p class="text-xs text-muted">O hierático era escrito com pincel sempre da direita para a esquerda. Sete sinais atravessaram milênios (Hieróglifo → Hierático → Demótico → Copta) para sons que o grego não tinha:</p>
                        </div>
                        <div id="copticBridgeGrid" class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"></div>
                    </div>

                    <!-- Galeria de Cartuchos (Henry Salt, 1825) -->
                    <div class="theme-card rounded-2xl p-5 space-y-4">
                        <div>
                            <span class="text-[11px] font-extrabold uppercase tracking-wider text-gold">Henry Salt (1825) • Young &amp; Champollion</span>
                            <h3 class="text-base font-extrabold">Galeria de Decifração de Cartuchos Reais</h3>
                            <p class="text-xs text-muted">Explore como a comparação de cartuchos e a descoberta do título "Filho do Sol" provaram que os hieróglifos eram fonéticos desde os antigos faraós.</p>
                        </div>
                        <div id="saltCartoucheBtns" class="flex flex-wrap gap-1.5"></div>
                        <div id="saltCartoucheView" class="p-5 rounded-2xl theme-subtle space-y-3"></div>
                    </div>
                </div>
            </div>
        `;
        mainEl.appendChild(section);

        // Coordenação das abas sem interferir no app principal
        navBtn.addEventListener('click', () => openTrainingTab());

        mainNav.addEventListener('click', (e) => {
            const btn = e.target.closest('.nav-btn');
            if (!btn || btn.id === 'navBtnTreinamento') return;
            section.classList.add('hidden');
            section.classList.remove('block');
            navBtn.classList.remove('btn-primary');
        });

        // Sub-abas dentro da Oficina
        document.querySelectorAll('.train-sub-btn').forEach(btn => {
            btn.addEventListener('click', () => switchTrainingSubTab(btn.dataset.sub));
        });

        initFlashcards();
        initOstracon();
        initTwoBrothers();
        initLab();
    }

    function openTrainingTab(optionalDeckKey) {
        const mainNav = document.getElementById('mainNav');
        const navBtn = document.getElementById('navBtnTreinamento');
        const section = document.getElementById('tab-treinamento');
        if (!navBtn || !section) return;

        document.querySelectorAll('.tab-panel').forEach(p => {
            p.classList.add('hidden');
            p.classList.remove('block');
        });
        section.classList.remove('hidden');
        section.classList.add('block');

        mainNav.querySelectorAll('.nav-btn').forEach(b => {
            b.classList.remove('btn-primary');
            b.style.backgroundColor = '';
            b.style.color = '';
        });
        navBtn.classList.add('btn-primary');

        if (optionalDeckKey && FLASHCARD_DECKS[optionalDeckKey]) {
            const sel = document.getElementById('fcDeckSelect');
            if (sel) sel.value = optionalDeckKey;
            loadDeck(optionalDeckKey);
            switchTrainingSubTab('flashcards');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function switchTrainingSubTab(sub) {
        document.querySelectorAll('.train-sub-panel').forEach(p => p.classList.add('hidden'));
        const activePanel = document.getElementById('train-sub-' + sub);
        if (activePanel) activePanel.classList.remove('hidden');

        document.querySelectorAll('.train-sub-btn').forEach(b => {
            const active = b.dataset.sub === sub;
            b.classList.toggle('btn-primary', active);
            b.classList.toggle('theme-subtle', !active);
        });

        if (sub === 'ostracon') {
            setTimeout(resizeOstraconCanvas, 30);
        }
    }

    // ==================== 3. FLASHCARDS ====================
    function initFlashcards() {
        const sel = document.getElementById('fcDeckSelect');
        Object.keys(FLASHCARD_DECKS).forEach(key => {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = FLASHCARD_DECKS[key].title;
            sel.appendChild(opt);
        });

        sel.addEventListener('change', () => loadDeck(sel.value));
        document.getElementById('fcCardBox').addEventListener('click', flipCard);
        document.getElementById('fcFlipBtn').addEventListener('click', flipCard);
        document.getElementById('fcPrevBtn').addEventListener('click', () => {
            cardIndex = (cardIndex - 1 + deckCards.length) % deckCards.length;
            cardFlipped = false;
            renderFlashcard();
        });
        document.getElementById('fcNextBtn').addEventListener('click', () => {
            cardIndex = (cardIndex + 1) % deckCards.length;
            cardFlipped = false;
            renderFlashcard();
        });
        document.getElementById('fcShuffleBtn').addEventListener('click', () => {
            for (let i = deckCards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [deckCards[i], deckCards[j]] = [deckCards[j], deckCards[i]];
            }
            cardIndex = 0;
            cardFlipped = false;
            renderFlashcard();
        });
        document.getElementById('fcMasterBtn').addEventListener('click', () => {
            const c = deckCards[cardIndex];
            if (!c) return;
            const id = currentDeckKey + ':' + c.tr;
            if (masteredKeys.has(id)) masteredKeys.delete(id);
            else masteredKeys.add(id);
            renderFlashcard();
        });

        loadDeck('faulkner');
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
        const box = document.getElementById('fcCardBox');
        const counter = document.getElementById('fcCounter');
        const masterBtn = document.getElementById('fcMasterBtn');
        const card = deckCards[cardIndex];
        if (!box || !card) return;

        const id = currentDeckKey + ':' + card.tr;
        const isMastered = masteredKeys.has(id);
        counter.textContent = `${cardIndex + 1} / ${deckCards.length} • ${masteredKeys.size} fixados`;
        masterBtn.textContent = isMastered ? '↩️ Rever depois' : '✅ Já fixei';

        if (!cardFlipped) {
            box.innerHTML = `
                <span class="px-3 py-1 rounded-full text-[11px] font-extrabold"
                      style="background-color: var(--lapis-soft); color: var(--lapis);">${esc(card.tag)}</span>
                <div class="hiero text-6xl sm:text-7xl text-lapis my-2">${esc(card.g)}</div>
                <div class="text-xs font-bold text-muted">Toque no cartão para revelar a leitura e a dica do Nemes</div>
                ${isMastered ? '<span class="text-xs font-extrabold" style="color: var(--success);">✅ Marcado como fixado</span>' : ''}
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

    // ==================== 4. PRANCHETA DE ÓSTRACO ====================
    let canvasEl, ctx, isDrawing = false;

    function initOstracon() {
        const picker = document.getElementById('ostraconPicker');
        canvasEl = document.getElementById('ostraconCanvas');
        if (!picker || !canvasEl) return;
        ctx = canvasEl.getContext('2d');

        OSTRACON_GLYPHS.forEach((item, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ostracon-pick p-2 rounded-xl theme-subtle hover:scale-105 transition cursor-pointer text-center';
            b.innerHTML = `<div class="hiero text-3xl text-lapis">${esc(item.g)}</div><div class="text-[10px] font-bold text-muted truncate">${esc(item.tr)}</div>`;
            b.addEventListener('click', () => selectOstraconGlyph(idx));
            picker.appendChild(b);
        });

        document.getElementById('inkBlackBtn').addEventListener('click', () => {
            inkColor = '#1F242B';
            document.getElementById('inkBlackBtn').classList.add('btn-primary');
            document.getElementById('inkBlackBtn').classList.remove('theme-subtle');
            document.getElementById('inkRedBtn').classList.remove('btn-primary');
            document.getElementById('inkRedBtn').classList.add('theme-subtle');
        });
        document.getElementById('inkRedBtn').addEventListener('click', () => {
            inkColor = '#B91C1C';
            document.getElementById('inkRedBtn').classList.add('btn-primary');
            document.getElementById('inkRedBtn').classList.remove('theme-subtle');
            document.getElementById('inkBlackBtn').classList.remove('btn-primary');
            document.getElementById('inkBlackBtn').classList.add('theme-subtle');
        });
        document.getElementById('toggleGuideBtn').addEventListener('click', (e) => {
            showOstraconGuide = !showOstraconGuide;
            document.getElementById('ostraconWatermark').style.opacity = showOstraconGuide ? '1' : '0';
            e.target.textContent = showOstraconGuide ? '👁️ Guia: ON' : '🙈 Guia: OFF';
        });
        document.getElementById('clearCanvasBtn').addEventListener('click', clearOstracon);
        document.getElementById('brushSizeRange').addEventListener('input', (e) => {
            brushSize = Number(e.target.value);
            document.getElementById('brushSizeVal').textContent = brushSize + 'px';
        });

        const getPos = (e) => {
            const rect = canvasEl.getBoundingClientRect();
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };

        canvasEl.addEventListener('pointerdown', (e) => {
            isDrawing = true;
            canvasEl.setPointerCapture(e.pointerId);
            const p = getPos(e);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.strokeStyle = inkColor;
            ctx.lineWidth = brushSize;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
        });

        canvasEl.addEventListener('pointermove', (e) => {
            if (!isDrawing) return;
            const p = getPos(e);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
        });

        canvasEl.addEventListener('pointerup', () => { isDrawing = false; });
        canvasEl.addEventListener('pointercancel', () => { isDrawing = false; });
        window.addEventListener('resize', resizeOstraconCanvas);

        selectOstraconGlyph(0);
    }

    function resizeOstraconCanvas() {
        if (!canvasEl) return;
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
        activeOstraconIdx = idx;
        const item = OSTRACON_GLYPHS[idx];
        document.getElementById('ostraconWatermark').textContent = item.g;
        document.getElementById('ostraconTitle').textContent = `${item.name} — ${item.tr}`;
        clearOstracon();
    }

    // ==================== 5. LEITOR — CONTO DOS DOIS IRMÃOS ====================
    function initTwoBrothers() {
        const btnsWrap = document.getElementById('papiroChapterBtns');
        if (!btnsWrap) return;

        TWO_BROTHERS_CHAPTERS.forEach((ch, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'papiro-ch-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition';
            b.textContent = `Cap. ${idx + 1}`;
            b.addEventListener('click', () => renderTwoBrothersChapter(idx));
            btnsWrap.appendChild(b);
        });

        renderTwoBrothersChapter(0);
    }

    function renderTwoBrothersChapter(idx) {
        activeChapterIdx = idx;
        const ch = TWO_BROTHERS_CHAPTERS[idx];
        document.getElementById('papiroIntro').textContent = ch.intro;
        document.getElementById('papiroRef').textContent = `${ch.title} • ${ch.ref}`;

        document.querySelectorAll('.papiro-ch-btn').forEach((b, i) => {
            b.classList.toggle('btn-primary', i === idx);
            b.classList.toggle('theme-subtle', i !== idx);
        });

        const wrap = document.getElementById('papiroWordsWrap');
        wrap.innerHTML = '';
        ch.words.forEach((w, wIdx) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'theme-card px-3.5 py-2.5 rounded-2xl text-center cursor-pointer transition hover:scale-105';
            if (w.rubric) chip.style.borderColor = '#DC2626';
            chip.innerHTML = `
                <div class="hiero text-3xl" style="color: ${w.rubric ? '#DC2626' : 'var(--lapis)'};">${esc(w.g)}</div>
                <div class="text-[11px] font-extrabold mt-1" style="color: ${w.rubric ? '#DC2626' : 'var(--gold)'};">${esc(w.tr)}</div>
            `;
            chip.addEventListener('click', () => inspectPapiroWord(w));
            wrap.appendChild(chip);
            if (wIdx === 0) inspectPapiroWord(w);
        });
    }

    function inspectPapiroWord(w) {
        const box = document.getElementById('papiroInspector');
        box.innerHTML = `
            <div class="flex flex-wrap items-center gap-3">
                <span class="hiero text-4xl" style="color: ${w.rubric ? '#DC2626' : 'var(--lapis)'};">${esc(w.g)}</span>
                <div>
                    <div class="text-sm font-extrabold">${esc(w.pt)} <span class="text-gold">(${esc(w.tr)})</span></div>
                    <div class="text-xs text-muted">Paralelo em Copta: <strong>${esc(w.coptic)}</strong> ${w.rubric ? '• <span style="color:#DC2626;font-weight:700;">Tinta Vermelha (Rubrica)</span>' : ''}</div>
                </div>
            </div>
            <p class="text-xs text-muted leading-relaxed pt-1">💬 <strong>Nota do Escriba:</strong> ${esc(w.note)}</p>
        `;
    }

    // ==================== 6. LABORATÓRIO: DATAS, COPTA & CARTUCHOS ====================
    function initLab() {
        // Datas regnais
        ['dateYearInput', 'dateMonthInput', 'dateSeasonInput', 'dateDayInput'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('input', updateRegnalDate);
            if (el) el.addEventListener('change', updateRegnalDate);
        });
        updateRegnalDate();

        // Ponte Copta
        const copticGrid = document.getElementById('copticBridgeGrid');
        if (copticGrid) {
            copticGrid.innerHTML = COPTIC_BRIDGE.map(item => `
                <div class="p-3 rounded-xl theme-subtle text-center space-y-1" title="${esc(item.note)}">
                    <div class="hiero text-3xl text-lapis">${esc(item.hiero)}</div>
                    <div class="text-[10px] font-bold text-muted">↓</div>
                    <div class="text-2xl font-extrabold text-gold">${esc(item.coptic)}</div>
                    <div class="text-[11px] font-extrabold">${esc(item.name)}</div>
                    <div class="text-[10px] text-muted">/${esc(item.sound)}/</div>
                </div>
            `).join('');
        }

        // Cartuchos de Salt (1825)
        const saltBtns = document.getElementById('saltCartoucheBtns');
        if (saltBtns) {
            SALT_CARTOUCHES.forEach((c, idx) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'salt-btn px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition';
                b.textContent = c.name.split(' (')[0];
                b.addEventListener('click', () => renderSaltCartouche(idx));
                saltBtns.appendChild(b);
            });
            renderSaltCartouche(0);
        }
    }

    function numberToHiero(n) {
        const tens = Math.floor(n / 10);
        const ones = n % 10;
        return '𓎆'.repeat(tens) + '𓏤'.repeat(ones);
    }

    function updateRegnalDate() {
        const y = Math.max(1, Math.min(67, Number(document.getElementById('dateYearInput').value) || 1));
        const m = Number(document.getElementById('dateMonthInput').value) || 1;
        const seasonKey = document.getElementById('dateSeasonInput').value;
        const d = Math.max(1, Math.min(30, Number(document.getElementById('dateDayInput').value) || 1));

        const seasons = {
            akhet: { g: '𓆷𓐍𓏏', tr: 'ꜣḫt', pt: 'Inundação (Akhet)' },
            peret: { g: '𓉐𓂋𓏏', tr: 'prt', pt: 'Inverno / Emergência (Peret)' },
            shemu: { g: '𓈙𓅓𓅱', tr: 'šmw', pt: 'Verão / Colheita (Shemu)' }
        };
        const s = seasons[seasonKey] || seasons.peret;
        const dayHiero = d === 30 ? '𓂝𓂋𓈎𓇳' : `𓇳${numberToHiero(d)}`;
        const dayTr = d === 30 ? 'ꜥrqy (último dia)' : `sw ${d}`;
        const dayPt = d === 30 ? '30º dia (ꜥrqy — último dia do mês)' : `dia ${d}`;

        document.getElementById('dateHieroOut').textContent = `𓆳𓊗${numberToHiero(y)}  𓇹${'𓏤'.repeat(m)} ${s.g}  ${dayHiero}`;
        document.getElementById('dateTranslitOut').textContent = `ḥꜣt-sp ${y}, ꜣbd ${m} ${s.tr}, ${dayTr}`;
        document.getElementById('datePtOut').textContent = `Ano de Reinado ${y}, ${m}º mês da estação de ${s.pt}, ${dayPt}.`;
    }

    function renderSaltCartouche(idx) {
        activeSaltIdx = idx;
        const c = SALT_CARTOUCHES[idx];
        document.querySelectorAll('.salt-btn').forEach((b, i) => {
            b.classList.toggle('btn-primary', i === idx);
            b.classList.toggle('theme-subtle', i !== idx);
        });

        document.getElementById('saltCartoucheView').innerHTML = `
            <div class="flex flex-col items-center gap-2 text-center">
                <div class="text-xs font-bold text-muted">${esc(c.titlePrefix)}</div>
                <div class="cartouche-frame inline-flex items-center justify-center">
                    <span class="hiero text-3xl sm:text-4xl text-lapis">${esc(c.glyphs)}</span>
                </div>
                <div class="text-base font-extrabold text-gold mt-1">${esc(c.name)}</div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div class="p-3.5 rounded-xl theme-card text-xs leading-relaxed">
                    <div class="font-extrabold text-lapis mb-1">📜 Na obra de Henry Salt (1825)</div>
                    <p class="text-muted">${esc(c.saltNote)}</p>
                </div>
                <div class="p-3.5 rounded-xl theme-card text-xs leading-relaxed">
                    <div class="font-extrabold text-gold mb-1">🔎 Visão Atual da Egiptologia</div>
                    <p class="text-muted">${esc(c.modernNote)}</p>
                </div>
            </div>
        `;
    }

    // Inicialização segura
    function boot() {
        setupLevelSessions();
        setupTrainingTab();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
