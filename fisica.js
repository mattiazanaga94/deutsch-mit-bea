// ===== Fisica (esame orale in italiano): «Elementi di base della fisica per la sua didattica», prof. Federico Corni, unibz =====
// Fonte unica: slide delle lezioni 1-6 (PDF del 29/09, 06/10 e 13/10/2026). Nessun contenuto esterno. Solo italiano (mono: true in subject.js).
// I PDF passano dalla slide 16 alla 24: le slide 17-23 non ci sono.
// Lezioni 1-2 (chiave 1) e 3-4 (chiave 3) sono unite come nei PDF; 5 e 6 sono separate (slide 65: «nella lezione precedente…»).
// Lezioni 7-12 in fisica-l7.js. Nuova lezione n: nuovo file fisica-lN.js che aggiunge FIS_LESSONS[n], FIS_SUM[n], FIS_AUDIO[n] e fa push sugli elenchi con L: n; poi index.html e sw.js.
const FIS_LESSONS = {
  1: { n: "Lezioni 1-2", d: "Il corso, l'esame, lo scopo, la fisica primaria, le esperienze del Vento" },
  3: { n: "Lezioni 3-4", d: "Mito e scienza, che cosa sono le Forze della Natura, le tre categorie" },
  5: { n: "Lezione 5", d: "Origine delle Forze della Natura, polarità, intensità, estensione, potenza" },
  6: { n: "Lezione 6", d: "Forze della Natura fluid-like, la storia del freddo, dalla pioggia all'acqua" }
};

// [termine, "", definizione, lezione]
const FIS_VOC = [
  ["fisica primaria", "", "La didattica della fisica che il corso sviluppa: precoce, perché rivolta ai bambini, e fondamentale, perché riguarda i concetti alla radice del pensiero", 1],
  ["PPSE", "", "La sigla di Primary Physical Science Education, la didattica della fisica primaria", 1],
  ["precoce", "", "Primo significato di «primario»: educazione rivolta ai bambini nel periodo in cui costruiscono la loro comprensione primaria del mondo", 1],
  ["fondamentale", "", "Secondo significato di «primario»: comprensione dei concetti che costituiscono le radici del pensiero, anche di quello scientifico", 1],
  ["concetti primari", "", "I concetti che costituiscono le radici del pensiero, anche di quello scientifico", 1],
  ["pre-scientifico", "", "Aggettivo che descrive l'approccio del corso all'incontro di un bambino con la natura fisica", 1],
  ["strumenti cognitivi", "", "Ciò che gli esseri umani, specialmente i bambini, usano per capire e affrontare la natura fisica", 1],
  ["mimesi", "", "Esprimere un'esperienza con il corpo, come in una cultura pre-linguistica", 1],

  ["mito", "", "Comprensione fondamentale e immediata del mondo che ci circonda, espressa con il linguaggio orale e rivestita di immagini", 3],
  ["Forze della Natura", "", "Il modo in cui percepiamo i processi in natura; le comprendiamo con l'immaginazione e le raccontiamo in modo narrativo", 3],
  ["Forza", "", "Categoria generale dell'esperienza umana: può essere sociale, psicologica, culturale o naturale", 3],
  ["fisica macroscopica", "", "La scienza moderna delle Forze della Natura", 3],
  ["processo", "", "Il tipo di Forze della Natura primarie a cui appartengono vento, pioggia, tempesta, fuoco, valanghe e inondazioni", 3],
  ["fluid-like", "", "Il tipo di Forze della Natura primarie a cui appartengono acqua, cibo, caldo e freddo, aria", 3],
  ["forze fondamentali", "", "Le Forze della Natura che si possono «vedere dietro» quelle primarie, classificate nella fisica del continuo", 3],
  ["Kieran Egan", "", "Autore del modello educativo della mente che si sviluppa per fasi: somatica, mitica, romantica, filosofica e ironica", 3],
  ["embodied", "", "Parola inglese per «incarnata»: l'esperienza come interazione di un organismo con la natura, con altri organismi e con artefatti culturali", 3],
  ["analogia", "", "Si crea metaforizzando esperienze diverse con le stesse immagini", 3],
  ["Teatro delle Forze della Natura", "", "Uso del corpo per sentire ciò che i sistemi fisici potrebbero «sentire» quando vengono sottoposti a processi", 3],

  ["polarità", "", "Coppia di opposti dell'esperienza, come chiaro e scuro, caldo e freddo, bagnato e secco, alto e basso", 5],
  ["tensione", "", "Differenza di intensità", 5],
  ["intensità", "", "Aspetto delle Forze della Natura percepito più direttamente dai nostri sensi", 5],
  ["estensione", "", "Aspetto che riguarda la dimensione di una Forza della Natura, cioè quanto è «grande»", 5],
  ["potenza", "", "Capacità di causare di una Forza della Natura; dipende dall'intensità e dall'estensione", 5],
  ["schema della scala", "", "Schema che cattura in modo astratto l'esperienza dell'intensità", 5],
  ["scala verticale", "", "Si ottiene combinando lo schema della scala con quello della verticalità; serve a classificare i gradi di intensità", 5],
  ["scala di Beaufort", "", "Classifica il vento in gradi da 0 (calma) a 12 (uragano), secondo la velocità e gli effetti a terra e in mare", 5],
  ["cascata", "", "Archetipo delle Forze della Natura", 5],
  ["muovere", "", "Nel senso della filosofia antica: cambiare o far cambiare qualcos'altro", 5],
  ["catena di processi", "", "Si forma quando le Forze della Natura interagiscono e un processo ne causa un altro", 5],
  ["Shu", "", "Nella mitologia egizia è il Vento che separa la Terra dal Cielo; è rappresentato da una piuma", 5],
  ["Geb", "", "Nella mitologia egizia è la Terra, raffigurata sdraiata", 5],
  ["Nut", "", "Nella mitologia egizia è il Cielo, raffigurato inarcato", 5],

  ["quantità", "", "Aspetto fluid-like di una Forza della Natura: si raccoglie, si distribuisce, fluisce, entra ed esce", 6],
  ["acqua", "", "Archetipo di sostanza fluid-like; è ciò che la mente «vede» dietro alla pioggia", 6],
  ["schemi spaziali", "", "Schemi da cui la mente passa a quelli di oggetto o di sostanza, e viceversa", 6],
  ["schema di sostanza", "", "Schema mentale che usiamo per l'acqua vista dietro alla pioggia", 6],
  ["elettricità", "", "Sostanza fluida che sta dietro all'attività del fulmine", 6],
  ["calore e freddo", "", "Sostanze fluide che stanno dietro all'attività di fuoco e ghiaccio", 6],
  ["aria in movimento", "", "Sostanza fluida che sta dietro all'attività del vento", 6]
];

