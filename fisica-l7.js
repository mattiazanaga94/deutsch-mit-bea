// ===== Fisica · lezioni 7-12 (PDF «Lezioni 7 e 8», «Lezione 9 10» del 27/10/2026, «Lezione 11 12» del 03/11/2026) =====
// Solo contenuti delle slide. Le slide sull'energia (110-128) tornano uguali nei PDF 9-10 e 11-12: qui stanno in «Lezioni 9-10».
// I numeri del WindMill vengono dalla foto della lavagna (slide 158). Le soluzioni di ventolina e torcia non sono nelle slide: sono ricavate dalle regole, ed è scritto nel testo.
Object.assign(FIS_LESSONS, {
  7: { n: "Lezione 7", d: "L'acqua come archetipo: intensità, quantità, potenza; Carnot e il pensiero analogico" },
  8: { n: "Lezione 8", d: "La potenza del Vento: la pala eolica, i dispositivi e le Forze della Natura" },
  9: { n: "Lezioni 9-10", d: "Dalla potenza all'energia: agente e paziente, accoppiatori, proprietà dell'energia" },
  11: { n: "Lezioni 11-12", d: "Teatro delle Forze della Natura e diagrammi di processo" }
});

FIS_VOC.push(
  ["grandezza estensiva", "", "Quantità che si può immaginare contenuta o distribuita nei materiali e nello spazio; può fluire e in certi casi essere creata o distrutta", 7],
  ["potenziale", "", "Altro nome del livello, cioè dell'intensità, di una Forza della Natura", 7],
  ["differenza di potenziale", "", "Altro nome della tensione", 7],
  ["pressione", "", "Potenziale dei fluidi: la sua differenza è la tensione idraulica", 7],
  ["temperatura", "", "Potenziale del calore: la sua differenza è la tensione termica", 7],
  ["carica elettrica", "", "Quantità fluid-like dell'elettricità", 7],
  ["volume", "", "Modo in cui si misura la quantità di acqua", 7],
  ["corrente", "", "Flusso d'acqua: è l'aspetto di trasporto della quantità", 7],
  ["pompa", "", "Dispositivo che crea una differenza di pressione e rende l'acqua tesa e potente, se può scorrere", 7],
  ["Sadi Carnot", "", "Nel 1824 usò l'immagine della cascata per spiegare il calore come Forza della Natura", 7],
  ["pensiero analogico", "", "Le stesse idee si trasferiscono a tutte le Forze della Natura, che diventano simili nella nostra mente", 7],

  ["pale", "", "Dispositivo della pala eolica in cui si incontrano Vento e Rotazione", 8],
  ["ingranaggi", "", "Dispositivo della pala eolica in cui la Rotazione passa ad altra Rotazione", 8],
  ["dinamo", "", "Generatore: con la Rotazione pompa l'Elettricità, cioè la fa scorrere senza produrla", 8],
  ["LED", "", "Dispositivo in cui l'Elettricità genera la Luce", 8],
  ["circuito chiuso", "", "Condizione necessaria perché l'Elettricità fluisca", 8],

  ["agente", "", "La forza causale in un'interazione: cede energia e si rilassa", 9],
  ["paziente", "", "La forza che subisce in un'interazione: riceve energia e si tende", 9],
  ["accoppiatore", "", "Luogo o oggetto in cui gli agenti si incontrano e le Forze della Natura interagiscono", 9],
  ["energia", "", "Quantità che immaginiamo venga scambiata quando le Forze della Natura interagiscono", 9],
  ["polvere", "", "Metafora visiva dell'energia nel video Perpetuum Mobile", 9],
  ["inversione figura-sfondo", "", "Operazione mentale che sposta sullo sfondo gli oggetti visibili e fa apparire gli agenti come nuove figure", 9],
  ["portatori di energia", "", "Gli aspetti estensivi delle Forze della Natura, che trasportano l'energia", 9],

  ["coriandoli", "", "Nel Teatro delle Forze della Natura rappresentano l'energia", 11],
  ["bambini calore", "", "Raccolgono i coriandoli caduti a terra e li portano via", 11],
  ["luoghi di incontro", "", "Aree sul pavimento che rappresentano gli accoppiatori", 11],
  ["pompa meccanica", "", "Dispositivo inverso della ruota idraulica", 11],
  ["diagramma di processo", "", "Disegno che mostra livelli, flussi di quantità fluid-like, energia e dispositivi di un'interazione", 11],
  ["puntini verdi", "", "Nei disegni dei diagrammi di processo rappresentano l'energia", 11],
  ["efficienza", "", "Rapporto tra l'energia che arriva alla fine e quella iniziale; nel WindMill alla lavagna è il 5 per cento", 11]
);

