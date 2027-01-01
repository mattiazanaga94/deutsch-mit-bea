// ===== Fisica · lezioni 5 e 6: la storia di Inpu completa («Quando il cielo e la terra furono creati», H. U. e R. Fuchs) e le due «Sintesi AI» delle lezioni =====
// Solo contenuti dei tre PDF. Ciò che è già nelle slide non è ripetuto. La storia è riassunta, non riportata.
FIS_VOC.push(
  ["Ra", "", "Nel mito egizio, il dio Sole: la notte attraversa in barca il mondo sotterraneo e al mattino risorge a est", 5],
  ["velocità del vento", "", "È la misura dell'intensità del vento; da sola non basta, perché gli effetti dipendono anche dall'estensione", 5],
  ["estensione temporale", "", "Quanto dura un processo, per esempio una pioggia che continua per settimane", 5],
  ["estensione spaziale", "", "Quanta area copre un processo, per esempio tutta la valle o solo una parte", 5]
);

FIS_CLOZE.push(
  { L: 5, t: "La storia di Inpu", s: "Il {vento} sta tra il cielo e la terra e impedisce al {cielo} di cadere." },
  { L: 5, t: "La storia di Inpu", s: "Doveva esserci il {buio} perché ci fosse la {luce}." },
  { L: 5, t: "Partire dall'esperienza", s: "Con i bambini si parte dalle Forze {primarie} e dall'esperienza {diretta}; le sette forze fondamentali arrivano dopo." },
  { L: 5, t: "Parlare di intensità", s: "Di un'intensità si dice che è {alta} o {bassa}, non che è tanta o poca." },
  { L: 5, t: "Intensità ed estensione", s: "Intensità ed estensione sono {indipendenti}: può piovere debolmente su un'area {grande}." },
  { L: 5, t: "Misurare il vento", s: "L'intensità del vento si misura in termini di {velocità}." },
  { L: 5, t: "Potenza", s: "Se raddoppia solo l'intensità, la potenza {raddoppia}. Se raddoppiano intensità ed estensione, diventa {quattro|4} volte maggiore." },
  { L: 5, t: "Tensione", s: "Caldo dentro e freddo fuori producono una tensione {termica}." },
  { L: 6, t: "Quantità e intensità", s: "La stessa quantità di freddo in uno spazio piccolo ha un'intensità {maggiore}; in uno spazio grande ha un'intensità {minore}." },
  { L: 6, t: "Potenza delle forze fluid-like", s: "La potenza di una forza fluid-like dipende dalla {quantità} e dall'{intensità}." },
  { L: 6, t: "Forze fluid-like", s: "Le forze fluid-like esistono anche quando non sono {attive}." },
  { L: 6, t: "Equilibrio termico", s: "Il calore dei camini non deve eliminare il freddo, ma {bilanciarlo}." },
  { L: 6, t: "Due prospettive", s: "Il vento si può vedere come {processo} oppure come {aria} in movimento." }
);