// {risposta|alternativa}
const FIS_CLOZE = [
  { L: 1, t: "Scopo", s: "Lo scopo del corso è scoprire come l'{esperienza} e il {linguaggio} ci consentono di comprendere la realtà." },
  { L: 1, t: "Scopo", s: "In altre parole: diventare {creatori} e {narratori} confidenti di storie di Forze della Natura." },
  { L: 1, t: "Fisica primaria", s: "Il termine primario ha un duplice significato: {precoce} e {fondamentale}." },
  { L: 1, t: "Fisica primaria", s: "Precoce: un'educazione rivolta ai {bambini} nel periodo in cui costruiscono la loro comprensione primaria del {mondo}." },
  { L: 1, t: "Fisica primaria", s: "I concetti primari sono quelli che costituiscono le {radici} del pensiero, anche di quello {scientifico}." },
  { L: 1, t: "Fisica primaria", s: "Questi elementi di comprensione sono importanti non solo per i bambini, ma per {tutti}, a qualsiasi {età}." },
  { L: 1, t: "Idee di base", s: "Il corso lavora su un approccio {pre-scientifico|prescientifico} dell'incontro di un bambino con la natura fisica." },
  { L: 1, t: "Idee di base", s: "Gli esseri umani, specialmente i bambini, usano strumenti {cognitivi} per capire e affrontare la natura fisica." },
  { L: 1, t: "Idee di base", s: "Usiamo un approccio al linguaggio {naturale} per affrontare la nostra esperienza della natura fisica." },
  { L: 1, t: "Cominciamo da noi stessi", s: "Ciascuno scrive su un post-it le {emozioni} che prova facendo esperienza fisica del {Vento}." },
  { L: 1, t: "Cominciamo da noi stessi", s: "Con la {mimesi} esprimiamo l'esperienza fisica del Vento con il {corpo}." },

  { L: 3, t: "Il mito", s: "Il mito riguarda la comprensione {fondamentale} e {immediata} del mondo che ci circonda." },
  { L: 3, t: "Il mito", s: "Il mito è espresso attraverso il linguaggio {orale} ed è rivestito di {immagini}." },
  { L: 3, t: "Il mito", s: "Il mito fornisce la conoscenza necessaria per convivere con la {natura} e con gli altri esseri umani in una società pre-{alfabetizzata}." },
  { L: 3, t: "Mito e scienza", s: "Il mito e la scienza hanno come oggetto gli stessi {fenomeni}, ma le {procedure} e gli obiettivi sono diversi." },
  { L: 3, t: "Forze della Natura", s: "Percepiamo i {processi} in natura come Forze della Natura." },
  { L: 3, t: "Forze della Natura", s: "Noi comprendiamo le Forze della Natura attraverso il potere della nostra {immaginazione}." },
  { L: 3, t: "Forze della Natura", s: "Le Forze della Natura sono comprese e rappresentate in modo {narrativo}: possiamo raccontare storie di loro e delle loro {interazioni}." },
  { L: 3, t: "Forze della Natura", s: "La Forza è una categoria generale dell'{esperienza} umana: ci sono Forze sociali, psicologiche, {culturali} e naturali." },
  { L: 3, t: "Forze della Natura", s: "La moderna fisica {macroscopica} è una scienza delle Forze della Natura." },
  { L: 3, t: "Forze della Natura", s: "Con il termine «forza» non intendiamo quello che si intende di solito in fisica, in particolare nella {meccanica}." },
  { L: 3, t: "Obiettivi", s: "I bambini piccoli possono {sperimentare} le Forze della Natura, imparare a {parlare} bene di queste esperienze e raccontare storie." },
  { L: 3, t: "Categorie", s: "Vento, pioggia, tempesta e fuoco sono Forze primarie di tipo {processo}." },
  { L: 3, t: "Categorie", s: "Acqua, cibo, caldo e freddo, aria sono Forze primarie di tipo {fluid-like|fluidlike}." },
  { L: 3, t: "Categorie", s: "Le Forze fondamentali possono essere «viste» {dietro} quelle primarie e sono classificate nella fisica del {continuo}." },
  { L: 3, t: "Di cosa parleremo", s: "Il concetto di {energia} si crea a partire dalla nozione di {potenza} di una Forza della Natura." },
  { L: 3, t: "Di cosa parleremo", s: "Nel modello di Kieran Egan le fasi sono: comprensione {somatica}, {mitica}, romantica, filosofica e ironica." },

  { L: 5, t: "Le Forze fondamentali", s: "Le Forze fondamentali in fisica sono: fluidi, {calore}, elettricità e {magnetismo}, sostanze chimiche, {gravità}, moto lineare e moto rotatorio." },
  { L: 5, t: "La storia di Inpu", s: "All'inizio non esisteva nulla: tutto era {uguale}. Non c'erano due cose {separate}." },
  { L: 5, t: "La storia di Inpu", s: "Le prime due cose create furono il {cielo} e la {terra}." },
  { L: 5, t: "Mitologia egizia", s: "Shu, il {Vento}, separa la Terra, {Geb}, dal Cielo, {Nut}." },
  { L: 5, t: "Polarità", s: "Alla polarità caldo e freddo è associata la forza {calore}; a chiaro e scuro la {luce}." },
  { L: 5, t: "Polarità", s: "Alla polarità veloce e lento è associato il {movimento|moto}; ad alto e basso sono associati i {fluidi}." },
  { L: 5, t: "Analisi della storia", s: "La pioggia è importante perché è {potente}: provoca {conseguenze} su altro." },
  { L: 5, t: "Analisi della storia", s: "La potenza della pioggia dipende dalla sua {intensità} e dalla sua {estensione}." },
  { L: 5, t: "Schemi principali", s: "L'intensità è l'aspetto che viene percepito più direttamente dai nostri {sensi}." },
  { L: 5, t: "Schemi principali", s: "Quando lo schema della {scala} è combinato con lo schema della {verticalità}, otteniamo una scala verticale." },
  { L: 5, t: "Schemi principali", s: "L'esperienza della {tensione} è l'esperienza di una {differenza} di intensità." },
  { L: 5, t: "Schemi principali", s: "La {cascata} è l'archetipo delle Forze della Natura." },
  { L: 5, t: "Potenza", s: "Se il vento è più {intenso} o più {esteso}, può «muovere» di più." },
  { L: 5, t: "Potenza", s: "Nel senso della filosofia antica, muovere vuol dire {cambiare} o far cambiare qualcos'altro." },
  { L: 5, t: "Causa e potere", s: "L'aspetto della potenza è il risultato della nostra esperienza di {causalità}: un processo sembra guidare altri {processi}." },
  { L: 5, t: "Causa e potere", s: "Attraverso le loro {interazioni} le Forze della Natura formano intere {catene} di processi." },

  { L: 6, t: "Categorie", s: "In questa lezione parliamo delle Forze primarie con aspetto di {quantità} fluid-like, cominciando dall'{acqua}." },
  { L: 6, t: "Storia invernale", s: "Sull'altopiano il freddo doveva distribuirsi in uno strato {sottile}, cosicché non c'era così tanto {freddo} lassù." },
  { L: 6, t: "Storia invernale", s: "La neve sull'altopiano non era così {fredda}, ma era {tanta}." },
  { L: 6, t: "Storia invernale", s: "Il freddo riusciva a {fluire} nella valle e poteva {raccogliersi} laggiù." },
  { L: 6, t: "Storia invernale", s: "Si raccoglieva sempre più freddo a Little Hollow e la {temperatura} si {abbassava} sempre di più." },
  { L: 6, t: "Storia invernale", s: "Il freddo riusciva a infilarsi attraverso le piccole {fessure} fra le pareti e le finestre." },
  { L: 6, t: "Storia invernale", s: "Il {calore} prodotto dai caminetti doveva {bilanciare} il freddo." },
  { L: 6, t: "Storia invernale", s: "Il freddo penetrava nella neve e la faceva diventare più {dura} e più difficile da {manipolare}." },
  { L: 6, t: "Origine", s: "La nostra mente è molto {flessibile} nell'assumere prospettive o punti di vista diversi." },
  { L: 6, t: "Origine", s: "La mente passa dall'uso di schemi {spaziali} all'adozione di schemi di {oggetto} o di {sostanza}, e viceversa." },
  { L: 6, t: "Origine", s: "Percepiamo la pioggia e subito «vediamo» {dietro} alla pioggia l'{acqua}." },
  { L: 6, t: "Attività e sostanze", s: "Dietro al fulmine vediamo l'{elettricità}, dietro al vento l'{aria} in movimento." }
];