FIS_CLOZE.push(
  { L: 7, t: "Processi portatori", s: "La pioggia porta {acqua}, il vento porta {aria}, il fuoco porta {calore}, il fulmine porta elettricità." },
  { L: 7, t: "Estensione come quantità", s: "L'intensità si chiama anche livello o {potenziale}; la tensione è una differenza di {potenziale}." },
  { L: 7, t: "Estensione come quantità", s: "La grandezza estensiva può {fluire} e in certi casi può essere {creata} o distrutta." },
  { L: 7, t: "Tabella", s: "Per il calore il potenziale è la {temperatura}; per i fluidi è la {pressione}." },
  { L: 7, t: "Acqua: intensità", s: "La differenza di pressione, o tensione idraulica, può essere creata con una {pompa}." },
  { L: 7, t: "Acqua: quantità", s: "I tre aspetti della quantità sono {accumulo}, {trasporto}, produzione e distruzione." },
  { L: 7, t: "Acqua: quantità", s: "La quantità di acqua si misura come {volume}." },
  { L: 7, t: "Acqua: chimica", s: "L'acqua si produce o si distrugge in processi come {fotosintesi}, elettrolisi, evaporazione e {condensazione}." },
  { L: 7, t: "Acqua: potenza", s: "La {corrente} e la {caduta} dell'acqua danno la potenza della cascata." },
  { L: 7, t: "Acqua: potenza", s: "La {gravità} come forza della natura guida un {fluido} come forza della natura." },
  { L: 7, t: "Potenza", s: "Una forza è potente quando scorre metaforicamente da un livello {alto} a un livello {basso}." },
  { L: 7, t: "Potenza", s: "Si rende potente una forza {pompando} la sua quantità dal basso verso l'{alto}." },
  { L: 7, t: "Carnot", s: "Nel 1824 Sadi {Carnot} usò l'immagine della cascata per spiegare il {calore} come Forza della Natura." },
  { L: 7, t: "Pensiero analogico", s: "Tutte le Forze della Natura diventano simili nella nostra mente: è il pensiero {analogico}." },

  { L: 8, t: "Che cosa può fare il Vento", s: "Il Vento può {pompare} l'acqua e attivare l'{elettricità}." },
  { L: 8, t: "Dispositivi", s: "I dispositivi della pala eolica sono: pale, {ingranaggi}, {dinamo} e LED." },
  { L: 8, t: "Forze attive", s: "Nella pala eolica agiscono in ordine: Vento, {Rotazione}, Elettricità, {Luce}." },
  { L: 8, t: "Funzionamento", s: "Il Vento deve essere {intenso} per far ruotare le pale e rendere intensa la Rotazione." },
  { L: 8, t: "Funzionamento", s: "La Rotazione, tramite un {generatore}, pompa l'Elettricità." },
  { L: 8, t: "Funzionamento", s: "L'Elettricità fluisce solo se il circuito è {chiuso|completo}." },
  { L: 8, t: "Funzionamento", s: "Il generatore non {produce} elettricità, ma la fa {scorrere}." },

  { L: 9, t: "Inversione figura-sfondo", s: "Con l'inversione {figura}-{sfondo} gli oggetti visibili vengono spostati sullo sfondo e appaiono gli agenti." },
  { L: 9, t: "Agenti", s: "La dimensione dell'agente rappresenta l'aspetto {quantitativo}; la tensione rappresenta l'aspetto {intensivo}." },
  { L: 9, t: "Potere", s: "Il potere di una forza della natura si riconosce quando due forze {interagiscono}." },
  { L: 9, t: "Potere", s: "La forza causale è chiamata {agente}; quella che subisce è chiamata {paziente}." },
  { L: 9, t: "Potere", s: "La tensione del paziente {sale} quando riceve energia; quella dell'agente si {abbassa}." },
  { L: 9, t: "Accoppiatori", s: "I luoghi e gli oggetti in cui gli agenti si incontrano si chiamano {accoppiatori}." },
  { L: 9, t: "Energia", s: "La potenza indica la {rapidità} con cui l'energia viene {trasferita} da agente a paziente." },
  { L: 9, t: "Energia", s: "È impossibile {usare} energia se non è stata {fornita}." },
  { L: 9, t: "Condizioni", s: "L'energia può essere resa disponibile solo quando l'agente donante è {teso}." },
  { L: 9, t: "Condizioni", s: "Il calore deve essere ad alta {temperatura}; un volano deve {ruotare} rapidamente." },
  { L: 9, t: "Proprietà", s: "L'energia può essere scambiata, {trasportata} e {immagazzinata}." },
  { L: 9, t: "Proprietà", s: "L'energia non può essere né {creata} né {distrutta}." },
  { L: 9, t: "Proprietà", s: "Se sembra che si perda energia, è perché è stata usata per produrre {calore}." },
  { L: 9, t: "Proprietà", s: "Il calore {non} è energia." },
  { L: 9, t: "Proprietà", s: "Non è opportuno parlare di {forme} di energia: l'energia non si {trasforma}." },

  { L: 11, t: "Teatro", s: "La comprensione delle Forze della Natura può essere comunicata in modo figurativo con l'aiuto del nostro {corpo}." },
  { L: 11, t: "Teatro", s: "Le aree sul {pavimento} rappresentano i luoghi di incontro, cioè gli {accoppiatori}." },
  { L: 11, t: "Teatro", s: "I bambini rappresentano le {forze} della natura e portano {coriandoli} che rappresentano l'energia." },
  { L: 11, t: "Teatro", s: "I coriandoli caduti a terra vengono raccolti dai bambini {calore} appena nati." },
  { L: 11, t: "Turbina", s: "Nella turbina i bambini acqua, {tesi}, danno energia ai bambini {rotazione}, che diventano tesi." },
  { L: 11, t: "Turbina", s: "Gli agenti ad alto livello sono tesi e portano molta {energia}; quelli a basso livello sono {rilassati}." },
  { L: 11, t: "Pompa", s: "La {pompa} meccanica è il dispositivo inverso della ruota idraulica." },
  { L: 11, t: "Pompa", s: "In entrambi i casi i coriandoli cadono a {terra} e non sono più {riutilizzabili}." },
  { L: 11, t: "Cascata", s: "La caduta dell'{acqua} è il processo {archetipico} delle forze della natura." },
  { L: 11, t: "Diagrammi", s: "Il primo agente scende da un livello alto a uno {basso}; il secondo viene {pompato} da un livello basso a uno alto." },
  { L: 11, t: "Diagrammi", s: "Come i diagrammi di processo, anche il Teatro si può {concatenare}." }
);