FIS_QUIZ.push(
  { L: 5, q: "Secondo la nonna di Inpu, che cosa impedisce al cielo di cadere sulla terra?", o: ["Il vento", "Il sole", "Il fiume Nilo"] },
  { L: 5, q: "Dove va Ra la sera, nella storia?", o: ["Nel mondo sotterraneo, che attraversa in barca", "In fondo al Nilo", "Dietro le nuvole, fino al giorno dopo"] },
  { L: 5, q: "Quale frase usa il linguaggio giusto per un'intensità?", o: ["La temperatura è alta", "C'è tanta temperatura", "C'è poca pressione"] },
  { L: 5, q: "Raddoppiano sia l'intensità sia l'estensione. Che cosa succede alla potenza?", o: ["Diventa quattro volte maggiore", "Raddoppia", "Resta uguale"] },
  { L: 5, q: "Si dimezza solo l'estensione. Che cosa succede alla potenza?", o: ["Si dimezza", "Raddoppia", "Resta uguale"] },
  { L: 5, q: "Perché uno tsunami relativamente basso può essere molto pericoloso?", o: ["Perché è molto esteso", "Perché è molto freddo", "Perché dura pochissimo"] },
  { L: 5, q: "Una fiamma ossidrica è un esempio di fuoco…", o: ["piccolo ma molto intenso", "esteso ma poco intenso", "senza potenza"] },
  { L: 6, q: "Stessa quantità di calore in una stanza piccola e in una grande. Dov'è maggiore l'intensità?", o: ["Nella stanza piccola", "Nella stanza grande", "È uguale"] },
  { L: 6, q: "Da che cosa dipende la potenza del freddo?", o: ["Da quantità e intensità insieme", "Solo dall'intensità", "Solo dal vento"] },
  { L: 6, q: "Perché la storia di Little Hollow è un racconto mitico?", o: ["Il freddo e il caldo agiscono come personaggi con intenzioni", "Parla degli dei egizi", "Usa formule e misure"] },
  { L: 6, q: "A che cosa serve soprattutto distinguere tra processi e fluid-like?", o: ["A scopi didattici: la mente può adottare entrambe le prospettive", "A escludere l'acqua dalle Forze della Natura", "A calcolare la temperatura"] }
);