// La prima opzione è quella giusta
const FIS_QUIZ = [
  { L: 1, q: "Qual è lo scopo del corso?", o: ["Scoprire come esperienza e linguaggio ci fanno comprendere la realtà", "Ripassare le nostre conoscenze di fisica della scuola", "Imparare le formule della meccanica"] },
  { L: 1, q: "Che cosa vuol dire «primario» nel senso di precoce?", o: ["Rivolto ai bambini mentre costruiscono la prima comprensione del mondo", "Insegnato prima delle altre materie scolastiche", "Più semplice della fisica vera"] },
  { L: 1, q: "Che cosa vuol dire «primario» nel senso di fondamentale?", o: ["Riguarda i concetti alla radice del pensiero, anche scientifico", "Riguarda solo la scuola primaria", "Riguarda le leggi fondamentali della meccanica"] },
  { L: 1, q: "Per chi sono importanti gli elementi di comprensione primaria?", o: ["Per tutti, a qualsiasi età", "Solo per i bambini", "Solo per gli insegnanti"] },
  { L: 1, q: "Come viene definito l'approccio all'incontro del bambino con la natura?", o: ["Pre-scientifico", "Matematico", "Tecnologico"] },
  { L: 1, q: "Che cosa vogliamo diventare?", o: ["Creatori e narratori confidenti di storie di Forze della Natura", "Esperti di meteorologia", "Autori di manuali di laboratorio"] },
  { L: 1, q: "Da che cosa si parte per comprendere il Vento?", o: ["Dalle emozioni provate facendone esperienza fisica", "Dalla misura della velocità in nodi", "Dalla definizione scientifica di vento"] },
  { L: 1, q: "Che cosa si chiede di fare con la mimesi?", o: ["Esprimere col corpo l'esperienza fisica del Vento", "Scrivere una storia sul Vento", "Disegnare il Vento su un cartellone"] },
  { L: 1, q: "Quanto vale la prima parte dell'orale di fisica, quella individuale?", o: ["5,5 punti", "3 punti", "14 punti"] },

  { L: 3, q: "Come viene espresso il mito?", o: ["Con il linguaggio orale, rivestito di immagini", "Con testi scritti e formule", "Solo con il disegno"] },
  { L: 3, q: "Che cosa hanno in comune mito e scienza?", o: ["Gli stessi fenomeni come oggetto", "Le stesse procedure", "Gli stessi obiettivi"] },
  { L: 3, q: "In che cosa differiscono mito e scienza?", o: ["Nelle procedure e negli obiettivi", "Nei fenomeni di cui si occupano", "In nulla"] },
  { L: 3, q: "Attraverso che cosa comprendiamo le Forze della Natura?", o: ["Il potere della nostra immaginazione", "La misura delle grandezze", "Le leggi della meccanica"] },
  { L: 3, q: "Che cos'è la Forza in questo corso?", o: ["Una categoria generale dell'esperienza umana", "Il prodotto di due grandezze della meccanica", "Un fenomeno solo naturale"] },
  { L: 3, q: "Quale di queste è una forza sociale o psicologica?", o: ["La giustizia", "Il fulmine", "Il suolo"] },
  { L: 3, q: "Quali sono Forze primarie di tipo processo?", o: ["Vento, pioggia, fuoco", "Acqua, cibo, aria", "Gravità, moto, calore"] },
  { L: 3, q: "Quali sono Forze primarie di tipo fluid-like?", o: ["Acqua, cibo, caldo e freddo", "Tempesta, valanghe, inondazioni", "Giustizia, rabbia, amore"] },
  { L: 3, q: "Dove si «vedono» le Forze fondamentali?", o: ["Dietro quelle primarie", "Prima di quelle primarie", "Solo in laboratorio"] },
  { L: 3, q: "Di che cosa è una scienza la moderna fisica macroscopica?", o: ["Delle Forze della Natura", "Dei miti antichi", "Delle emozioni"] },
  { L: 3, q: "Da quale nozione si crea il concetto di energia?", o: ["Dalla potenza di una Forza della Natura", "Dalla mimesi", "Dal linguaggio orale"] },
  { L: 3, q: "Qual è l'ordine delle fasi di comprensione di Egan?", o: ["Somatica, mitica, romantica, filosofica, ironica", "Mitica, somatica, ironica, romantica, filosofica", "Romantica, mitica, somatica, filosofica, ironica"] },

  { L: 5, q: "Quale di queste è una Forza fondamentale in fisica?", o: ["Elettricità e magnetismo", "Il vento", "La tempesta"] },
  { L: 5, q: "Com'era il mondo all'inizio, nella storia raccontata a Inpu?", o: ["Tutto era uguale, senza due cose separate", "C'erano solo il giorno e la notte", "C'era solo il Vento"] },
  { L: 5, q: "Quando nascono alto e basso, nella storia?", o: ["Quando il cielo si inarca sulla terra", "Quando Inpu guarisce", "Quando arriva la pioggia"] },
  { L: 5, q: "Chi è Shu?", o: ["Il Vento, che separa la Terra dal Cielo", "La Terra, sdraiata", "Il Cielo, inarcato"] },
  { L: 5, q: "Quale forza è associata alla polarità bagnato e secco?", o: ["L'acqua", "La luce", "Il movimento"] },
  { L: 5, q: "Perché la pioggia è tema di una storia?", o: ["Perché è potente: provoca conseguenze su altro", "Perché piace ai bambini", "Perché è rara"] },
  { L: 5, q: "Da che cosa dipende la potenza della pioggia?", o: ["Dall'intensità e dall'estensione", "Dalla temperatura e dalla nebbia", "Dalla durata e dal colore"] },
  { L: 5, q: "«Prima dolcemente, poi sempre più forte»: quale aspetto descrive?", o: ["L'intensità", "L'estensione", "La polarità"] },
  { L: 5, q: "«Già vedevano la pioggia cadere su gran parte della valle»: quale aspetto descrive?", o: ["L'estensione", "L'intensità", "La tensione"] },
  { L: 5, q: "Quale aspetto percepiamo più direttamente con i sensi?", o: ["L'intensità", "L'estensione", "La potenza"] },
  { L: 5, q: "Che cos'è la tensione?", o: ["Una differenza di intensità", "Una grande estensione", "Una catena di processi"] },
  { L: 5, q: "Quale scala classifica i gradi di intensità del vento?", o: ["La scala di Beaufort", "La scala verticale di Egan", "La scala di Little Hollow"] },
  { L: 5, q: "Quale grado Beaufort ha l'uragano?", o: ["12", "8", "10"] },
  { L: 5, q: "Qual è l'archetipo delle Forze della Natura?", o: ["La cascata", "Il fuoco", "Il fulmine"] },
  { L: 5, q: "Che cosa vuol dire «muovere» nel senso della filosofia antica?", o: ["Far cambiare qualcos'altro", "Spostare un oggetto nello spazio", "Spingere con forza"] },
  { L: 5, q: "Da quale esperienza nasce l'aspetto della potenza?", o: ["Dall'esperienza di causalità", "Dall'esperienza di verticalità", "Dall'esperienza del sonno"] },

  { L: 6, q: "Che cosa è l'archetipo di sostanza fluid-like?", o: ["L'acqua", "Il fuoco", "Il vento"] },
  { L: 6, q: "Perché sull'altopiano non c'era così tanto freddo?", o: ["Doveva distribuirsi in uno strato sottile su un'area grande", "Non nevicava mai", "C'erano molti caminetti"] },
  { L: 6, q: "«Riusciva a fluire nella valle»: quale aspetto del freddo descrive?", o: ["La quantità, fluid-like", "L'intensità", "La polarità"] },
  { L: 6, q: "«La temperatura si abbassava sempre di più»: quale aspetto descrive?", o: ["L'intensità", "La quantità", "L'estensione dell'altopiano"] },
  { L: 6, q: "Perché il sole non raggiungeva facilmente la città?", o: ["Per la nebbia che si raccoglieva su Little Hollow", "Per le case troppo alte", "Per la pioggia continua"] },
  { L: 6, q: "Che cosa mostra il potere del freddo nella storia?", o: ["Rende la neve più dura e difficile da manipolare", "La città è in una piccola valle", "Dall'altipiano scendono dei ruscelli"] },
  { L: 6, q: "Che cosa contrasta il freddo nelle case?", o: ["Il calore dei caminetti, che lo bilancia", "La nebbia", "La neve sui tetti"] },
  { L: 6, q: "Che cosa spinge il freddo fuori dalla valle?", o: ["Il tepore dell'inizio della primavera", "Il vento dell'altopiano", "Il torrente"] },
  { L: 6, q: "Da quali schemi a quali schemi passa la mente?", o: ["Da quelli spaziali a quelli di oggetto o sostanza, e viceversa", "Da quelli di oggetto a quelli musicali", "Da quelli scientifici a quelli mitici"] },
  { L: 6, q: "Che cosa «vediamo» dietro alla pioggia?", o: ["L'acqua", "L'elettricità", "Il calore"] },
  { L: 6, q: "Quale sostanza sta dietro al fulmine?", o: ["L'elettricità", "L'aria in movimento", "Il freddo"] },
  { L: 6, q: "Ci accorgiamo quando la mente cambia prospettiva?", o: ["No, succede e basta", "Sì, serve molto esercizio", "Solo se abbiamo studiato fisica"] }
];