FIS_QUIZ.push(
  { L: 7, q: "Quale quantità fluid-like porta il fulmine?", o: ["Elettricità", "Calore", "Aria"] },
  { L: 7, q: "Che cos'è il potenziale?", o: ["L'intensità, cioè il livello", "La quantità accumulata", "La rapidità di un flusso"] },
  { L: 7, q: "Qual è la quantità fluid-like dell'elettricità?", o: ["La carica elettrica", "La tensione elettrica", "La temperatura"] },
  { L: 7, q: "Qual è la quantità fluid-like della gravità?", o: ["La massa", "La velocità", "L'altezza"] },
  { L: 7, q: "Un lago grande e uno piccolo mostrano quale aspetto dell'acqua?", o: ["L'accumulo di quantità", "La tensione idraulica", "La distruzione"] },
  { L: 7, q: "Quale processo è un esempio di produzione o distruzione di acqua?", o: ["L'elettrolisi", "Un fiume che scorre", "Una pompa in funzione"] },
  { L: 7, q: "Quando una quantità fluid-like è potente?", o: ["Quando è tesa e scorre da un livello alto a uno basso", "Quando è ferma e molto grande", "Quando è divisa in parti uguali"] },
  { L: 7, q: "Che cosa fa una pompa?", o: ["Rende l'acqua tesa e potente", "Crea nuova acqua", "Rilassa l'acqua"] },
  { L: 7, q: "A che cosa paragona il calore Sadi Carnot?", o: ["A una caduta d'acqua", "A un vento forte", "A un fulmine"] },
  { L: 7, q: "Secondo Carnot, che cosa corrisponde all'altezza della cascata nel calore?", o: ["La differenza di temperatura", "La quantità di calorico", "La pressione"] },
  { L: 7, q: "Perché le Forze della Natura ci appaiono simili?", o: ["Perché trasferiamo le stesse idee a tutte", "Perché hanno la stessa intensità", "Perché sono tutte processi"] },

  { L: 8, q: "In che ordine stanno i dispositivi della pala eolica?", o: ["Pale, ingranaggi, dinamo, LED", "Dinamo, pale, LED, ingranaggi", "LED, dinamo, pale, ingranaggi"] },
  { L: 8, q: "Quale Forza c'è tra gli ingranaggi e la dinamo?", o: ["La Rotazione", "L'Elettricità", "Il Vento"] },
  { L: 8, q: "Quale Forza c'è tra la dinamo e il LED?", o: ["L'Elettricità", "La Rotazione", "La Luce"] },
  { L: 8, q: "Che cosa fa davvero il generatore?", o: ["Fa scorrere l'elettricità", "Produce l'elettricità", "Consuma l'elettricità"] },
  { L: 8, q: "Che cosa serve perché l'elettricità fluisca?", o: ["Un circuito chiuso", "Un vento debole", "Una lampadina spenta"] },

  { L: 9, q: "Che cosa diventa lo sfondo nell'inversione figura-sfondo?", o: ["Gli oggetti materiali", "Gli agenti", "L'energia"] },
  { L: 9, q: "Chi è il paziente?", o: ["La forza che subisce e riceve energia", "La forza causale che dà energia", "Il luogo dell'incontro"] },
  { L: 9, q: "Che cosa rappresenta la polvere nel video Perpetuum Mobile?", o: ["L'energia", "Il calore", "La potenza"] },
  { L: 9, q: "Che cosa succede all'agente quando cede energia?", o: ["Si rilassa", "Si tende", "Resta uguale"] },
  { L: 9, q: "Che cos'è un accoppiatore?", o: ["Il luogo o l'oggetto in cui le forze interagiscono", "Una coppia di opposti", "Chi raccoglie la polvere"] },
  { L: 9, q: "Che differenza c'è tra potenza ed energia?", o: ["La potenza è la rapidità del trasferimento, l'energia la quantità trasferita", "Sono la stessa cosa", "La potenza è la quantità, l'energia la rapidità"] },
  { L: 9, q: "Che cosa serve perché l'energia sia resa disponibile?", o: ["Che l'agente donante sia già teso", "Che il paziente sia già teso", "Che non ci sia calore"] },
  { L: 9, q: "Quale frase è corretta secondo il corso?", o: ["L'energia non si trasforma, si trasporta e si scambia", "L'energia si trasforma da una forma all'altra", "L'energia si consuma e sparisce"] },
  { L: 9, q: "Dove finisce l'energia che sembra perduta?", o: ["Nell'ambiente, trasportata dal calore prodotto", "Viene distrutta", "Torna all'agente"] },
  { L: 9, q: "Che rapporto c'è tra calore ed energia?", o: ["Il calore non è energia, la trasporta", "Il calore è una forma di energia", "Il calore distrugge l'energia"] },

  { L: 11, q: "Che cosa rappresentano le aree sul pavimento?", o: ["Gli accoppiatori", "Le Forze della Natura", "L'energia"] },
  { L: 11, q: "Che cosa rappresentano i coriandoli?", o: ["L'energia", "Il calore", "L'acqua"] },
  { L: 11, q: "Chi porta via i coriandoli caduti a terra?", o: ["I bambini calore", "I bambini acqua", "I bambini rotazione"] },
  { L: 11, q: "Nella turbina ad acqua, chi è l'agente?", o: ["L'acqua", "La rotazione", "Il calore"] },
  { L: 11, q: "Nella pompa meccanica, chi è l'agente?", o: ["La rotazione", "L'acqua", "Il calore"] },
  { L: 11, q: "Passando dalla turbina alla pompa, quale processo non si inverte?", o: ["La produzione di calore", "Il ruolo dell'acqua", "Il ruolo della rotazione"] },
  { L: 11, q: "Nel diagramma di processo, che cosa succede al secondo agente?", o: ["Viene pompato da un livello basso a uno alto", "Scende da un livello alto a uno basso", "Resta sempre allo stesso livello"] },
  { L: 11, q: "Quant'è l'efficienza del WindMill disegnato alla lavagna?", o: ["5 per cento", "50 per cento", "100 per cento"] }
);