FIS_ORAL.push(
  { L: 5, q: "Perché la storia di Inpu è adatta ai bambini?",
    a: ["Richiama esperienze del corpo: febbre, sete, caldo, pezzuola fresca.", "L'ascolto attiva l'immaginazione e i ricordi.", "Le polarità sono un primo modo di classificare il mondo.", "Il buio non fa paura: serve perché ci sia la luce."],
    d: "Perché parte da esperienze che i bambini conoscono con il corpo: la febbre, la sete, il caldo, il contatto con una pezzuola fresca. Anche senza vivere in quel momento il fenomeno, l'ascolto attiva l'immaginazione e richiama esperienze già fatte, che così si possono ordinare e confrontare. Le polarità, come caldo e freddo o alto e basso, sono un primo modo di classificare il mondo. Inpu immagina perfino di stare in piedi tra la terra e il cielo. E la storia lo aiuta con la paura del buio: il buio deve esserci, perché ci sia la luce, e dopo la notte il sole risorge.",
    r: "È la mente embodied: l'alto e il basso si capiscono perché il nostro corpo sta in piedi." },
  { L: 5, q: "Come cambia la potenza se raddoppiano intensità o estensione? Fai degli esempi.",
    a: ["Raddoppia una sola: la potenza raddoppia.", "Raddoppiano entrambe: quattro volte.", "Se si dimezzano, vale al contrario.", "Esempi: cascata alta con poca acqua, tsunami basso ma esteso, pioggia debole ma lunga."],
    d: "Se raddoppia soltanto l'intensità, o soltanto l'estensione, la potenza raddoppia. Se raddoppiano tutte e due, la potenza diventa quattro volte maggiore. Quando si dimezzano vale il contrario. Quindi un fenomeno può essere potente anche senza essere molto intenso. Una cascata altissima con poca acqua non è per forza più potente delle cascate del Niagara. Uno tsunami relativamente basso è pericoloso perché è molto esteso. E una pioggia non troppo forte fa danni se continua per settimane.",
    r: "Nelle forze fluid-like lo stesso ragionamento si fa con la quantità al posto dell'estensione." },
  { L: 5, q: "Come si misura il vento, e che cosa insegna la scala di Beaufort?",
    a: ["L'intensità si misura come velocità.", "La velocità non basta: conta anche l'area interessata.", "Beaufort: dalla calma all'uragano, grado 12.", "Ogni grado è legato a effetti osservabili: fumo, foglie, rami, mare."],
    d: "L'intensità del vento si misura in termini di velocità. La velocità però non descrive tutta la forza del vento, perché gli effetti dipendono anche da quanto è estesa la zona interessata. La scala di Beaufort, perfezionata nel milleottocentocinque per il vento in mare, arriva fino al grado dodici. A ogni grado associa un intervallo di velocità e degli effetti che si possono osservare: il fumo, le bandiere, la sensazione sul viso, le foglie, i rami, il mare, fino ai danni agli alberi e alle case. È un ottimo modello per i bambini, perché collega l'intensità a effetti che si vedono.",
    r: "È il percorso giusto anche per un laboratorio: prima sensazioni ed effetti, poi polarità e intensità, alla fine le misure." },
  { L: 5, q: "Che cos'è una tensione? Fai degli esempi.",
    a: ["Differenza di intensità tra due luoghi.", "Elastico: due parti tirano in direzioni opposte.", "Tensione termica: caldo dentro, freddo fuori.", "Alta tensione elettrica: differenza tra i cavi e la terra."],
    d: "La tensione è una differenza di intensità tra due luoghi. Un elastico è teso quando due parti esercitano forze in direzioni opposte. Se dentro casa è caldo e fuori è freddo, c'è una tensione termica. Se in due luoghi la pressione è diversa, c'è una tensione di pressione. Anche l'alta tensione elettrica è questo: una grande differenza di intensità tra i cavi sui tralicci e la terra.",
    r: "È la tensione che mette in moto le forze: l'acqua, il calore e l'aria scorrono dal livello alto a quello basso." },
  { L: 6, q: "Che rapporto c'è tra quantità, intensità e spazio? Spiegalo con il freddo.",
    a: ["Stessa quantità, spazio piccolo: intensità maggiore.", "Stessa quantità, spazio grande: intensità minore.", "Altopiano grande, valle piccola e chiusa.", "Potenza: dipende da quantità e intensità insieme."],
    d: "La stessa quantità di freddo, se è concentrata in uno spazio piccolo, ha un'intensità maggiore. Se si distribuisce in uno spazio grande, ha un'intensità minore. Nella storia di Little Hollow l'altopiano è ampio, quindi lì il freddo è meno intenso. La valle è stretta e chiusa, il freddo si raccoglie ed è più intenso. Lo stesso succede con il calore in una stanza piccola o in una stanza grande. La potenza dipende da tutte e due: poco freddo, anche se molto intenso, ha effetti limitati. Tanto freddo intenso è molto più potente.",
    r: "È la stessa differenza che c'è tra calore e temperatura: la quantità e il livello." },
  { L: 6, q: "Perché la storia di Little Hollow è un racconto mitico?",
    a: ["Il freddo e il caldo sono personaggi con intenzioni.", "Entrano, si accumulano, combattono, cedono il posto.", "Nel mito le forze erano divinità o creature simili all'uomo.", "L'equilibrio: il calore bilancia il freddo, non lo elimina."],
    d: "Perché il freddo e il caldo sono personificati: agiscono come personaggi con delle intenzioni. Entrano, si accumulano, combattono e poi cedono il posto all'altra stagione. Nella tradizione mitica quello che oggi chiamiamo Forza della Natura era una divinità o una creatura simile all'uomo. La storia contiene però anche un'idea fisica, l'equilibrio. Il calore dei camini non deve eliminare il freddo, ma bilanciarlo, così le case restano abitabili.",
    r: "Anche nella storia dell'Aquila del Vento si cerca un equilibrio: né troppo vento né nessun vento." },
  { L: 6, q: "Una stessa forza può essere vista sia come processo sia come sostanza?",
    a: ["Sì: la mente passa da una prospettiva all'altra.", "Pioggia: processo, oppure acqua che cade.", "Vento: processo, oppure aria in movimento.", "La distinzione serve soprattutto alla didattica."],
    d: "Sì. La pioggia può essere vista come un processo, oppure come acqua che cade dal cielo. Il vento come un processo, oppure come aria in movimento. Il fuoco come un processo, oppure come calore, che può esistere anche quando il fuoco è spento. Nel primo caso guardo l'intensità, l'estensione e la potenza. Nel secondo caso penso a una sostanza, che occupa spazio, si accumula e fluisce. La distinzione serve soprattutto alla didattica, perché la mente può usare entrambe le prospettive.",
    r: "Dietro alla tempesta c'è l'aria, dietro alla valanga c'è la neve: a ogni processo primario si associa una forza fluid-like." }
);