// a: scaletta · d: risposta completa da dire a voce · r: collegamento ad altri temi (per salire a 4-5 punti)
const FIS_ORAL = [
  { L: 1, q: "Qual è lo scopo del corso?",
    a: ["Scoprire come l'esperienza e il linguaggio ci fanno comprendere la realtà.", "Non contano le pre-conoscenze di fisica.", "Diventare creatori e narratori confidenti di storie di Forze della Natura."],
    d: "Lo scopo del corso è scoprire come l'esperienza e il linguaggio ci consentono di comprendere la realtà. Non si parte quindi dalle nostre pre-conoscenze di fisica, ma da ciò che viviamo e da come lo raccontiamo. Detto in altre parole, l'obiettivo è diventare creatori e narratori confidenti di storie di Forze della Natura.",
    r: "Il legame tra esperienza e racconto torna in tutto il corso: le Forze della Natura si comprendono in modo narrativo, come nelle storie della pioggia e del freddo." },
  { L: 1, q: "Che cosa si intende per didattica della fisica primaria?",
    a: ["In inglese: Primary Physical Science Education, PPSE.", "Primario come precoce: rivolto ai bambini che costruiscono la prima comprensione del mondo.", "Primario come fondamentale: i concetti alla radice del pensiero, anche scientifico.", "È importante per tutti, a qualsiasi età."],
    d: "La didattica della fisica primaria, in inglese Primary Physical Science Education, usa il termine primario con un duplice significato. Il primo è precoce: è un'educazione rivolta ai bambini nel periodo in cui costruiscono la loro comprensione primaria del mondo. Il secondo è fondamentale: riguarda i concetti primari, cioè quelli che costituiscono le radici del pensiero, anche di quello scientifico. Per questo è importante non solo per i bambini ma per tutti, a qualsiasi età, per un approccio significativo alla realtà fisica.",
    r: "Un esempio di concetti alla radice del pensiero sono intensità, estensione e potenza, gli aspetti fondamentali delle Forze della Natura." },
  { L: 1, q: "Quali sono le idee di base e gli obiettivi del corso?",
    a: ["Un approccio pre-scientifico all'incontro del bambino con la natura.", "Gli strumenti cognitivi con cui capiamo e affrontiamo la natura.", "Il linguaggio naturale per affrontare la nostra esperienza.", "Una prima visione d'insieme delle Forze della Natura."],
    d: "Il corso lavora su tre idee. La prima è un approccio pre-scientifico dell'incontro di un bambino con la natura fisica. La seconda è una visione di come gli esseri umani, specialmente i bambini, usano strumenti cognitivi per capire e affrontare la natura. La terza è un approccio al linguaggio naturale per affrontare la nostra esperienza. Insieme creano una prima visione d'insieme e una panoramica delle Forze della Natura.",
    r: "Gli strumenti cognitivi si ritrovano nel modello di Kieran Egan, che li fa sviluppare attraverso le fasi di comprensione." },
  { L: 1, q: "Come avete lavorato in aula sull'esperienza del Vento, e perché?",
    a: ["Post-it con le emozioni provate.", "Cartellone di gruppo, con il linguaggio più espressivo.", "Lettura della storia «Perché abbiamo bisogno del Vento».", "Mimesi: esprimere il Vento col corpo."],
    d: "Abbiamo cominciato da noi stessi. Prima ciascuno ha scritto su un post-it le emozioni provate facendo esperienza fisica del Vento. Poi, a gruppi, abbiamo riunito quelle emozioni in un cartellone, con il linguaggio che ritenevamo più espressivo. Dopo abbiamo letto la storia «Perché abbiamo bisogno del Vento» e ci siamo chiesti che cosa aggiunge alla nostra comprensione. Infine abbiamo pensato a come esprimere il Vento col corpo, cioè con la mimesi, come in una cultura pre-linguistica. Il senso è quello dello scopo del corso: arrivare alla comprensione attraverso l'esperienza e il linguaggio.",
    r: "Questo percorso va dal corpo al racconto. Si collega al mito, che esprime la comprensione del mondo con il linguaggio orale." },

  { L: 3, q: "Che cos'è il mito e che rapporto ha con la scienza?",
    a: ["Comprensione fondamentale e immediata del mondo.", "Linguaggio orale, rivestito di immagini.", "Conoscenza per convivere con la natura e con gli altri, in una società pre-alfabetizzata.", "Stessi fenomeni della scienza, ma procedure e obiettivi diversi."],
    d: "Il mito riguarda la comprensione fondamentale e immediata del mondo che ci circonda. È espresso con il linguaggio orale ed è rivestito di immagini. In una società pre-alfabetizzata fornisce la conoscenza necessaria per convivere con la natura e con gli altri esseri umani. Mito e scienza hanno come oggetto gli stessi fenomeni, ma le procedure e gli obiettivi sono diversi.",
    r: "Un esempio è il mito egizio: Shu, il Vento, separa la Terra dal Cielo, e così nascono gli opposti, cioè le polarità." },
  { L: 3, q: "Che cosa sono le Forze della Natura?",
    a: ["Il modo in cui percepiamo i processi in natura.", "Le comprendiamo con l'immaginazione.", "Le rappresentiamo in modo narrativo, con storie e interazioni.", "La Forza è una categoria generale dell'esperienza umana.", "Non è la forza della meccanica."],
    d: "Le Forze della Natura sono il modo in cui percepiamo i processi in natura. Le comprendiamo attraverso il potere della nostra immaginazione e le rappresentiamo in modo narrativo: possiamo raccontare storie di Forze della Natura e delle loro interazioni. La Forza è infatti una categoria generale dell'esperienza umana: esistono forze sociali, psicologiche, culturali e naturali. Attenzione però: qui la parola forza non ha il significato che ha di solito in fisica, in particolare nella meccanica. La moderna fisica macroscopica è comunque una scienza delle Forze della Natura.",
    r: "Le Forze della Natura hanno tre aspetti fondamentali: intensità, estensione e potenza. Si vedono bene nella storia della pioggia." },
  { L: 3, q: "Quali sono le categorie di Forze della Natura?",
    a: ["Primarie di tipo processo: vento, pioggia, tempesta, fuoco, valanghe, inondazioni.", "Primarie di tipo fluid-like: acqua, cibo, caldo e freddo, aria.", "Fondamentali: «viste dietro» quelle primarie, classificate nella fisica del continuo."],
    d: "Distinguiamo tre categorie. La prima sono le Forze primarie di tipo processo, come il vento, la pioggia, la tempesta, il fuoco, le valanghe e le inondazioni. La seconda sono le Forze primarie di tipo fluid-like, cioè con aspetto di quantità, come l'acqua, il cibo, il caldo e il freddo, l'aria. La terza sono le Forze fondamentali, che possono essere viste dietro quelle primarie. Sono le Forze della Natura classificate nella fisica del continuo: fluidi, calore, elettricità e magnetismo, sostanze chimiche, gravità, moto lineare e moto rotatorio.",
    r: "Il passaggio da una categoria all'altra lo fa la mente: percepiamo la pioggia, che è un processo, e subito vediamo dietro l'acqua, che è una sostanza." },
  { L: 3, q: "Quali obiettivi può avere l'educazione alla natura dei bambini piccoli?",
    a: ["Sperimentare le Forze della Natura, con il tempo per emozioni e sentimenti.", "Imparare a parlare bene di queste esperienze.", "Raccontare e farsi raccontare storie sulle Forze della Natura."],
    d: "Gli obiettivi possibili sono tre. Il primo è sperimentare le Forze della Natura, e avere il tempo di inseguire emozioni e sentimenti e di imparare ciò che si sente e si vede. Il secondo è imparare a parlare bene di queste esperienze: ci sono elementi di base, semplici, quotidiani, naturali e fantasiosi, che appaiono sia nella mente sia nel linguaggio. Vanno scoperti, perché sono fondamentali per la scienza stessa. Il terzo è raccontare e farsi raccontare storie sulle Forze della Natura.",
    r: "È lo stesso percorso fatto in aula con il Vento: prima l'esperienza, poi le parole, poi la storia." },
  { L: 3, q: "Che cosa dice il modello di Kieran Egan?",
    a: ["Modello educativo della mente.", "Fasi: somatica, mitica, romantica, filosofica, ironica.", "In ogni fase si sviluppano strumenti cognitivi.", "Per il corso conta soprattutto la fase mitica."],
    d: "Kieran Egan propone un modello educativo della mente, che si sviluppa attraverso cinque fasi di comprensione: somatica, mitica, romantica, filosofica e ironica. All'interno di queste fasi si sviluppano gli strumenti cognitivi. Il corso dedica attenzione in particolare agli strumenti cognitivi e alla comprensione nella fase mitica.",
    r: "Si può collegare al mito, che è comprensione immediata del mondo espressa con il linguaggio orale." },

  { L: 5, q: "Che cosa racconta la storia di Inpu e che cosa ci insegna sull'origine delle Forze della Natura?",
    a: ["Inpu, sei anni, antico Egitto, si ammala; la nonna gli racconta una storia.", "All'inizio tutto era uguale: nessun opposto.", "Nascono cielo e terra, il cielo si inarca: sopra e sotto, alto e basso.", "Dagli opposti nasce l'esperienza di intensità e tensione."],
    d: "Inpu è un bambino di sei anni che vive nell'antico Egitto. Un giorno si ammala: si sente stanco, sempre più caldo, con la bocca secca. La nonna gli racconta che all'inizio non esisteva nulla e tutto era uguale: né oscuro né chiaro, né caldo né freddo, né secco né bagnato. Poi furono creati il cielo e la terra. All'inizio erano insieme, ma il cielo si inarcò sulla terra e formò un sopra e un sotto, alto e basso. Così sono nati anche il giorno e la notte, la veglia e il sonno. La storia mostra che le Forze della Natura nascono dall'esperienza delle polarità, cioè degli opposti, e quindi delle intensità e delle tensioni.",
    r: "Anche Inpu vive delle polarità sul proprio corpo: sano e malato, caldo e fresco, veglia e sonno. È un'esperienza che parte dal corpo." },
  { L: 5, q: "Che cosa sono le polarità e quali Forze sono associate?",
    a: ["Coppie di opposti dell'esperienza.", "Chiaro e scuro: luce. Caldo e freddo: calore. Bagnato e secco: acqua.", "Alto e basso: fluidi. Veloce e lento: movimento. Pesante e leggero: massa.", "Da ogni coppia si forma un nome: luminosità, umidità, velocità…"],
    d: "Le polarità sono coppie di opposti della nostra esperienza. Da ogni polarità si ricava un nome e a ogni polarità è associata una forza. Per esempio, a chiaro e scuro corrispondono la luminosità e la luce. A caldo e freddo corrisponde il calore. A bagnato e secco corrispondono l'umidità e l'acqua. Ad alto e basso corrispondono il livello o altezza e i fluidi. A veloce e lento corrispondono la velocità e il movimento.",
    r: "Tra i due poli ci sono dei gradi: per questo la polarità porta allo schema della scala, con cui descriviamo l'intensità." },
  { L: 5, q: "Che cosa mostra l'analisi della storia della pioggia?",
    a: ["La pioggia è tema di una storia perché è potente: provoca conseguenze su altro.", "La potenza dipende da intensità ed estensione.", "Intensità: «prima dolcemente, poi sempre più forte», «piovve a dirotto».", "Estensione: «su gran parte della valle», «certe zone non le toccava nemmeno»."],
    d: "La pioggia è così importante da diventare tema di una storia perché è potente, cioè provoca conseguenze su altro: la valle era secca, e la pioggia inzuppa i vestiti, forma pozzanghere e canali e porta sollievo a piante, animali e persone. La sua potenza dipende da due aspetti. Il primo è l'intensità: la pioggia cade prima dolcemente, poi sempre più forte, fino a piovere a dirotto. Il secondo è l'estensione: cade su gran parte della valle, ma non in modo uniforme, e certe zone non le tocca nemmeno.",
    r: "La stessa analisi vale per il freddo di Little Hollow: lì, al posto dell'estensione, si riconosce una quantità che fluisce e si raccoglie." },
  { L: 5, q: "Quali sono gli aspetti fondamentali di una Forza della Natura?",
    a: ["Intensità, o tensione: la più diretta per i sensi.", "Estensione, o dimensione: quanto è grande.", "Potenza: capacità di causare, dipende dalle altre due.", "La cascata è l'archetipo."],
    d: "Gli aspetti fondamentali sono tre. Il primo è l'intensità, che percepiamo più direttamente con i sensi. È legata alla tensione, che è una differenza di intensità. Il secondo è l'estensione, o dimensione, propria delle Forze primarie percepite come processi. Il terzo è la potenza, cioè la capacità di causare, che è sempre connessa con gli altri due. La cascata è l'archetipo delle Forze della Natura.",
    r: "Li ritroviamo in vento, pioggia, luce e fuoco. Nelle Forze fluid-like, accanto all'intensità, c'è la quantità." },
  { L: 5, q: "Come concettualizziamo l'intensità?",
    a: ["Schema della scala: da meno a più.", "Scala più verticalità: scala verticale, da basso ad alto.", "Fuoco: fumigante, acceso appena, acceso, ardente.", "Pioggia: nebbiolina, pioggia leggera, pioggia, pioggia torrenziale.", "Vento: scala di Beaufort."],
    d: "L'esperienza dell'intensità è catturata in modo astratto dallo schema della scala. Se combiniamo lo schema della scala con quello della verticalità, otteniamo una scala verticale, sulla quale classifichiamo i gradi di intensità. Per il fuoco, per esempio, si va da fumigante ad acceso appena, acceso e ardente. Per la pioggia si va dalla nebbiolina alla pioggia leggera, alla pioggia e alla pioggia torrenziale. Per il vento c'è la scala di Beaufort, che va dal grado zero, calma, al grado dodici, uragano.",
    r: "La differenza tra due gradi è la tensione. E la scala parte sempre da una polarità, con un polo a ogni estremità." },
  { L: 5, q: "Da che cosa dipende la potenza di una Forza della Natura?",
    a: ["Potenza come capacità di causare.", "Più intensa: può «muovere» di più.", "Più estesa: può «muovere» di più.", "Muovere nel senso antico: far cambiare.", "Nei modelli in fisica si calcola combinando intensità e dimensione."],
    d: "La potenza di una Forza della Natura è la sua capacità di causare e dipende dall'intensità e dall'estensione. Se il vento, la pioggia, la luce o il fuoco sono più intensi, possono muovere di più. Lo stesso vale se sono più estesi. Muovere va inteso nel senso della filosofia antica: vuol dire far cambiare qualcos'altro. Nei modelli in fisica in cui intensità e dimensione si possono misurare, la potenza può essere calcolata da una combinazione delle due.",
    r: "La nozione di potenza è anche il punto di partenza per creare il concetto di energia." },
  { L: 5, q: "Che rapporto c'è tra causalità e Forze della Natura?",
    a: ["La potenza nasce dalla nostra esperienza di causalità.", "Un processo sembra guidare altri processi.", "Quindi le Forze della Natura interagiscono.", "Catena: luce del Sole, calore, aria calda e gravità, vento, movimento di una barca a vela."],
    d: "Le Forze della Natura possono essere più o meno potenti. Questo aspetto è il risultato della nostra esperienza di causalità: un processo sembra guidare, cioè causare, uno o più altri processi. Anche il secondo processo è collegato a una Forza della Natura, quindi possiamo immaginare che le forze interagiscano tra loro e formino intere catene di processi. Un esempio: la luce del Sole produce calore, il calore porta all'aria calda che, con la gravità, dà il vento, e il vento muove una barca a vela.",
    r: "Le interazioni sono proprio ciò che si racconta in una storia: per questo le Forze della Natura si rappresentano in modo narrativo." },

  { L: 6, q: "Che cosa sono le Forze della Natura fluid-like?",
    a: ["Forze primarie con aspetto di quantità.", "Esempi: acqua, cibo, caldo e freddo, aria.", "L'acqua è l'archetipo di sostanza fluid-like.", "Si raccolgono, si distribuiscono, fluiscono, entrano ed escono."],
    d: "Le Forze della Natura fluid-like sono forze primarie con aspetto di quantità, per esempio l'acqua, il cibo, il caldo e il freddo, l'aria. L'acqua è l'archetipo di questo tipo di sostanza. Nella storia invernale anche il freddo si comporta così: si diffonde, si distribuisce in uno strato sottile, fluisce nella valle, si raccoglie, entra dalle fessure e alla fine va via.",
    r: "Si distinguono dalle Forze di tipo processo, come vento e pioggia, che hanno invece un aspetto di estensione." },
  { L: 6, q: "Racconti la storia invernale di Little Hollow.",
    a: ["Cittadina in una valle circondata da un altopiano.", "Altopiano grande: il freddo si distribuisce in uno strato sottile.", "Nella valle il freddo fluisce e si raccoglie: la temperatura si abbassa.", "Le case: fessure, caminetti, calore che bilancia il freddo.", "I bambini: neve troppo dura. Poi la primavera spinge via il freddo."],
    d: "Little Hollow è una cittadina in una piccola valle circondata da un grande altopiano, dove gli inverni sono molto rigidi. Sull'altopiano il freddo deve distribuirsi in uno strato sottile, quindi non è così intenso. Nella valle invece il freddo fluisce e si raccoglie: poco vento lo spinge via e la nebbia ferma il sole, così la temperatura si abbassa sempre di più. Il freddo cerca di entrare nelle case dalle fessure, e la gente lo combatte con i caminetti, in modo che il calore bilanci il freddo. Penetra anche nella neve, che diventa dura, e i bambini non riescono più a giocarci. Alla fine il tepore della primavera spinge il freddo fuori dalla valle, ma il freddo sa che ritornerà.",
    r: "Nella storia il freddo è un personaggio: è un esempio di Forza della Natura compresa in modo narrativo." },
  { L: 6, q: "Quali aspetti del freddo si riconoscono nella storia invernale?",
    a: ["Intensità: inverni rigidi, «non era così fredda», la temperatura si abbassa.", "Quantità: fluisce, si raccoglie, entra, penetra, va via.", "Potere: rende freddo tutto e tutti, indurisce la neve, costringe a usare i caminetti."],
    d: "Nella storia si riconoscono tre aspetti. Il primo è l'intensità: gli inverni sono rigidi e la temperatura si abbassa sempre di più. Il secondo è la quantità, fluid-like: il freddo fluisce nella valle, si raccoglie, entra dalle fessure e va via. Intensità e quantità sono diverse: la neve sull'altopiano non era così fredda, ma era tanta. Il terzo è la forza, o potere: il freddo rende freddo tutto e tutti, indurisce la neve e senza impianti di riscaldamento la gente non potrebbe sopravvivere all'inverno.",
    r: "È lo stesso schema della pioggia, dove però gli aspetti erano intensità, estensione e potenza." },
  { L: 6, q: "Come nascono nella nostra mente le Forze della Natura fluid-like?",
    a: ["La mente è flessibile nel cambiare prospettiva, senza accorgersene.", "Passa da schemi spaziali a schemi di oggetto o sostanza, e viceversa.", "Percepiamo la pioggia e «vediamo» dietro l'acqua.", "Vento: aria in movimento. Fulmine: elettricità. Fuoco e ghiaccio: calore e freddo."],
    d: "La nostra mente è molto flessibile nell'assumere punti di vista diversi. Non ce ne accorgiamo: succede e basta. Uno dei casi più importanti è il passaggio dagli schemi spaziali agli schemi di oggetto o di sostanza, e viceversa. Per esempio percepiamo la pioggia con gli strumenti di pensiero che conosciamo, cioè intensità, estensione e potenza. Subito dopo vediamo, dietro alla pioggia, l'acqua, che pensiamo come una sostanza. Lo stesso accade con le altre attività: dietro al vento c'è l'aria in movimento, dietro al fulmine l'elettricità, dietro a fuoco e ghiaccio il calore e il freddo, dietro alla luce la luce come sostanza.",
    r: "È lo stesso gesto mentale che porta alle Forze fondamentali, che si possono vedere dietro quelle primarie." }
];