FIS_ORAL.push(
  { L: 7, q: "Perché l'acqua è l'archetipo delle Forze fluid-like?",
    a: ["Mostra bene tutti gli aspetti: intensità, quantità, potenza.", "Intensità: altezza e pressione; tensione: differenza di pressione.", "Quantità: accumulo, trasporto, produzione e distruzione.", "Potenza: da un dislivello, da una differenza di pressione, da una corrente."],
    d: "L'acqua è l'archetipo perché in lei si vedono bene tutti gli aspetti di una Forza della Natura. L'intensità è data dall'altezza e dalla pressione, e la tensione è la differenza di pressione, che si può creare con una pompa. La quantità si misura come volume e ha tre aspetti: l'accumulo, come in un lago, il trasporto, come nella corrente di un fiume, e la produzione e distruzione, come nella fotosintesi o nell'elettrolisi. Infine c'è la potenza: l'acqua che cade aziona le turbine.",
    r: "È lo stesso schema di intensità, estensione e potenza visto con la pioggia. Qui l'estensione diventa una quantità." },
  { L: 7, q: "Che cosa sono intensità, tensione e quantità estensiva nella fisica macroscopica?",
    a: ["Intensità: livello o potenziale.", "Tensione: differenza di potenziale.", "Quantità estensiva: contenuta nei materiali, può fluire, a volte essere creata o distrutta.", "Esempi: fluidi, pressione e volume; calore, temperatura e calorico; elettricità, potenziale elettrico e carica."],
    d: "A ogni Forza della Natura di tipo fluid-like sono associati tre elementi. L'intensità è il livello, o potenziale. La tensione è la differenza di potenziale. La quantità estensiva si può immaginare contenuta nei materiali e nello spazio: può fluire e in certi casi può essere creata o distrutta. Per esempio, per i fluidi abbiamo la pressione e il volume. Per il calore, la temperatura e il calorico, cioè l'entropia. Per l'elettricità, il potenziale elettrico e la carica elettrica. Per la gravità, il potenziale gravitazionale e la massa.",
    r: "Nella storia invernale lo avevamo già visto: la temperatura era l'intensità, il freddo che si raccoglieva era la quantità." },
  { L: 7, q: "Da che cosa può essere data la potenza dell'acqua?",
    a: ["Da un dislivello: l'acqua che cade aziona le turbine.", "Da una differenza di pressione: la pompa rende l'acqua tesa.", "Da una corrente: la quantità scorre dall'alto verso il basso.", "Dietro il dislivello c'è la gravità, che guida il fluido."],
    d: "La potenza dell'acqua può essere data da un dislivello, da una differenza di pressione o da una corrente. Nel primo caso l'acqua cade e aziona le turbine: contano la corrente e la caduta. Nel secondo una pompa rende l'acqua tesa, e quindi potente, se può scorrere. In generale una quantità è potente se è tesa e scorre, in senso metaforico, da un livello alto a un livello basso. Per renderla potente bisogna invece pomparla dal basso verso l'alto.",
    r: "Essere potente vuol dire poter guidare altri processi: è la stessa idea di causalità della catena dal Sole alla barca a vela." },
  { L: 7, q: "Che cosa ha detto Sadi Carnot?",
    a: ["1824, riflessioni sulla potenza motrice del fuoco.", "Paragona il calore a una cascata.", "Cascata: altezza e quantità di liquido.", "Calore: quantità di calorico e differenza di temperatura."],
    d: "Nel 1824 Sadi Carnot usò l'immagine della cascata per spiegare il calore come Forza della Natura. La potenza motrice di una caduta d'acqua dipende dalla sua altezza e dalla quantità di liquido. Allo stesso modo, la potenza motrice del calore dipende dalla quantità di calorico e da quella che si può chiamare l'altezza della sua caduta, cioè la differenza di temperatura tra i corpi che si scambiano il calorico.",
    r: "È un esempio perfetto di pensiero analogico: esperienze diverse spiegate con la stessa immagine." },
  { L: 7, q: "Che cos'è il pensiero analogico applicato alle Forze della Natura?",
    a: ["Tutte le forze sono legate a tensioni.", "Tutte hanno estensione o quantità.", "La quantità si immagazzina, fluisce, a volte si produce o si distrugge.", "Se fluisce in una tensione, la forza è un agente potente o un paziente.", "Le stesse idee valgono per tutte: diventano simili nella mente."],
    d: "La nostra immaginazione applica lo stesso quadro a tutte le Forze della Natura. Tutte sono legate a tensioni e hanno un aspetto di estensione o quantità. Possiamo immaginare che la quantità sia immagazzinata, che fluisca e che a volte sia prodotta o distrutta. Quando questo avviene in una tensione, cioè fra due luoghi di diverso potenziale, le forze sono agenti potenti o pazienti. Poiché queste idee si trasferiscono a tutte le forze, tenendo conto delle peculiarità, le forze diventano simili nella nostra mente. Questo è il pensiero analogico.",
    r: "L'analogia si crea quando descriviamo esperienze diverse con le stesse immagini. L'immagine più usata è la cascata." },

  { L: 8, q: "Come funziona la pala eolica che accende una lampadina?",
    a: ["Dispositivi: pale, ingranaggi, dinamo, LED.", "Forze: Vento, Rotazione, Rotazione, Elettricità, Luce.", "Il Vento deve essere intenso.", "La dinamo pompa l'Elettricità, non la produce.", "Il circuito deve essere chiuso."],
    d: "Nella pala eolica ci sono quattro dispositivi: le pale, gli ingranaggi, la dinamo e il LED. Tra un dispositivo e l'altro agiscono le Forze della Natura. Il Vento, che deve essere intenso, fa ruotare le pale e rende intensa la Rotazione. La Rotazione passa attraverso gli ingranaggi e arriva alla dinamo, che pompa l'Elettricità. L'Elettricità fluisce solo se il circuito è chiuso, e nel LED genera la Luce. Un punto importante: il generatore non produce elettricità, la fa scorrere.",
    r: "Ogni dispositivo è un accoppiatore, cioè un luogo in cui due forze si incontrano: un agente cede energia a un paziente." },
  { L: 8, q: "Che differenza c'è tra dispositivi e Forze della Natura in un sistema?",
    a: ["Dispositivi: le parti materiali.", "Forze: ciò che agisce fra i dispositivi.", "Lo stesso dispositivo riceve una forza e ne attiva un'altra."],
    d: "I dispositivi sono le parti materiali del sistema, quelle che si vedono e si toccano: pale, ingranaggi, dinamo e LED. Le Forze della Natura sono invece ciò che agisce fra i dispositivi: Vento, Rotazione, Elettricità e Luce. Ogni dispositivo riceve una forza e ne attiva un'altra. Per esempio, la dinamo riceve la Rotazione e pompa l'Elettricità.",
    r: "Per vedere le forze serve l'inversione figura-sfondo: i dispositivi passano sullo sfondo e le forze diventano le figure." },

  { L: 9, q: "Che cos'è l'inversione figura-sfondo?",
    a: ["In inglese Figure Ground Reversal, FGR.", "Di solito gli oggetti sono le figure, su uno sfondo di intensità.", "Con l'inversione gli oggetti vanno sullo sfondo.", "Appaiono nuove figure: gli agenti."],
    d: "Di solito gli oggetti materiali sono le figure che vediamo muoversi, su uno sfondo di intensità, cioè un panorama di potenziali. Con l'inversione figura-sfondo, gli oggetti visibili vengono spostati sullo sfondo nella nostra mente. Su questo nuovo sfondo appaiono altre figure, che possiamo immaginare come agenti. Sono entità nuove, i «fantasmini nella macchina» del video Perpetuum Mobile di Marion Deichmann.",
    r: "È lo stesso cambio di prospettiva con cui dietro la pioggia vediamo l'acqua. E nel Teatro la turbina diventa lo sfondo su cui agiscono i bambini." },
  { L: 9, q: "Che cosa sono agente e paziente?",
    a: ["Il potere si riconosce quando due forze interagiscono.", "Agente: forza causale, dà energia, la sua tensione si abbassa.", "Paziente: subisce, riceve energia, la sua tensione sale.", "Si incontrano negli accoppiatori."],
    d: "Il potere di una Forza della Natura si riconosce quando due forze interagiscono. La forza causale si chiama agente, quella che subisce si chiama paziente. Nell'interazione l'agente dà una certa quantità di energia al paziente. Così la tensione dell'agente si abbassa, mentre quella del paziente sale. L'incontro avviene in luoghi o oggetti che chiamiamo accoppiatori, perché lì le forze si accoppiano. Per esempio, l'elettricità interagisce con l'acqua oppure con la luce.",
    r: "Nella pala eolica, le pale sono l'accoppiatore: il Vento è l'agente e la Rotazione è il paziente." },
  { L: 9, q: "Che differenza c'è tra potenza ed energia?",
    a: ["Energia: quanta polvere è passata.", "Potenza: con che rapidità passa.", "Stessa potenza per più tempo, più energia trasferita."],
    d: "L'energia è la quantità che l'agente ha rilasciato al paziente. La potenza indica la rapidità con cui l'energia viene trasferita durante l'interazione. Nel video Perpetuum Mobile l'energia è rappresentata come polvere: la potenza è la rapidità del flusso di polvere, l'energia è la polvere che possiamo raccogliere in un contenitore dopo un certo periodo di tempo.",
    r: "All'inizio la potenza era la capacità di causare, legata a intensità ed estensione. Ora la leggiamo come rapidità dello scambio di energia." },
  { L: 9, q: "A quali condizioni l'energia può essere fornita?",
    a: ["L'agente donante deve essere già teso.", "Calore ad alta temperatura, volano veloce, sostanze in tensione chimica nella batteria.", "Donatore si rilassa, ricevitore si tende.", "Non si può usare energia se non è stata fornita."],
    d: "L'energia può essere resa disponibile solo quando l'agente donante è teso, e la tensione deve esserci già prima dell'interazione. Per esempio, il calore deve essere ad alta temperatura, un volano deve ruotare rapidamente, e in una batteria servono sostanze in tensione chimica per generare una tensione elettrica. Quando l'energia passa, il donatore si rilassa e il ricevitore si tende. Il donatore fornisce potenza e il ricevitore la utilizza: è impossibile usare energia se non è stata fornita.",
    r: "La tensione è una differenza di intensità: senza polarità e senza dislivello, nessuna forza può agire." },
  { L: 9, q: "Quali sono le proprietà generali dell'energia?",
    a: ["Si scambia quando le forze interagiscono.", "Si trasporta: le quantità estensive sono portatrici di energia.", "Si immagazzina, immagazzinando le forze.", "Non si crea e non si distrugge.", "Non si trasforma: non ci sono forme di energia.", "Il calore non è energia."],
    d: "L'energia è la quantità che immaginiamo venga scambiata quando le Forze della Natura interagiscono. Può essere trasportata, perché gli aspetti estensivi delle forze sono portatori di energia. Può essere immagazzinata, immagazzinando le forze. Non può essere né creata né distrutta. Se sembra che se ne perda, è perché è stata utilizzata per produrre calore, e alla fine si disperde nell'ambiente trasportata dal calore. Attenzione a due punti. Il calore non è energia. E non è opportuno parlare di forme di energia: l'energia non si trasforma, è sempre la stessa sostanza fluid-like.",
    r: "Nel Teatro si vede bene: i coriandoli caduti a terra non spariscono, li portano via i bambini calore." },

  { L: 11, q: "Che cos'è il Teatro delle Forze della Natura?",
    a: ["Comunica la comprensione delle forze con il corpo.", "Aree sul pavimento: accoppiatori, collegati da percorsi.", "Bambini: le Forze della Natura, tese o rilassate.", "Coriandoli: l'energia.", "Bambini calore: portano via i coriandoli caduti."],
    d: "Il Teatro delle Forze della Natura comunica con l'aiuto del corpo la nostra comprensione delle forze e di ciò che esse attraversano, in modo schematico, metaforico e narrativo. Sul pavimento si disegnano delle aree, che sono i luoghi di incontro, cioè gli accoppiatori, collegate da percorsi. I bambini rappresentano le diverse forze ed esprimono stati di tensione fisica. Portano dei coriandoli, che sono l'energia, e li cedono ad altri bambini nei luoghi di incontro. I coriandoli che cadono non si perdono: li raccolgono i bambini calore appena nati.",
    r: "Si collega alla mimesi della prima lezione, quando abbiamo pensato di esprimere il Vento con il corpo." },
  { L: 11, q: "Descriva il Teatro della turbina ad acqua.",
    a: ["La turbina è lo sfondo e il luogo di incontro.", "Bambini acqua tesi, pieni di energia.", "Danno coriandoli ai bambini rotazione, che si tendono.", "I bambini acqua si rilassano.", "Una parte cade: la prendono i bambini calore."],
    d: "La turbina, cioè la ruota idraulica, diventa lo sfondo su cui le forze appaiono come agenti. I bambini acqua arrivano tesi e portano molta energia. Nella turbina incontrano i bambini rotazione, che sono rilassati. Durante l'incontro danno loro i coriandoli: i bambini rotazione si tendono, i bambini acqua si rilassano. Una parte dell'energia cade a terra e viene utilizzata e portata via dai bambini calore che appaiono.",
    r: "È la metafora della cascata: l'acqua scende da un livello alto a uno basso e pompa la rotazione da un livello basso a uno alto." },
  { L: 11, q: "Che differenza c'è tra turbina e pompa meccanica? Che cosa non si inverte?",
    a: ["La pompa è il dispositivo inverso della ruota idraulica.", "Turbina: l'acqua dà energia alla rotazione.", "Pompa: la rotazione dà energia all'acqua.", "Non si inverte la produzione di calore."],
    d: "La pompa meccanica è il dispositivo inverso della ruota idraulica. Nella turbina l'acqua è l'agente e la rotazione il paziente. Nella pompa è il contrario: i bambini rotazione, tesi, danno energia ai bambini acqua. C'è però un processo che non si inverte: la produzione di calore. In entrambi i casi i coriandoli cadono a terra e non sono più riutilizzabili. L'energia man mano esce dal processo e viene prodotto sempre più calore.",
    r: "Questo spiega anche la macchina perpetua: a ogni passaggio una parte dell'energia se ne va con il calore." },
  { L: 11, q: "Che cos'è un diagramma di processo e quali elementi contiene?",
    a: ["Riquadro: il dispositivo, elemento materiale sullo sfondo.", "Frecce verticali: livelli o potenziali.", "Frecce rosse: flussi delle quantità fluid-like.", "Frecce verdi: energia trasportata, resa disponibile e usata.", "Simboli per produzione, distruzione e accumulo."],
    d: "Il diagramma di processo rappresenta un'interazione tra Forze della Natura, come se guardassimo il Teatro dall'alto. Il dispositivo è un riquadro, che fa da sfondo. Le frecce verticali indicano i livelli, cioè i potenziali. Le frecce rosse indicano i flussi delle quantità fluid-like. L'energia è indicata in verde: quella trasportata, quella resa disponibile e quella utilizzata. Ci sono anche simboli per la produzione, la distruzione e l'accumulo. Il primo agente scende da un livello alto a uno basso; il secondo viene pompato da un livello basso a uno alto. I diagrammi si possono concatenare.",
    r: "Alla base c'è sempre l'immagine della cascata, con livelli, tensioni, correnti e interazioni tra agente e paziente." },
  { L: 11, q: "Descriva il diagramma di processo del WindMill.",
    a: ["Quattro riquadri: pale, ingranaggi, dinamo, LED.", "Flussi: Vento, Rotazione, Rotazione, Elettricità, Luce.", "In ogni dispositivo si produce anche calore.", "Alla lavagna: 100 di energia dal Vento, 5 alla Luce: efficienza 5 per cento."],
    d: "Il diagramma del WindMill è una catena di quattro riquadri: pale, ingranaggi, dinamo e LED. Il Vento entra nelle pale, la Rotazione passa dalle pale agli ingranaggi e poi alla dinamo, l'Elettricità va dalla dinamo al LED, e dal LED esce la Luce. In ogni dispositivo una parte dell'energia serve a produrre calore. Nell'esempio alla lavagna il Vento porta 100 di energia e la Luce ne porta via 5: l'efficienza è quindi del 5 per cento.",
    r: "L'energia che manca non è distrutta: una parte resta al Vento e alle altre forze che escono, il resto se ne va con il calore." },
  { L: 11, q: "Come farebbe il diagramma di una ventolina azionata dalla luce e di una torcia elettrica?",
    a: ["Esercizi di gruppo: le slide non danno la soluzione, questa è ricavata dalle regole.", "Ventolina: Luce, Elettricità, Rotazione, Vento.", "Torcia: sostanze chimiche della batteria, Elettricità, Luce.", "In ogni dispositivo si produce calore."],
    d: "Per la ventolina parto dalla Luce, che nel pannello rende tesa l'Elettricità. Nel motore l'Elettricità è l'agente e la Rotazione il paziente. Nelle pale la Rotazione mette in movimento l'aria, cioè il Vento. Per la torcia parto dalla batteria: le sostanze in tensione chimica rendono tesa l'Elettricità, che nella lampadina genera la Luce. In ogni dispositivo disegno i livelli, i flussi, l'energia ceduta e quella ricevuta, e una parte di energia che va a produrre calore.",
    r: "La ventolina è quasi la pala eolica al contrario: lì si va dal Vento alla Luce, qui dalla Luce al Vento." }
);