FIS_ORDER.push(
  { L: 5, t: "Il percorso didattico sul vento", steps: ["Esperienza diretta del vento", "Raccolta di sensazioni ed effetti", "Polarità e intensità", "Quantità, dimensioni e spiegazioni formali"] }
);

FIS_SUM[5].push(
  { t: "La storia di Inpu, per intero", p: ["Inpu ha la **febbre**; la nonna gli racconta la nascita del mondo. Il **vento** sta tra cielo e terra e li tiene separati: finché lo fa, la **vita** va avanti. Inpu ricorda l'immagine vista in un tempio, con Shu in piedi su Geb che sostiene Nut.", "**Ra**, il Sole, la sera va nel mondo sotterraneo a ovest e lo attraversa in barca per risorgere a est. Il **buio** deve esserci perché ci sia la **luce**. Al mattino Inpu sta bene e il sole sorge di nuovo."] },
  { t: "Dalla sintesi: parlare bene di intensità", p: ["Di temperatura, pressione, velocità e luminosità si dice che sono **alte** o **basse**, non tante o poche. Tanto e poco valgono per una **quantità**.", "**Intensità** ed **estensione** sono indipendenti: può piovere poco su un'area grande o molto forte su una zona piccola. L'estensione è nello **spazio** e nel **tempo**."],
    f: ["**Fiamma ossidrica** · piccola ma molto intensa", "**Incendio esteso** · può essere poco intenso", "**Luce** · da fioca ad abbagliante; fa maturare le mele e produce elettricità nei pannelli"] },
  { t: "Dalla sintesi: la tensione", p: ["È una **differenza di intensità tra due luoghi**: caldo dentro e freddo fuori, pressioni diverse, i cavi elettrici sui tralicci e la terra."] },
  { t: "Dalla sintesi: il laboratorio sul vento", p: ["Prima l'**esperienza diretta**, poi sensazioni ed effetti, poi polarità e intensità, alla fine misure e spiegazioni formali. L'intensità del vento si misura come **velocità**; la scala di Beaufort la collega a effetti che si vedono."] }
);
FIS_SUM[6].push(
  { t: "Dalla sintesi: quantità, intensità e spazio", p: ["La stessa quantità in uno spazio **piccolo** ha un'intensità **maggiore**, in uno spazio **grande** un'intensità **minore**. Per questo la valle è più fredda dell'altopiano.", "La **potenza** di una forza fluid-like dipende da **quantità** e **intensità**: poco freddo molto intenso ha effetti limitati."] },
  { t: "Dalla sintesi: mito ed equilibrio", p: ["Il freddo e il caldo sono **personaggi** con intenzioni, come nel mito. Il calore dei camini non elimina il freddo: lo **bilancia**."] },
  { t: "Dalla sintesi: due prospettive", p: ["Ogni forza primaria si può vedere come **processo** o come **sostanza**. La distinzione serve soprattutto alla **didattica**."],
    f: ["**Pioggia** · acqua che cade", "**Vento, tempesta** · aria", "**Fuoco** · calore, che esiste anche a fuoco spento", "**Valanga** · neve"] }
);