const FIS_ORDER = [
  { L: 1, t: "Le attività sul Vento", steps: ["Scrivere le emozioni sui post-it", "Riunirle in un cartellone di gruppo", "Leggere la storia «Perché abbiamo bisogno del Vento»", "Pensare alla mimesi, col corpo"] },
  { L: 3, t: "Le fasi di comprensione di Egan", steps: ["Somatica", "Mitica", "Romantica", "Filosofica", "Ironica"] },
  { L: 5, t: "La catena di processi", steps: ["Luce del Sole", "Calore", "Aria calda e gravità", "Vento", "Movimento di una barca a vela"] },
  { L: 5, t: "L'intensità del fuoco, dal meno al più intenso", steps: ["Fumigante", "Acceso appena", "Acceso", "Ardente"] },
  { L: 5, t: "L'intensità della pioggia, dalla meno alla più intensa", steps: ["Nebbiolina", "Pioggia leggera", "Pioggia", "Pioggia torrenziale"] },
  { L: 5, t: "Scala di Beaufort, dal grado più basso", steps: ["Calma", "Brezza leggera", "Fresco", "Burrasca", "Tempesta", "Uragano"] },
  { L: 6, t: "La storia del freddo a Little Hollow", steps: ["L'ultimo tepore dell'autunno lascia l'altopiano", "Il freddo fluisce nella valle e si raccoglie", "I caminetti combattono il freddo nelle case", "Il tepore della primavera spinge fuori il freddo"] }
];