FIS_ORDER.push(
  { L: 7, t: "L'acqua: gli aspetti nell'ordine delle slide", steps: ["Intensità e tensione", "Quantità: accumulo", "Quantità: trasporto", "Quantità: produzione e distruzione", "Potenza"] },
  { L: 8, t: "I dispositivi della pala eolica", steps: ["Pale", "Ingranaggi", "Dinamo", "LED"] },
  { L: 8, t: "Le Forze della pala eolica", steps: ["Vento", "Rotazione", "Elettricità", "Luce"] },
  { L: 9, t: "La macchina di Marion Deichmann", steps: ["Luce", "Elettricità", "Pompa", "Acqua", "Ruota idraulica"] },
  { L: 9, t: "Un'interazione", steps: ["L'agente è già teso", "Agente e paziente si incontrano nell'accoppiatore", "L'agente cede energia", "L'agente è rilassato, il paziente è teso"] },
  { L: 11, t: "Il Teatro della turbina", steps: ["I bambini acqua arrivano tesi con i coriandoli", "Incontrano i bambini rotazione nella turbina", "Cedono i coriandoli e si rilassano", "I bambini calore portano via i coriandoli caduti"] }
);

Object.assign(FIS_SUM, {
  7: [
    { t: "In breve", p: ["L'**acqua** mostra in modo chiaro intensità, quantità e potenza. Le stesse idee si applicano per **analogia** a tutte le Forze della Natura."] },
    { t: "Intensità, tensione, quantità", p: ["**Intensità** = livello o **potenziale**. **Tensione** = differenza di potenziale. **Quantità estensiva** = ciò che sta nei materiali e nello spazio, può fluire e a volte essere creato o distrutto."],
      f: ["**Fluidi** · pressione · volume", "**Elettricità** · potenziale elettrico · carica elettrica", "**Calore** · temperatura · calorico (entropia)", "**Sostanze** · potenziale chimico · quantità di sostanza", "**Moto lineare** · velocità · quantità di moto", "**Rotazione** · velocità angolare · momento angolare", "**Gravità** · potenziale gravitazionale · massa"] },
    { t: "L'acqua", p: ["**Intensità**: altezza e pressione. Una pompa crea la differenza di pressione, cioè la tensione idraulica.", "**Quantità**: accumulo (laghi, misura in volume), trasporto (correnti), produzione e distruzione (fotosintesi, elettrolisi, evaporazione, condensazione).", "**Potenza**: da un dislivello, da una differenza di pressione, da una corrente."] },
    { t: "Quando una forza è potente", p: ["Quando è **tesa** e scorre, in senso metaforico, **dall'alto verso il basso**. Per renderla potente la si **pompa** dal basso verso l'alto."] },
    { t: "Sadi Carnot, 1824", p: ["Il calore è come una **cascata**. La potenza della cascata dipende da altezza e quantità di liquido; quella del calore da **differenza di temperatura** e **quantità di calorico**."] }
  ],
  8: [
    { t: "In breve", p: ["Il Vento può **pompare l'acqua** e **attivare l'elettricità**. La pala eolica mostra una catena di Forze della Natura."] },
    { t: "Dispositivi e forze", p: ["I **dispositivi** sono le parti materiali. Le **Forze della Natura** agiscono fra un dispositivo e l'altro."],
      f: ["Vento → **pale** → Rotazione → **ingranaggi** → Rotazione → **dinamo** → Elettricità → **LED** → Luce"] },
    { t: "Come funziona", p: ["Il Vento deve essere **intenso** per rendere intensa la Rotazione. La dinamo, con la Rotazione, **pompa** l'Elettricità, che fluisce solo se il **circuito è chiuso** e genera la Luce.", "Attenzione: il generatore **non produce** elettricità, la **fa scorrere**."] }
  ],
  9: [
    { t: "In breve", p: ["Quando due forze interagiscono, un **agente** cede **energia** a un **paziente**. La **potenza** è la rapidità dello scambio."] },
    { t: "Vedere gli agenti", p: ["Con l'**inversione figura-sfondo** (Figure Ground Reversal) gli oggetti passano sullo sfondo e appaiono gli **agenti**. Ogni agente ha una **quantità** (la sua dimensione) e una **tensione**."] },
    { t: "Agente e paziente", p: ["L'**agente** è la forza causale: cede energia e **si rilassa**. Il **paziente** la riceve e **si tende**. Si incontrano negli **accoppiatori**."] },
    { t: "Potenza ed energia", p: ["Nel video Perpetuum Mobile l'energia è **polvere**."], f: ["**Potenza** · rapidità con cui passa la polvere", "**Energia** · quanta polvere è passata"] },
    { t: "Quando si può fornire energia", p: ["Solo se l'agente donante è **già teso**: calore ad alta temperatura, volano veloce, sostanze in tensione chimica nella batteria. **Non si può usare energia che non è stata fornita.**"] },
    { t: "Proprietà dell'energia", p: ["Si **scambia**, si **trasporta**, si **immagazzina**. **Non si crea e non si distrugge**. Alla fine si disperde nell'ambiente, trasportata dal calore prodotto.", "Due punti da non sbagliare: **il calore non è energia** e **l'energia non si trasforma**, quindi non si parla di forme di energia."] }
  ],
  11: [
    { t: "In breve", p: ["Il **Teatro** fa vivere i processi col corpo. Il **diagramma di processo** è come il Teatro visto dall'alto."] },
    { t: "Gli elementi del Teatro", p: ["Serve a comunicare le Forze della Natura in modo schematico, metaforico e narrativo."],
      f: ["**Aree sul pavimento** · accoppiatori", "**Percorsi** · strade delle forze fluid-like", "**Bambini** · Forze della Natura, tese o rilassate", "**Coriandoli** · energia", "**Bambini calore** · portano via i coriandoli caduti"] },
    { t: "Turbina e pompa", p: ["**Turbina**: i bambini acqua, tesi, danno energia ai bambini rotazione.", "**Pompa meccanica**: il contrario, la rotazione dà energia all'acqua.", "Non si inverte la **produzione di calore**: i coriandoli cadono in entrambi i casi e non sono più riutilizzabili."] },
    { t: "Il diagramma di processo", p: ["Si basa sulla **cascata**: il primo agente scende da un livello alto a uno basso e pompa il secondo da un livello basso a uno alto."],
      f: ["**Riquadro** · dispositivo, sullo sfondo", "**Frecce verticali** · livelli, potenziali", "**Frecce rosse** · flussi di quantità fluid-like", "**Verde** · energia trasportata, resa disponibile, usata"] },
    { t: "Il WindMill alla lavagna", p: ["Pale, ingranaggi, dinamo e LED in catena; in ogni dispositivo si produce anche calore."], f: ["**Efficienza** · 5 su 100 = 5%"] },
    { t: "Esercizi di gruppo", p: ["Il professore propone tre diagrammi: ventolina azionata dalla luce, torcia elettrica, macchina perpetua. Le soluzioni non sono nelle slide; queste sono ricavate dalle regole."],
      f: ["**Ventolina** · Luce → Elettricità → Rotazione → Vento", "**Torcia** · sostanze chimiche → Elettricità → Luce"] }
  ]
});