FIS_AUDIO[5].push(
  { t: "La storia di Inpu, il seguito", it: "Torniamo alla storia di Inpu, perché il racconto completo dice altre cose utili. Inpu ha la febbre, ed è tra la veglia e il sonno. Con un filo di voce fa una domanda. Perché il cielo non cade sulla terra? La nonna risponde che in mezzo c'è il vento. Il vento tiene separati il cielo e la terra. Finché li tiene separati, la vita va avanti. Poi la nonna parla del buio, perché Inpu a volte ne ha paura. Il sole si chiama Ra. La sera Ra va nel mondo sotterraneo, a ovest. Lo attraversa in barca, e al mattino risorge a est. Il buio deve esserci, perché ci sia la luce. Inpu si addormenta. Quando si sveglia sta bene, e il sole è tornato." },
  { t: "Perché funziona con i bambini", it: "Perché questa storia va bene per i bambini? Perché parla al corpo. Ogni bambino conosce la febbre, la sete e una pezzuola fresca sulla fronte. Mentre ascolta, immagina e ricorda. Così mette in ordine le sue esperienze. Gli opposti sono il suo primo modo di classificare il mondo. Per questo il professore consiglia di partire dall'esperienza e dalle polarità. Le sette forze fondamentali arrivano molto dopo. C'è anche una regola sul linguaggio. La temperatura è alta o bassa. Non si dice che è tanta o poca. Alto e basso si usano per l'intensità. Tanto e poco si usano per la quantità." },
  { t: "Quanto cresce la potenza", it: "Ora una domanda importante. Che cosa succede alla potenza, se raddoppia l'intensità? Raddoppia anche la potenza. Succede lo stesso se raddoppia solo l'estensione. E se raddoppiano tutte e due? La potenza diventa quattro volte più grande. Facciamo degli esempi. Una cascata altissima, ma con poca acqua, non è per forza più potente delle cascate del Niagara. Uno tsunami può essere basso, ma è molto esteso, e quindi è pericoloso. Una pioggia non troppo forte può fare danni, se dura per settimane. Infatti l'estensione è nello spazio, ma anche nel tempo." },
  { t: "Tensione e misura del vento", it: "La tensione è una differenza di intensità tra due luoghi. Pensa a un elastico tirato dalle due parti. Oppure pensa a una casa in inverno. Dentro è caldo, fuori è freddo, e quindi c'è una tensione termica. Anche l'alta tensione elettrica è una differenza, tra i cavi e la terra. E il vento, come si misura? La sua intensità si misura con la velocità. Ma la velocità non basta, perché conta anche quanto è grande la zona colpita. La scala di Beaufort collega ogni grado a effetti che si vedono. Il fumo si piega, le foglie si muovono, i rami si agitano. Con i bambini si fa lo stesso. Prima si sente il vento e si osservano gli effetti. Poi si parla di intensità. Le misure vengono alla fine." }
);
FIS_AUDIO[6].push(
  { t: "Lo stesso freddo in spazi diversi", it: "Riprendiamo il freddo di Little Hollow. Prendi una certa quantità di freddo. Se la metti in uno spazio piccolo, l'intensità è maggiore. Se la distribuisci in uno spazio grande, l'intensità è minore. Ecco perché la valle è più fredda dell'altopiano. Vale anche per il calore in una stanza piccola o in una stanza grande. E la potenza? Nelle forze simili a un fluido dipende da due cose, la quantità e l'intensità. Poco freddo, anche se molto intenso, fa poco. Tanto freddo intenso fa molto." },
  { t: "Mito, equilibrio e due punti di vista", it: "Nella storia il freddo e il caldo sono personaggi. Entrano, combattono, e poi lasciano il posto all'altro. Così faceva il mito, che vedeva nelle forze delle divinità. Ma c'è anche un'idea fisica, l'equilibrio. Il calore dei camini non elimina il freddo. Lo bilancia, e la casa resta abitabile. L'ultima idea riguarda la nostra mente. Possiamo vedere la pioggia come un processo, oppure come acqua che cade. Possiamo vedere il vento come un processo, oppure come aria in movimento. Possiamo vedere il fuoco come un processo, oppure come calore. Il calore resta anche quando il fuoco è spento. Questa distinzione serve soprattutto per insegnare. La mente usa tutti e due i punti di vista." }
);