const FIS_SUM = {
  1: [
    { t: "In breve", p: ["Il corso insegna a capire la natura partendo da **esperienza** e **linguaggio**, non dalle conoscenze di fisica che già abbiamo. Il traguardo è saper **creare e raccontare storie di Forze della Natura**."] },
    { t: "La fisica primaria", p: ["In inglese si chiama Primary Physical Science Education (**PPSE**). «Primario» vuol dire due cose.", "**Precoce**: rivolta ai bambini, mentre costruiscono la loro prima comprensione del mondo.", "**Fondamentale**: riguarda i concetti primari, cioè le **radici del pensiero**, anche scientifico. Per questo serve a tutti, a qualsiasi età."] },
    { t: "Le tre idee di base", p: ["1. Un approccio **pre-scientifico** all'incontro del bambino con la natura fisica.", "2. Gli **strumenti cognitivi** che usiamo, soprattutto da bambini, per capire e affrontare la natura.", "3. Il **linguaggio naturale** per affrontare la nostra esperienza."] },
    { t: "Le esperienze del Vento", p: ["Si comincia da noi stessi: **emozioni** sui post-it, **cartellone** di gruppo, lettura della **storia** «Perché abbiamo bisogno del Vento», **mimesi** col corpo come in una cultura pre-linguistica."] },
    { t: "Com'è l'esame", p: ["L'orale di fisica ha una parte **individuale** con domande sugli argomenti delle lezioni (5,5 punti) e una discussione dei **materiali di laboratorio**, di gruppo o individuale (3 punti). Il minimo è 5,1 su 8,5.", "Nella parte individuale si va da 1 punto (conoscenza superficiale) a 5 punti: **conoscenza approfondita con riferimenti ad altri temi e rielaborazione personale**. Collega sempre la risposta a un altro argomento."] }
  ],
  3: [
    { t: "In breve", p: ["Percepiamo i processi naturali come **Forze della Natura**, le capiamo con l'**immaginazione** e le **raccontiamo**. Si dividono in tre categorie."] },
    { t: "Mito e scienza", p: ["Il **mito** è comprensione fondamentale e immediata del mondo, in linguaggio **orale** e per **immagini**. In una società pre-alfabetizzata serve a convivere con la natura e con gli altri.", "Mito e scienza guardano **gli stessi fenomeni**, ma con **procedure e obiettivi diversi**."] },
    { t: "Che cos'è una Forza", p: ["È una **categoria generale dell'esperienza umana**: ci sono forze sociali, psicologiche, culturali e naturali. Esempi: giustizia, rabbia, musica, mercato; ma anche pioggia, fulmine, cibo.", "Attenzione: **non è la forza della meccanica**. La fisica macroscopica moderna è però una scienza delle Forze della Natura."] },
    { t: "Le tre categorie", p: ["**Primarie di tipo processo**: vento, pioggia, tempesta, fuoco, valanghe, inondazioni.", "**Primarie di tipo fluid-like**: acqua, cibo, caldo e freddo, aria.", "**Fondamentali**: si «vedono dietro» quelle primarie e sono classificate nella fisica del continuo."] },
    { t: "Obiettivi con i bambini piccoli", p: ["**Sperimentare** le Forze della Natura, **parlarne bene**, **raccontare** e farsi raccontare storie."] },
    { t: "I temi che il corso annuncia", p: ["**Kieran Egan**: la mente si sviluppa per fasi, somatica, mitica, romantica, filosofica e ironica, ognuna con i suoi strumenti cognitivi.", "**Modello embodied**: l'esperienza è interazione di un organismo con la natura, con altri organismi e con artefatti culturali.", "**Metafora e analogia**: esperienze diverse descritte con le stesse immagini.", "**Teatro delle Forze della Natura**: usare il corpo per sentire ciò che i sistemi fisici potrebbero «sentire».", "**Energia**: concetto che si crea a partire dalla **potenza** di una Forza della Natura."] }
  ],
  5: [
    { t: "In breve", p: ["Le Forze della Natura nascono dall'esperienza degli **opposti**. Hanno tre aspetti: **intensità**, **estensione** e **potenza**."], f: ["**Potenza** · dipende da **intensità** ed **estensione**"] },
    { t: "Le Forze fondamentali in fisica", p: ["Fluidi, calore, elettricità e magnetismo, sostanze chimiche, gravità, moto lineare, moto rotatorio."] },
    { t: "Origine e polarità", p: ["Nella storia di **Inpu** all'inizio tutto è uguale. Poi il cielo si inarca sulla terra e nascono **alto e basso**, giorno e notte, veglia e sonno. Nel mito egizio è **Shu**, il Vento, a separare **Geb**, la Terra, da **Nut**, il Cielo."],
      f: ["**chiaro e scuro** · luminosità · luce", "**caldo e freddo** · grado di caldo · calore", "**bagnato e secco** · umidità · acqua", "**sano e malato** · salute · salute", "**alto e basso** · livello, altezza · fluidi", "**concentrato e diluito** · concentrazione · sostanza", "**salato e insipido** · salinità · sale", "**veloce e lento** · velocità · movimento", "**pesante e leggero** · gravità · massa"] },
    { t: "La storia della pioggia", p: ["La pioggia è tema di una storia perché è **potente**: provoca conseguenze su altro.", "**Intensità**: «prima dolcemente, poi sempre più forte», «piovve a dirotto».", "**Estensione**: «su gran parte della valle», «certe zone non le toccava nemmeno»."] },
    { t: "Lo schema della scala", p: ["L'**intensità** è l'aspetto che i sensi percepiscono più direttamente. La pensiamo con lo schema della **scala**; con la **verticalità** diventa una scala verticale. La **tensione** è una differenza di intensità."],
      f: ["**Fuoco** · fumigante, acceso appena, acceso, ardente", "**Pioggia** · nebbiolina, pioggia leggera, pioggia, pioggia torrenziale", "**Vento, scala di Beaufort** · da 0 (calma) a 12 (uragano, oltre 118 km/h)"] },
    { t: "Potenza e causalità", p: ["Più una forza è **intensa** o **estesa**, più può «**muovere**», cioè far cambiare qualcos'altro. La slide chiede che cosa succede alla potenza se una delle due raddoppia o si dimezza e lascia la risposta aperta: dalla regola si ricava che la potenza **cresce o cala** con loro.", "La potenza nasce dalla nostra esperienza di **causalità**: un processo ne guida un altro e si formano **catene**."],
      f: ["Luce del Sole → calore → aria calda e gravità → vento → movimento di una barca a vela"] }
  ],
  6: [
    { t: "In breve", p: ["Alcune Forze della Natura si comportano come una **quantità che scorre**: sono le Forze **fluid-like**. L'**acqua** è il loro archetipo."] },
    { t: "La storia invernale di Little Hollow", p: ["Sull'**altopiano**, grande, il freddo si distribuisce in uno strato sottile. Nella **valle** invece fluisce e si raccoglie, e la temperatura si abbassa.", "Entra nelle case dalle fessure; il **calore** dei caminetti lo bilancia. Indurisce la neve. In primavera il tepore lo spinge fuori, ma ritornerà."] },
    { t: "I tre aspetti del freddo", p: ["**Intensità**: inverni rigidi, la temperatura si abbassa.", "**Quantità, fluid-like**: si diffonde, fluisce, si raccoglie, entra, penetra, va via.", "**Forza o potere**: rende freddo tutto e tutti, indurisce la neve, obbliga a usare impianti di riscaldamento.", "Intensità e quantità sono cose diverse: la neve sull'altopiano **non era così fredda, ma era tanta**."] },
    { t: "Dalla pioggia all'acqua", p: ["La mente è **flessibile**: passa senza accorgersene da schemi **spaziali** a schemi di **oggetto** o **sostanza**, e viceversa. Percepiamo l'attività e «vediamo» dietro la sostanza."],
      f: ["**Pioggia** · acqua", "**Fuoco e ghiaccio** · calore e freddo", "**Vento** · aria in movimento", "**Luce** · luce come sostanza", "**Fulmine** · elettricità"] }
  ]
};