Object.assign(FIS_AUDIO, {
  7: [
    { t: "Dai processi alle quantità", it: "Nella lezione precedente abbiamo visto che dietro alla pioggia c'è l'acqua. Il professore lo dice anche così. I processi portano, o producono, quantità simili a fluidi. La pioggia porta acqua. La luce porta la sostanza luce. Il vento porta aria. Il fuoco porta calore. Il fulmine porta elettricità. Ogni forza di questo tipo ha un'intensità e una quantità. L'intensità si chiama anche livello, o potenziale. La tensione è una differenza di potenziale. La quantità è una grandezza estensiva. Possiamo immaginarla contenuta nei materiali e nello spazio. Può fluire. In certi casi può essere creata o distrutta." },
    { t: "L'acqua: intensità e quantità", it: "L'acqua è l'archetipo, cioè il modello, di queste sostanze. Cominciamo dall'intensità. Per l'acqua conta l'altezza, e conta la pressione. Con una pompa possiamo creare una differenza di pressione. Questa differenza è la tensione idraulica. Passiamo alla quantità. La quantità ha tre aspetti. Il primo è l'accumulo. Un piccolo lago contiene poca acqua, un grande lago ne contiene molta. La misuriamo come volume. Il secondo aspetto è il trasporto. È il flusso, cioè la corrente. Il terzo aspetto è la produzione e la distruzione. Succede nei processi chimici, come la fotosintesi e l'elettrolisi. Il professore mostra anche l'evaporazione e la condensazione." },
    { t: "L'acqua: la potenza", it: "Quando l'acqua è potente? Il professore mostra tre casi. Nel primo caso c'è un dislivello. L'acqua cade e aziona le turbine. La corrente e la caduta danno la potenza della cascata. Nel secondo caso c'è una differenza di pressione. Una pompa rende l'acqua tesa, e quindi potente, se può scorrere. Nel terzo caso c'è una corrente. Una quantità che scorre ed è tesa può guidare altri processi. Lo fa quando scende da un livello alto a un livello basso. E come si rende potente una forza? Si fa il contrario. Si pompa la sua quantità dal basso verso l'alto." },
    { t: "Sadi Carnot e la cascata del calore", it: "Questa immagine ha una storia. Nel 1824 lo scienziato Sadi Carnot la usa per spiegare il calore. Carnot dice così. La potenza di una caduta d'acqua dipende da due cose. Dipende dall'altezza, e dalla quantità di liquido. Per il calore vale lo stesso. La potenza dipende dalla quantità di calorico, e dall'altezza della sua caduta. Ma che cos'è l'altezza, per il calore? È la differenza di temperatura. Quindi il calore è come una cascata. Scende da una temperatura alta a una temperatura bassa." },
    { t: "Il pensiero analogico", it: "Ora mettiamo insieme le idee. Tutte le Forze della Natura sono legate a tensioni. Tutte hanno un aspetto di estensione o di quantità. La quantità si può immagazzinare, può fluire, e a volte si può produrre o distruggere. Quando tutto questo avviene in una tensione, la forza diventa un agente potente, oppure un paziente. Queste idee valgono per l'acqua, per il calore, per l'elettricità e per le altre forze. Per questo, nella nostra mente, le forze diventano simili. Questo modo di pensare si chiama pensiero analogico. All'esame puoi usarlo per collegare quasi tutti gli argomenti." }
  ],
  8: [
    { t: "Che cosa può fare il Vento", it: "Torniamo al Vento, da cui siamo partiti. Questa volta la domanda è: che cosa può fare il Vento? Può pompare l'acqua, come nei mulini a vento. E può attivare l'elettricità, come nelle pale eoliche. In aula abbiamo osservato una piccola pala eolica che accende una lampadina. All'inizio c'è il Vento. Alla fine c'è la Luce. Vediamo che cosa succede in mezzo." },
    { t: "I dispositivi e le forze", it: "Per prima cosa distinguiamo i dispositivi dalle forze. I dispositivi sono le parti materiali. Sono quattro. Le pale. Gli ingranaggi. La dinamo. E la lampadina a led. Le Forze della Natura agiscono fra questi dispositivi. Prima delle pale c'è il Vento. Dopo le pale c'è la Rotazione. Dopo gli ingranaggi c'è ancora la Rotazione. Dopo la dinamo c'è l'Elettricità. Dopo la lampadina c'è la Luce. Impara questa catena: Vento, Rotazione, Elettricità, Luce." },
    { t: "Come funziona la pala eolica", it: "Ora raccontiamo il funzionamento. Per accendere la lampadina serve il Vento. Il Vento deve essere intenso, così fa ruotare le pale e rende intensa la Rotazione. La Rotazione arriva alla dinamo, che è un generatore. La dinamo pompa l'Elettricità. L'Elettricità fluisce solo se il circuito è chiuso. Poi l'Elettricità genera la Luce nella lampadina. Attenzione a un errore comune. Il generatore non produce l'elettricità. La fa scorrere. È come una pompa per l'acqua. Anche la pompa non crea l'acqua, ma la mette in movimento." }
  ],
  9: [
    { t: "Vedere le forze", it: "Il professore ci mostra il video di Marion Deichmann, del 2014. Un inventore cerca di costruire una macchina perpetua. La luce aziona l'elettricità. L'elettricità aziona una pompa. La pompa aziona l'acqua. L'acqua aziona una ruota idraulica. Di solito guardiamo le parti materiali che si muovono. Ma la nostra mente può fare un'altra cosa. Può spostare gli oggetti sullo sfondo. Allora appaiono nuove figure, che agiscono nella macchina. Questa operazione si chiama inversione figura sfondo. Le nuove figure si chiamano agenti." },
    { t: "Che cos'è un agente", it: "Un agente ha le caratteristiche di una Forza della Natura. Ha una dimensione. Questo è l'aspetto della quantità. Per esempio, c'è una quantità di liquido, di calore o di elettricità. E ha un certo grado di tensione. Questo è l'aspetto dell'intensità. Per esempio, sentiamo differenze di pressione, di temperatura o di velocità. Quindi, per descrivere un agente, dì sempre due cose. Quanto è grande, e quanto è teso." },
    { t: "Agente e paziente", it: "Il potere di una forza si riconosce quando due forze interagiscono. Una forza causa, l'altra subisce. La forza che causa si chiama agente. La forza che subisce si chiama paziente. Nell'incontro, l'agente dà una certa quantità di energia al paziente. Che cosa succede alle tensioni? L'agente cede energia e si rilassa. Il paziente riceve energia e si tende. Le due forze si incontrano in un luogo, o in un oggetto. Questo luogo si chiama accoppiatore. Nella pala eolica, per esempio, le pale sono un accoppiatore. Lì il Vento è l'agente, e la Rotazione è il paziente." },
    { t: "Potenza ed energia", it: "Qui c'è una distinzione molto importante. Nel video l'energia è rappresentata come polvere. La polvere passa dall'agente al paziente. L'energia è la quantità di polvere che è passata. Potremmo raccoglierla in un contenitore e misurarla. La potenza invece è la rapidità con cui passa la polvere. Ripetiamo la definizione. La potenza indica la rapidità con cui l'energia viene trasferita da agente a paziente, durante un'interazione." },
    { t: "Quando si può fornire energia", it: "L'energia non è sempre disponibile. L'agente che la dona deve essere teso. E la tensione deve esserci già prima dell'incontro. Il professore fa tre esempi. Il calore deve essere ad alta temperatura. Un volano deve ruotare rapidamente. In una batteria servono sostanze in tensione chimica. Il primo agente è il donatore, e fornisce potenza. Il secondo è il ricevitore, e utilizza quella potenza. C'è una regola da ricordare. È impossibile usare energia, se non è stata fornita." },
    { t: "Le proprietà dell'energia", it: "Vediamo le proprietà dell'energia. L'energia può essere scambiata, quando le forze interagiscono. Può essere trasportata. A trasportarla sono le quantità, come l'acqua o l'elettricità. Può essere immagazzinata, immagazzinando le Forze della Natura. E non può essere né creata né distrutta. A volte sembra che si perda. In realtà è stata usata per produrre calore. Alla fine si disperde nell'ambiente, trasportata dal calore. Ora due punti da non sbagliare all'esame. Primo: il calore non è energia. Secondo: l'energia non si trasforma. Per questo il professore preferisce non parlare di forme di energia. È sempre la stessa sostanza, che viene trasportata e scambiata." }
  ],
  11: [
    { t: "Il Teatro delle Forze della Natura", it: "Il Teatro delle Forze della Natura racconta i processi con il corpo. Sul pavimento della sala si segnano delle aree. Ogni area è un luogo di incontro, cioè un accoppiatore. Le aree sono collegate da percorsi. I bambini rappresentano le Forze della Natura. Con il corpo mostrano se sono tesi o rilassati. In mano hanno dei coriandoli. I coriandoli sono l'energia. Nei luoghi di incontro i bambini cedono i coriandoli ad altri bambini. Alcuni coriandoli cadono a terra, ma non si perdono. Li raccolgono i bambini calore, che nascono in quel momento, e li portano via." },
    { t: "La turbina ad acqua", it: "Facciamo l'esempio della turbina, cioè della ruota idraulica. La turbina è lo sfondo, ed è il luogo di incontro. I bambini acqua arrivano tesi, e portano molta energia. I bambini rotazione arrivano rilassati. Nella turbina i bambini acqua danno i coriandoli ai bambini rotazione. I bambini rotazione diventano tesi. I bambini acqua si rilassano. Una parte dei coriandoli cade a terra. La portano via i bambini calore." },
    { t: "La pompa: che cosa non si inverte", it: "Adesso giriamo la situazione. La pompa meccanica è il dispositivo inverso della ruota idraulica. Qui sono i bambini rotazione ad arrivare tesi. Danno energia ai bambini acqua. Quindi l'agente è la rotazione, e il paziente è l'acqua. Il professore fa una domanda. Quale processo non si è invertito? La risposta è: la produzione di calore. In entrambi i casi i coriandoli cadono a terra, e non si possono più riutilizzare. L'energia esce un po' alla volta dal processo, e si produce sempre più calore." },
    { t: "La metafora della cascata", it: "Per disegnare i processi usiamo ancora la cascata. La caduta dell'acqua è il prototipo delle Forze della Natura. In questa immagine c'è tutto. Ci sono livelli e tensioni. Ci sono sostanze fluide, contenitori e correnti. E ci sono le interazioni tra agente e paziente. Il primo agente, l'acqua, scende da un livello alto a un livello basso. Il secondo agente, la rotazione, viene pompato da un livello basso a un livello alto. Uno scende, l'altro sale." },
    { t: "Il diagramma di processo", it: "Il diagramma di processo è come il Teatro visto dall'alto. Il dispositivo è un riquadro, sullo sfondo. Le frecce verticali indicano i livelli, cioè i potenziali. Le frecce rosse indicano i flussi delle quantità. L'energia è disegnata in verde. Può essere trasportata, resa disponibile oppure usata. Ci sono anche simboli per la produzione, la distruzione e l'accumulo. I diagrammi si possono mettere in catena, uno dopo l'altro. E lo stesso vale per il Teatro." },
    { t: "La pala eolica alla lavagna", it: "In aula il professore ha disegnato il diagramma della pala eolica. Ci sono quattro riquadri in catena. Pale, ingranaggi, dinamo e lampadina. In ogni riquadro una parte dell'energia serve a produrre calore. All'inizio il Vento porta cento parti di energia. Alla fine la Luce ne porta via cinque. L'efficienza è quindi del cinque per cento. Poi ci sono tre esercizi di gruppo. Una ventolina azionata dalla luce, una torcia elettrica e la macchina perpetua. Le slide non danno la soluzione, ma possiamo ricavarla dalle regole. Nella ventolina la catena è: Luce, Elettricità, Rotazione, Vento. Nella torcia si parte dalle sostanze chimiche della batteria. Poi c'è l'Elettricità, e infine la Luce." }
  ]
});