// Testi per la voce: frasi brevi, niente simboli né sigle
const FIS_AUDIO = {
  1: [
    { t: "Lo scopo del corso", it: "Cominciamo dallo scopo del corso. Vogliamo scoprire come l'esperienza e il linguaggio ci fanno comprendere la realtà. Quindi non partiamo dalle conoscenze di fisica che già abbiamo. Partiamo da quello che viviamo, e da come lo raccontiamo. Si può dire anche in un altro modo. Vogliamo diventare creatori e narratori di storie di Forze della Natura. E vogliamo farlo con confidenza, cioè sentendoci sicuri. Tieni a mente queste due parole: esperienza e linguaggio. Torneranno in tutto il corso." },
    { t: "Che cos'è la fisica primaria", it: "Il corso sviluppa una didattica della fisica primaria. La parola primario ha due significati. Il primo significato è precoce. Vuol dire che questa educazione è rivolta ai bambini, nel periodo in cui costruiscono la loro prima comprensione del mondo. Il secondo significato è fondamentale. Vuol dire che riguarda i concetti primari, cioè le radici del pensiero. Anche il pensiero scientifico nasce da queste radici. Per questo la fisica primaria non serve solo ai bambini. Serve a tutti, a qualsiasi età. Se all'esame ti chiedono che cosa vuol dire primario, rispondi così: precoce e fondamentale. Poi spiega le due parole." },
    { t: "Le tre idee di base", it: "Il corso si appoggia su tre idee. La prima è un approccio pre-scientifico. Ci interessa come un bambino incontra la natura fisica, prima della scienza. La seconda idea riguarda gli strumenti cognitivi. Gli esseri umani, e soprattutto i bambini, li usano per capire e affrontare la natura. La terza idea riguarda il linguaggio naturale, cioè la lingua di tutti i giorni. Con questo linguaggio affrontiamo la nostra esperienza della natura. Insieme, queste tre idee ci danno una prima visione d'insieme delle Forze della Natura." },
    { t: "Le esperienze del Vento", it: "Il primo esempio è il Vento. Si comincia da noi stessi. Prima ognuno scrive su un foglietto le emozioni che prova quando sente il Vento sul proprio corpo. Poi, in gruppo, si uniscono queste emozioni in un cartellone. Si può scegliere il linguaggio più espressivo, anche più di uno. Dopo si legge una storia. Il titolo è: Perché abbiamo bisogno del Vento. La domanda è: che cosa aggiunge la storia alla nostra comprensione? Infine c'è la mimesi. Mimesi vuol dire esprimere qualcosa con il corpo. Immaginiamo di vivere in una cultura che non ha ancora il linguaggio. Come racconteremmo il Vento? Con il corpo." },
    { t: "Come funziona l'esame", it: "Ora vediamo come funziona l'esame orale di fisica. Ci sono due parti. La prima parte è individuale. Il professore fa domande sugli argomenti delle lezioni. La seconda parte è di gruppo o individuale. Si discutono i materiali preparati in laboratorio, insieme a biologia. Nella prima parte il punteggio cresce con la qualità della risposta. Una conoscenza superficiale vale un punto. Una conoscenza buona vale due punti. Una conoscenza approfondita vale tre punti. Per arrivare a quattro servono i riferimenti ad altri temi. Per arrivare a cinque serve anche la rielaborazione personale. Quindi, quando rispondi, segui questo ordine. Prima dai la definizione. Poi fai un esempio. Poi collega la risposta a un altro argomento del corso." }
  ],
  3: [
    { t: "Il mito e la scienza", it: "Partiamo dal mito. Il mito è una comprensione fondamentale e immediata del mondo che ci circonda. È espresso con il linguaggio orale, ed è rivestito di immagini. Pensa a una società in cui le persone non sanno ancora leggere e scrivere. Lì il mito dà la conoscenza necessaria per convivere con la natura e con gli altri esseri umani. E la scienza? Il mito e la scienza parlano degli stessi fenomeni. Però hanno procedure diverse e obiettivi diversi. Questa è la frase da ricordare: stessi fenomeni, procedure e obiettivi diversi." },
    { t: "Che cosa sono le Forze della Natura", it: "Che cosa sono le Forze della Natura? Sono il modo in cui percepiamo i processi in natura. Quando c'è una tempesta, noi sentiamo una forza che agisce. Comprendiamo queste forze con il potere della nostra immaginazione. E le rappresentiamo in modo narrativo. Possiamo cioè raccontare storie di Forze della Natura e delle loro interazioni. La parola forza ha un senso molto ampio. È una categoria generale dell'esperienza umana. Ci sono forze sociali e psicologiche, come la giustizia, la rabbia, la musica o il mercato. Ci sono forze culturali. E ci sono forze naturali, come la pioggia, il fuoco o il fulmine." },
    { t: "Attenzione alla parola forza", it: "Qui c'è un punto importante per l'esame. In questo corso la parola forza non ha il significato che ha di solito in fisica. In particolare, non è la forza della meccanica. Però il legame con la scienza c'è. La moderna fisica macroscopica è una scienza delle Forze della Natura." },
    { t: "Le tre categorie", it: "Le Forze della Natura si dividono in tre categorie. La prima categoria sono le forze primarie di tipo processo. Sono il vento, la pioggia, la tempesta, il fuoco, le valanghe e le inondazioni. La seconda categoria sono le forze primarie di tipo fluido. Il professore usa il termine inglese fluid-like, cioè simile a un fluido. Sono l'acqua, il cibo, il caldo e il freddo, l'aria. La terza categoria sono le forze fondamentali. Non le vediamo direttamente. Le possiamo vedere dietro a quelle primarie. Sono le forze classificate nella fisica del continuo." },
    { t: "Gli obiettivi con i bambini piccoli", it: "Che cosa possiamo fare con i bambini piccoli? Gli obiettivi possibili sono tre. Il primo è sperimentare le Forze della Natura. I bambini devono avere il tempo di inseguire emozioni e sentimenti. Il secondo è imparare a parlare bene di queste esperienze. Nella mente e nel linguaggio ci sono elementi semplici, quotidiani e fantasiosi. Bisogna scoprirli, perché sono fondamentali per la scienza stessa. Il terzo obiettivo è raccontare storie sulle Forze della Natura, e farsele raccontare. Riassumendo: sperimentare, parlare, raccontare." },
    { t: "I temi del corso", it: "Il professore annuncia anche i temi che verranno. Vediamo i principali. Kieran Egan propone un modello educativo della mente. La mente si sviluppa attraverso cinque fasi di comprensione. Sono la fase somatica, mitica, romantica, filosofica e ironica. In ogni fase si sviluppano strumenti cognitivi. Poi c'è il modello incarnato dell'esperienza. L'esperienza è l'interazione di un organismo con la natura, con altri organismi e con artefatti culturali. Poi ci sono la metafora e l'analogia. L'analogia nasce quando descriviamo esperienze diverse con le stesse immagini. Infine c'è il Teatro delle Forze della Natura. Con il corpo proviamo a sentire ciò che i sistemi fisici potrebbero sentire. Un ultimo punto riguarda l'energia. Il concetto di energia si crea a partire dalla potenza di una Forza della Natura." }
  ],
  5: [
    { t: "Le forze fondamentali in fisica", it: "Nella lezione precedente abbiamo visto tre categorie di forze. Ora elenchiamo le forze fondamentali in fisica. Sono sette. I fluidi. Il calore. L'elettricità e il magnetismo. Le sostanze chimiche. La gravità. Il moto lineare. E il moto rotatorio." },
    { t: "La storia di Inpu", it: "Da dove nascono le Forze della Natura? Ce lo racconta una storia dell'antico Egitto. Inpu è un bambino di sei anni. Una mattina si sente male. È stanco, ha sempre più caldo e la bocca secca. La nonna gli porta dell'acqua e una pezzuola fresca. Poi gli racconta una storia. All'inizio non esisteva nulla, e tutto era uguale. Non era né oscuro né chiaro. Non era né caldo né freddo. Poi furono creati il cielo e la terra. All'inizio erano insieme. Ma il cielo si inarcò sulla terra. Così nacquero un sopra e un sotto, alto e basso. E nacquero anche il giorno e la notte, la veglia e il sonno." },
    { t: "Il mito egizio e le polarità", it: "Nella mitologia egizia questa scena ha dei nomi. Shu è il Vento. Sta in piedi e separa la Terra dal Cielo. La Terra si chiama Geb, ed è sdraiata. Il Cielo si chiama Nut, ed è inarcato. Che cosa impariamo? Le Forze della Natura nascono dall'esperienza degli opposti. Gli opposti si chiamano polarità. A ogni polarità è associata una forza. A chiaro e scuro è associata la luce. A caldo e freddo è associato il calore. A bagnato e secco è associata l'acqua. Ad alto e basso sono associati i fluidi. A veloce e lento è associato il movimento." },
    { t: "La storia della pioggia", it: "Passiamo alla storia della pioggia. Sean e Frances vivono in una fattoria su una collina. Non piove da molto tempo, e la valle è secca. Poi arrivano il vento e le nuvole. La pioggia cade prima dolcemente, poi sempre più forte. Alla fine piove a dirotto. Si formano pozzanghere e piccoli canali. Piante, animali e persone tirano un sospiro di sollievo. Ora la domanda del professore. Perché la pioggia è così importante da diventare il tema di una storia? Perché è potente. Vuol dire che provoca conseguenze su altro." },
    { t: "Intensità ed estensione", it: "Da che cosa dipende la potenza della pioggia? Da due cose. La prima è l'intensità. Nella storia la pioggia è prima una leggera carezza, poi cade densa e forte. La seconda è l'estensione. La pioggia cade su gran parte della valle, ma certe zone non le tocca nemmeno. Quindi, intensità vuol dire quanto è forte. Estensione vuol dire quanto è grande. Questi aspetti si ritrovano nel vento, nella pioggia, nella luce e nel fuoco." },
    { t: "La scala dell'intensità", it: "L'intensità è l'aspetto che percepiamo più direttamente con i sensi. Nella mente la pensiamo come una scala, da meno a più. Se aggiungiamo la verticalità, otteniamo una scala verticale, dal basso verso l'alto. Il fuoco può essere fumigante, acceso appena, acceso, ardente. La pioggia può essere una nebbiolina, una pioggia leggera, una pioggia, una pioggia torrenziale. Per il vento c'è la scala di Beaufort. Va dal grado zero, che è la calma, al grado dodici, che è l'uragano. E la tensione? La tensione è una differenza di intensità." },
    { t: "La potenza", it: "Il terzo aspetto è la potenza. La potenza è la capacità di causare. Dipende dall'intensità e dall'estensione. Se il vento è più intenso, può muovere di più. Se il vento è più esteso, può muovere di più. Attenzione alla parola muovere. Qui ha il senso della filosofia antica. Vuol dire cambiare, o far cambiare qualcos'altro. Quando intensità e dimensione si possono misurare, la potenza si può calcolare combinandole. L'immagine da ricordare è la cascata. La cascata è l'archetipo delle Forze della Natura." },
    { t: "Le catene di processi", it: "Perché sentiamo che una forza è potente? Per la nostra esperienza di causalità. Un processo sembra causare un altro processo. Anche il secondo processo è collegato a una Forza della Natura. Allora possiamo immaginare che le forze interagiscano tra loro. Insieme formano intere catene di processi. Ecco l'esempio del professore. La luce del Sole porta al calore. Il calore porta all'aria calda, e qui agisce anche la gravità. Da qui nasce il vento. E il vento muove una barca a vela. Se impari questa catena, hai un esempio perfetto per l'orale." }
  ],
  6: [
    { t: "Le forze simili a un fluido", it: "Finora abbiamo parlato di forze di tipo processo, come la pioggia. Ora passiamo alla seconda categoria. Sono le forze primarie con aspetto di quantità. Il termine inglese è fluid-like, cioè simile a un fluido. Gli esempi sono l'acqua, il cibo, il caldo e il freddo, l'aria. L'acqua è l'archetipo, cioè il modello di tutte le altre." },
    { t: "Il freddo a Little Hollow", it: "Per capirle ascoltiamo una storia sul freddo. Little Hollow è una cittadina in una piccola valle. Intorno c'è un grande altopiano. In inverno il freddo arriva sull'altopiano e si diffonde. L'altopiano è molto grande, quindi il freddo si distribuisce in uno strato sottile. Per questo lassù non fa così tanto freddo. Nella valle le cose vanno diversamente. Il freddo riesce a fluire nella valle, e lì si raccoglie. C'è poco vento che lo spinge via. E la nebbia ferma il sole. Così si raccoglie sempre più freddo, e la temperatura si abbassa sempre di più." },
    { t: "La lotta contro il freddo", it: "Il freddo prova a entrare anche nelle case. Si infila nelle piccole fessure fra le pareti e le finestre. Per questo la gente costruisce bene le case, e accende i caminetti. Il calore dei caminetti deve bilanciare il freddo. Il freddo penetra anche nella neve. La neve diventa dura, e i bambini non riescono più a fare pupazzi. Poi arriva la primavera. Il tepore diventa più forte e spinge il freddo fuori dalla valle. Il freddo accetta la sconfitta. Ma sa che ritornerà." },
    { t: "I tre aspetti del freddo", it: "Ora analizziamo la storia. Nel freddo riconosciamo tre aspetti. Il primo è l'intensità. Gli inverni sono rigidi, e la temperatura si abbassa. Il secondo è la quantità. Il freddo fluisce, si raccoglie, entra, penetra e va via. Si comporta come un fluido. Il terzo è la forza, o potere. Il freddo rende freddo tutto e tutti, e indurisce la neve. Attenzione a non confondere intensità e quantità. La storia lo dice con una frase molto utile. La neve sull'altopiano non era così fredda, ma era tanta. Non così fredda è l'intensità. Tanta è la quantità." },
    { t: "Dalla pioggia all'acqua", it: "Resta una domanda. Come nascono queste forze nella nostra mente? La nostra mente è molto flessibile. Cambia punto di vista senza che ce ne accorgiamo. Succede e basta. Un caso importante è questo. La mente passa da schemi spaziali a schemi di oggetto o di sostanza. E può fare anche il contrario. Prendiamo la pioggia. Prima la percepiamo come attività, con intensità, estensione e potenza. Subito dopo vediamo, dietro alla pioggia, l'acqua. E pensiamo l'acqua come una sostanza." },
    { t: "Attività e sostanze", it: "Lo stesso vale per altre forze. Dietro alla pioggia c'è l'acqua. Dietro al fuoco e al ghiaccio ci sono il calore e il freddo. Dietro al vento c'è l'aria in movimento. Dietro alla luce c'è la luce come sostanza. Dietro al fulmine c'è l'elettricità. Se all'esame vuoi fare un buon collegamento, parti da qui. Prima racconta la pioggia come processo. Poi spiega come la mente vede dietro l'acqua. Così unisci in una sola risposta le due categorie di forze primarie." }
  ]
};

const fisHub = makeSubject({
  key: "fisica", store: "fis", mono: true, voce: "giovanni", title: "Fisica", color: "#0071e3", icon: "atom",
  course: "Elementi di base della fisica per la sua didattica · Prof. Corni · solo i contenuti delle slide",
  exam: "«Elementi di base della fisica per la sua didattica» (prof. Federico Corni, Università di Bolzano, Didattica delle scienze naturali)",
  VOC: FIS_VOC, LESSONS: FIS_LESSONS, CLOZE: FIS_CLOZE, QUIZ: FIS_QUIZ, ORAL: FIS_ORAL, ORDER: FIS_ORDER, SUM: FIS_SUM, AUDIO: FIS_AUDIO,
  rubric: "Scala del professore: 1 punto conoscenza superficiale; 2 buona; 3 approfondita; 4 approfondita con riferimenti ad altri temi; 5 approfondita con riferimenti e rielaborazione personale. Il campo note è il doppio di questi punti (0-10)."
});
