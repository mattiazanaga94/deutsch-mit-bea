// ===== Fisica · lezioni 13-15 (PDF «Lezioni 13 e 14», slide 163-178, e «Lezione 15», slide 179-200) =====
// Solo contenuti delle slide. I diagrammi di ventolina, torcia, macchina perpetua e automobile vengono dalle foto della lavagna (slide 164-169).
Object.assign(FIS_LESSONS, {
  13: { n: "Lezioni 13-14", d: "Diagrammi di processo alla lavagna; la Forza della Natura Calore" },
  15: { n: "Lezione 15", d: "Origine dei concetti: astrazione, metafora concettuale, image schema; conclusione del corso" }
});

FIS_VOC.push(
  ["fisica intuitiva", "", "Ci permette di lavorare con il Caldo e il Freddo come Forze separate, anche se correlate", 13],
  ["quantità di calore", "", "Estensione del Calore: quantità fluid-like che risiede nei corpi e li rende caldi; si chiama anche entropia", 13],
  ["calorico", "", "Sinonimo di quantità di calore, come materia termica, carica termica, entropia e fluido termico", 13],
  ["tensione termica", "", "Differenza di temperatura: è la condizione perché il calore fluisca spontaneamente", 13],
  ["equilibrio termico", "", "Temperatura comune a cui si stabilizzano due corpi diversi in contatto termico", 13],
  ["fusione", "", "Passaggio da solido a liquido: serve calore, ma la temperatura rimane costante", 13],
  ["solidificazione", "", "Congelamento: si toglie calore all'acqua, ma la temperatura non diminuisce", 13],
  ["conduzione", "", "Il calore fluisce attraverso i materiali, spontaneamente solo da luoghi più caldi a luoghi più freddi", 13],
  ["convezione", "", "Il calore che si trova in un fluido viene trasportato dal fluido che scorre: è il modo più efficiente", 13],
  ["irraggiamento", "", "Calore emesso dai corpi caldi e trasportato con la radiazione, per esempio con la luce", 13],
  ["carica batterie", "", "Dispositivo della torcia a manovella in cui la Rotazione è l'agente e le sostanze chimiche sono il paziente", 13],

  ["astratto", "", "Nel corso significa soprattutto schematico: forme visive, gestalt; non solo difficile o matematico", 15],
  ["metafora concettuale", "", "Strumento di pensiero con cui proiettiamo la conoscenza da un dominio a un altro più astratto o più complesso", 15],
  ["espressione metaforica", "", "Esempio linguistico concreto che illustra una metafora concettuale", 15],
  ["dominio sorgente", "", "Area di conoscenza da cui parte la proiezione metaforica", 15],
  ["dominio di destinazione", "", "Area su cui si proietta, in modo parziale e unidirezionale, la struttura della sorgente", 15],
  ["image schema", "", "Unità senso-motoria di percezione basata sull'esperienza fisica; astrazione fondamentale con cui la mente lavora", 15],
  ["contenitore", "", "Image schema creato dagli schemi di ingresso e di chiusura; ci fa capire dentro-fuori e confine", 15],
  ["dominio complesso", "", "Dominio sorgente che è a sua volta una rete di metafore, per esempio Forza della Natura", 15],
  ["dominio semplice", "", "Dominio sorgente che è un image schema, per esempio la scala verticale", 15],
  ["folk physics", "", "Comprendere e prevedere il comportamento degli agenti della Natura", 15],
  ["folk psychology", "", "Comprendere e prevedere il comportamento umano", 15],
  ["Max Black", "", "Nel 1962 scrisse che la metafora crea la somiglianza, piuttosto che formularne una già esistente", 15]
);

FIS_CLOZE.push(
  { L: 13, t: "Ventolina", s: "Nella ventolina azionata dalla luce i dispositivi sono: {pannello}, motore elettrico e {pale}." },
  { L: 13, t: "Ventolina", s: "Le forze sono, in ordine: Luce, {Elettricità}, {Rotazione} e Vento." },
  { L: 13, t: "Torcia", s: "Nella torcia elettrica i dispositivi sono la {batteria} e il {LED}." },
  { L: 13, t: "Torcia a manovella", s: "Con la ricarica a manovella si aggiunge all'inizio il {carica batterie|caricabatterie}, azionato dalla {Rotazione}." },
  { L: 13, t: "Macchina perpetua", s: "In ogni dispositivo si produce {calore}, che porta via una parte dell'{energia}." },
  { L: 13, t: "Automobile", s: "Nell'automobile i dispositivi principali sono: motore, {cambio} e {ruote}." },
  { L: 13, t: "Caldo e freddo", s: "La percezione del caldo e del freddo è relativa al nostro {corpo}." },
  { L: 13, t: "Caldo e freddo", s: "In fisica scegliamo come coppia concettuale {calore} e {temperatura}." },
  { L: 13, t: "Tre aspetti", s: "L'intensità del Calore è la {temperatura}; la sua estensione è la {quantità di calore|entropia}." },
  { L: 13, t: "Tre aspetti", s: "La temperatura ci dice quanto è {caldo} un corpo, non quanto {calore} contiene." },
  { L: 13, t: "Fusione", s: "Durante la fusione la {temperatura} della sostanza rimane {costante}." },
  { L: 13, t: "Solidificazione", s: "Durante la solidificazione viene eliminato {calore} dall'acqua, ma l'acqua non diventa più {fredda}." },
  { L: 13, t: "Accumulare calore", s: "Per portare due quantità d'acqua alla stessa temperatura della prima serve il {doppio} del calore." },
  { L: 13, t: "Conduzione", s: "Il calore fluisce spontaneamente solo da luoghi più {caldi} a luoghi più {freddi}." },
  { L: 13, t: "Conduzione", s: "Il flusso di calore dipende dalla {tensione} termica e da quanto facilmente il {materiale} lascia fluire il calore." },
  { L: 13, t: "Convezione", s: "Nella convezione il calore si trova in un {fluido} e viene trasportato quando questo {scorre}." },
  { L: 13, t: "Irraggiamento", s: "La luce del sole è calda, ma trasporta relativamente {poco} calore." },
  { L: 13, t: "Irraggiamento", s: "Il calore che riscalda il pianeta si genera dopo che la luce è stata {assorbita} dalla superficie {terrestre}." },

  { L: 15, t: "Astrazione", s: "I bambini piccoli hanno accesso alle {astrazioni} fondamentali e usano alcuni {strumenti} cognitivi." },
  { L: 15, t: "Metafora", s: "Una metafora è uno strumento di {pensiero}: proietta la conoscenza da un {dominio} a un altro." },
  { L: 15, t: "Metafora", s: "La proiezione è {parziale} e {unidirezionale}." },
  { L: 15, t: "Metafora", s: "La struttura del dominio {sorgente} è proiettata sul dominio di {destinazione}." },
  { L: 15, t: "Esempi", s: "«Mi hai rubato un sacco di tempo» è un'espressione della metafora: il tempo è {denaro}." },
  { L: 15, t: "Esempi", s: "«La tensione elettrica è una scala {verticale}» usa come sorgente un dominio {semplice}." },
  { L: 15, t: "Esempi", s: "«L'elettricità è una Forza della Natura» usa come sorgente un dominio {complesso}." },
  { L: 15, t: "Image schema", s: "Gli image schema sono unità {senso-motorie|sensomotorie|senso motorie} basate sull'esperienza {fisica}." },
  { L: 15, t: "Image schema", s: "Gli image schema non hanno un ordine {gerarchico}: formano una {rete} di relazioni." },
  { L: 15, t: "Image schema", s: "Il contenitore è creato dagli schemi di {ingresso} e di {chiusura}." },
  { L: 15, t: "Image schema", s: "La polarità è intesa in termini di {scala}, opposizioni binarie e {percorso}." },
  { L: 15, t: "Black", s: "Secondo Black la metafora {crea} la somiglianza." },
  { L: 15, t: "Egan", s: "Per Egan la logica della {metafora} va stimolata come {prerequisito} dell'indagine razionale." },
  { L: 15, t: "Comunicare con la natura", s: "Con le storie la Natura è piena di {agenti} con cui possiamo interagire e {comunicare}." },
  { L: 15, t: "Tabella delle Forze", s: "Per tutte le Forze della Natura l'{energia} è definita allo stesso modo." }
);

FIS_QUIZ.push(
  { L: 13, q: "Nel disegno alla lavagna, quanta energia arriva al Vento della ventolina se la Luce ne porta 100?", o: ["30", "60", "100"] },
  { L: 13, q: "Quant'è l'efficienza della torcia elettrica alla lavagna?", o: ["60 per cento", "30 per cento", "5 per cento"] },
  { L: 13, q: "Quale catena descrive la macchina perpetua alla lavagna?", o: ["Lampadina, pannello, pompa, ruota, dinamo", "Pannello, motore, pale", "Motore, cambio, ruote"] },
  { L: 13, q: "Quali sostanze sono il primo agente dell'automobile?", o: ["Le sostanze chimiche del serbatoio (benzina)", "L'acqua del radiatore", "L'aria"] },
  { L: 13, q: "Come ci porta a vedere il caldo e il freddo l'esperienza diretta?", o: ["Come due agenti separati", "Come un'unica energia", "Come due sostanze chimiche"] },
  { L: 13, q: "Che cosa deve fare una scienza formale dei fenomeni termici?", o: ["Lavorare con una sola coppia, per esempio calore e temperatura", "Usare sempre sia il caldo sia il freddo", "Eliminare la temperatura"] },
  { L: 13, q: "Che cosa succede alla temperatura durante la fusione?", o: ["Rimane costante", "Aumenta sempre", "Diminuisce"] },
  { L: 13, q: "Che cosa dimostra la fusione del ghiaccio?", o: ["Che calore e temperatura non sono lo stesso concetto", "Che il calore è energia", "Che il freddo non si sente"] },
  { L: 13, q: "Quale parola NON è un sinonimo di quantità di calore?", o: ["Temperatura", "Calorico", "Entropia"] },
  { L: 13, q: "Qual è il modo più efficiente di trasportare il calore?", o: ["Convezione", "Conduzione", "Irraggiamento"] },
  { L: 13, q: "L'aria calda che arriva dal Sahara è un esempio di…", o: ["Convezione", "Conduzione", "Irraggiamento"] },
  { L: 13, q: "Che cosa serve perché il calore fluisca da solo attraverso un materiale?", o: ["Una differenza di temperatura", "Un fluido che scorre", "La luce"] },
  { L: 13, q: "Da dove viene il calore che riscalda il nostro corpo al sole?", o: ["Si genera quando la luce viene assorbita", "È tutto contenuto nella luce", "Arriva con il vento solare"] },

  { L: 15, q: "Qual è il senso di «astratto» più importante per il corso?", o: ["Schematico", "Difficile", "Matematico"] },
  { L: 15, q: "Che cos'è una metafora concettuale?", o: ["Uno strumento di pensiero", "Un abbellimento del testo", "Un errore di linguaggio"] },
  { L: 15, q: "«L'avvocato difese l'imputato» è un'espressione di quale metafora?", o: ["Una discussione è una guerra", "Il tempo è denaro", "La vita è un viaggio"] },
  { L: 15, q: "Che differenza c'è tra metafora ed espressione metaforica?", o: ["La metafora è la struttura mentale, l'espressione è un suo esempio linguistico", "Sono la stessa cosa", "L'espressione genera la metafora"] },
  { L: 15, q: "Secondo la teoria tradizionale la metafora è…", o: ["Una proprietà delle parole", "Una proprietà dei concetti", "Un processo inevitabile del pensiero"] },
  { L: 15, q: "Secondo la teoria concettuale chi usa le metafore?", o: ["Chiunque, nella vita quotidiana", "Solo i poeti", "Solo gli scienziati"] },
  { L: 15, q: "Da dove nascono gli image schema secondo Johnson?", o: ["Dai movimenti fisici, dalla manipolazione di oggetti e dalle interazioni percettive", "Dallo studio delle formule", "Dalla lettura dei miti"] },
  { L: 15, q: "Quale di questi è un image schema?", o: ["Equilibrio", "Dinamo", "Entropia"] },
  { L: 15, q: "Che cosa ci permette di capire la polarità?", o: ["La differenza o il cambiamento e la tensione", "La massa dei corpi", "Il prezzo delle cose"] },
  { L: 15, q: "Nella citazione di Eddington, di chi sono le impronte trovate sulla costa dell'ignoto?", o: ["Le nostre", "Di un animale", "Di un altro scienziato"] },
  { L: 15, q: "Per Gibbs la metafora è…", o: ["Una forma di pensiero", "Solo una forma di discorso", "Un gioco"] },
  { L: 15, q: "Qual è l'intensità della Rotazione?", o: ["La velocità di rotazione", "Il momento angolare", "La temperatura"] },
  { L: 15, q: "Qual è la quantità della Gravità?", o: ["La massa gravitazionale", "L'altezza", "Il potenziale gravitazionale"] }
);

FIS_ORAL.push(
  { L: 13, q: "Descrivi il diagramma di processo della ventolina azionata dalla luce.",
    a: ["Tre dispositivi: pannello, motore elettrico, pale.", "Flussi: Luce, Elettricità, Rotazione, Vento.", "In ogni dispositivo si produce calore.", "Alla lavagna: 100 in entrata, 30 al Vento."],
    d: "Il diagramma ha tre riquadri: il pannello, il motore elettrico e le pale. Nel pannello la Luce è l'agente e tende l'Elettricità. Nel motore l'Elettricità è l'agente e tende la Rotazione. Nelle pale la Rotazione è l'agente e mette in moto l'aria, cioè il Vento. In ogni dispositivo una parte dell'energia serve a produrre calore, che la porta via. Nel disegno alla lavagna la Luce porta 100 di energia e il Vento ne porta via 30.",
    r: "Il WindMill fa il percorso opposto, dal Vento alla Luce, e alla lavagna arriva solo al 5 per cento." },
  { L: 13, q: "Come cambia il diagramma della torcia elettrica se aggiungo la ricarica a manovella?",
    a: ["Torcia semplice: batteria e LED.", "Sostanze chimiche, Elettricità, Luce; efficienza 60 per cento.", "Con la manovella: prima c'è il carica batterie.", "La Rotazione tende le sostanze chimiche: un passaggio in più, altro calore."],
    d: "La torcia semplice ha due dispositivi, la batteria e il LED. Nella batteria le sostanze chimiche sono l'agente e tendono l'Elettricità; nel LED l'Elettricità genera la Luce. Alla lavagna si parte da 100 e alla Luce arriva 60, cioè il 60 per cento. Con la manovella si aggiunge all'inizio il carica batterie: la Rotazione della mano è l'agente e tende le sostanze chimiche. C'è un passaggio in più, quindi si produce altro calore e l'efficienza totale scende.",
    r: "Mostra una proprietà dell'energia: si può immagazzinare, qui nelle sostanze chimiche della batteria." },
  { L: 13, q: "Perché la macchina perpetua non può funzionare?",
    a: ["Cinque dispositivi in cerchio: lampadina, pannello, pompa, ruota, dinamo.", "Ogni dispositivo produce calore.", "Il calore porta via energia, quindi ne torna sempre meno.", "Visto dal mondo: entra Luce, esce Calore."],
    d: "Nella macchina perpetua la catena si chiude in cerchio: lampadina, pannello, pompa, ruota idraulica, dinamo, e poi di nuovo la lampadina. Le forze sono Luce, Elettricità, Acqua, Rotazione e ancora Elettricità. Però in ogni dispositivo si produce calore, che porta via una parte dell'energia. Alla fine alla lampadina ne torna meno di quella che serviva per ripartire, quindi la macchina si ferma. L'energia non è distrutta: è finita nell'ambiente con il calore.",
    r: "Si collega al video Perpetuum Mobile e alla regola che la produzione di calore non si può invertire." },
  { L: 13, q: "Descrivi il diagramma di processo dell'automobile.",
    a: ["Ramo principale: motore, cambio, ruote.", "Sostanze chimiche, Rotazione, Rotazione, Movimento.", "Ramo secondario: alternatore e batteria.", "Alla lavagna: 100 in entrata, 30 al movimento: 30 per cento."],
    d: "Nell'automobile il primo agente sono le sostanze chimiche, cioè la benzina nel serbatoio. Nel motore tendono la Rotazione. La Rotazione passa per il cambio e arriva alle ruote, che danno il movimento. In ogni dispositivo si produce calore. Alla lavagna entrano 100 parti di energia e al movimento ne arrivano 30, quindi l'efficienza è del 30 per cento. C'è anche un secondo ramo: una parte della Rotazione va all'alternatore, che pompa l'Elettricità, e questa ricarica le sostanze chimiche della batteria.",
    r: "Il serbatoio ricorda che le sostanze chimiche sono portatori di energia già tesi." },
  { L: 13, q: "Il caldo e il freddo sono una o due Forze della Natura?",
    a: ["Nell'esperienza: due agenti separati.", "La percezione è relativa al nostro corpo.", "La fisica intuitiva lavora con entrambi.", "La scienza formale sceglie una coppia: calore e temperatura."],
    d: "Dipende dall'approccio. Nell'esperienza diretta la polarità caldo e freddo ci porta a immaginare due agenti separati: è caldo ciò che è più caldo di noi, è freddo ciò che è più freddo di noi. La fisica intuitiva può lavorare con entrambi, come forze separate ma correlate. Se invece vogliamo una scienza formale, scopriamo che basta una sola coppia di qualità e quantità: calore e temperatura, oppure freddo e frigore. La fisica sceglie calore e temperatura.",
    r: "È lo stesso percorso di tutto il corso: dall'esperienza primaria e immaginativa al concetto scientifico." },
  { L: 13, q: "Che differenza c'è tra calore e temperatura?",
    a: ["Temperatura: intensità, quanto è caldo un corpo.", "Quantità di calore: estensione, quanto calore contiene.", "Prova 1: doppia acqua, doppio calore, stessa temperatura.", "Prova 2: nella fusione la temperatura resta costante."],
    d: "La temperatura è l'intensità del Calore: ci dice quanto è caldo un corpo. La quantità di calore è l'estensione: ci dice quanto calore c'è dentro. Lo dimostrano due esempi. Se scaldo il doppio dell'acqua fino alla stessa temperatura, mi serve il doppio del calore. E quando il ghiaccio fonde devo fornire calore, ma la temperatura resta costante. Quindi non possono essere lo stesso concetto. Senza questa distinzione non si capisce nemmeno l'equilibrio termico tra due corpi.",
    r: "È come per l'acqua: il livello non è la quantità. Due vasi collegati si fermano allo stesso livello, due corpi a contatto alla stessa temperatura." },
  { L: 13, q: "Quali sono i tre aspetti della Forza della Natura Calore?",
    a: ["Intensità: temperatura.", "Estensione: quantità di calore, o entropia.", "Forza: energia.", "La tensione è la differenza di temperatura."],
    d: "Come ogni Forza della Natura, il Calore ha tre aspetti. L'intensità è la temperatura. L'estensione è la quantità di calore, che si chiama anche entropia o calorico: la immaginiamo come qualcosa di fluid-like che sta nei corpi e li rende caldi. Il terzo aspetto è la forza o potenza, legata all'energia. La differenza di temperatura è la tensione termica, che fa fluire il calore.",
    r: "Attenzione: il calore non è energia, la trasporta. Lo abbiamo visto nelle lezioni 9 e 10." },
  { L: 13, q: "Come si propaga il calore?",
    a: ["Conduzione: attraverso i materiali, dal caldo al freddo.", "Convezione: trasportato da un fluido che scorre.", "Irraggiamento: emesso dai corpi caldi con la radiazione.", "Un esempio per ciascuno."],
    d: "Il calore si propaga in tre modi. Nella conduzione fluisce attraverso i materiali, spontaneamente solo dai luoghi più caldi ai più freddi: serve una tensione termica, come per l'acqua calda che si raffredda in una bottiglia. Il flusso dipende da quanto è alta la tensione e da quanto facilmente il materiale lascia passare il calore. Nella convezione il calore è trasportato da un fluido che scorre, come l'aria calda del Sahara: è il modo più efficiente. Nell'irraggiamento il calore è emesso dai corpi caldi con la radiazione, per esempio con la luce.",
    r: "Nella conduzione ritrovo la cascata: il calore scende da un livello alto a uno basso." },
  { L: 13, q: "È giusto dire che il sole ci manda il suo calore?",
    a: ["La luce del sole è calda come la superficie del sole.", "Ma trasporta relativamente poco calore.", "Il calore si genera dopo l'assorbimento.", "La luce porta l'energia per generarlo."],
    d: "Solo in parte. La luce del sole è calda, calda come la superficie del sole, ma trasporta relativamente poco calore. Il calore che riscalda il pianeta o il nostro corpo si genera dopo, quando la luce viene assorbita dalla superficie terrestre. La luce porta energia, e questa energia è resa disponibile per generare calore.",
    r: "È quello che dice il disegno del mondo alla lavagna: entra Luce, esce Calore." },

  { L: 15, q: "Che cosa significa astrazione in questo corso?",
    a: ["Astratto non vuol dire solo difficile o matematico.", "Qui vuol dire schematico: forme e gestalt.", "I bambini piccoli hanno accesso alle astrazioni fondamentali.", "Usano strumenti cognitivi: polarità, metafora, storia, gioco."],
    d: "Di solito astratto vuol dire non concreto, non visibile, difficile o matematico. In questo corso il senso più importante è un altro: astratto vuol dire schematico, cioè fatto di forme essenziali, come nell'arte. In questo senso anche i bambini piccoli hanno accesso alle astrazioni fondamentali. Lo fanno con i loro strumenti cognitivi: l'emozione, gli image schema, la polarità, la metafora, la storia, il linguaggio parlato, il ritmo, il disegno, il movimento e il gioco.",
    r: "Per questo le Forze della Natura si possono proporre già nella prima infanzia: è la fisica primaria della prima lezione." },
  { L: 15, q: "Che cos'è una metafora concettuale?",
    a: ["Strumento di pensiero, non abbellimento.", "Proietta da un dominio sorgente a uno di destinazione.", "Proiezione parziale e unidirezionale.", "Metafora ed espressione metaforica: il tempo è denaro, sprecare tempo."],
    d: "Una metafora concettuale è uno strumento di pensiero. Prendiamo la conoscenza di un dominio, detto sorgente, e la proiettiamo su un dominio di destinazione, più astratto o più complesso. La proiezione è parziale e va in una sola direzione. Bisogna distinguere la metafora dalle espressioni metaforiche. Per esempio, il tempo è denaro è la metafora. Sprecare tempo, risparmiare tempo, tempo speso bene sono le espressioni che ne nascono.",
    r: "Anche in fisica: la tensione elettrica è una scala verticale, l'elettricità è una Forza della Natura." },
  { L: 15, q: "Che differenza c'è tra la teoria tradizionale della metafora e quella concettuale?",
    a: ["Parole contro concetti.", "Scopo artistico contro capire meglio.", "Si basa su una somiglianza contro la crea.", "Uso consapevole e facoltativo contro inconscio e inevitabile."],
    d: "Per la teoria tradizionale la metafora è una proprietà delle parole. Serve a scopi artistici o retorici, si basa su una somiglianza, richiede un talento speciale e se ne può fare a meno. Per la teoria concettuale è una proprietà dei concetti. Serve a capire meglio, spesso non si basa sulla somiglianza ma la crea, è usata in modo inconscio da chiunque ed è un processo inevitabile del pensiero umano. Lo dice anche Black: la metafora crea la somiglianza.",
    r: "Gibbs lo riassume così: la metafora non è una forma di discorso, è una forma di pensiero." },
  { L: 15, q: "Che cosa sono gli image schema? Fai degli esempi.",
    a: ["Unità senso-motorie basate sull'esperienza fisica.", "Nascono da movimenti, oggetti, percezione (Johnson 1987).", "Esempi: percorso, equilibrio, bloccaggio, contenitore, scala.", "Formano una rete, non una gerarchia."],
    d: "Gli image schema sono unità senso-motorie di percezione, basate sull'esperienza fisica. Secondo Johnson nascono dai nostri movimenti nello spazio, da come manipoliamo gli oggetti e dalle interazioni percettive. Sono le astrazioni fondamentali con cui la mente lavora, anche per costruire metafore. Alcuni esempi sono sorgente, percorso e obiettivo, l'equilibrio, il bloccaggio, il contenitore e la scala. Non sono in ordine gerarchico: formano una rete. Il contenitore, per esempio, nasce dagli schemi di ingresso e di chiusura.",
    r: "La polarità nasce da scala, opposizioni binarie e percorso, e ci fa capire la tensione: è la base delle Forze della Natura." },
  { L: 15, q: "Qual è il rapporto tra metafora ed educazione scientifica?",
    a: ["Egan 1988: due modi di vedere la logica della metafora.", "Se la ragione è un'evoluzione della metafora, la metafora è un prerequisito.", "Quindi va stimolata, soprattutto con le storie.", "Eddington: nella natura ritroviamo ciò che la mente ci ha messo."],
    d: "Secondo Egan possiamo pensare la logica della metafora come separata dall'indagine razionale, e allora potremmo trascurarla. Oppure possiamo pensare che l'indagine razionale sia un'evoluzione della logica della metafora. In questo caso la metafora è un prerequisito, e la scuola deve svilupparla in modo sistematico. Il modo per farlo sono le storie ricche di connessioni metaforiche. Anche Eddington va in questa direzione: sulla costa dell'ignoto abbiamo trovato delle impronte, e alla fine abbiamo visto che erano le nostre.",
    r: "Per Egan la metafora è lo strumento che permette di vedere una cosa nei termini di un'altra: è il pensiero analogico di Carnot." },
  { L: 15, q: "Che cosa cambia quando raccontiamo storie di Forze della Natura?",
    a: ["Due esperienze: fisica e linguistica.", "Anche le storie danno un'esperienza primaria.", "La Natura si riempie di agenti con cui interagire.", "Folk physics e folk psychology: la Natura diventa un partner."],
    d: "Non c'è solo l'esperienza fisica, c'è anche quella linguistica, che si basa sulla nostra comune esperienza della Natura. Anche le storie portano a un'esperienza primaria. Se le due esperienze vanno in parallelo, nascono le storie di Forze della Natura. Così vediamo la Natura sotto una nuova luce, piena di agenti con cui possiamo interagire e comunicare. Ci sentiamo capaci di capire e prevedere il loro comportamento, la folk physics, come facciamo con le persone, la folk psychology. La Natura diventa quasi un partner sociale.",
    r: "È quello che fa il Teatro delle Forze della Natura: i bambini diventano gli agenti." },
  { L: 15, q: "Confronta alcune Forze della Natura: polarità, intensità, tensione e quantità.",
    a: ["Stessa struttura per tutte: polarità, intensità, tensione, quantità.", "Calore: temperatura e quantità di calore.", "Elettricità: potenziale elettrico e carica elettrica.", "Acqua: altezza o pressione e quantità d'acqua.", "L'energia è definita allo stesso modo per tutte."],
    d: "Tutte le Forze della Natura hanno la stessa struttura. Prendo tre esempi. Il Calore ha la polarità caldo e freddo, la sua intensità è la temperatura e la sua quantità è la quantità di calore, cioè l'entropia. L'Elettricità ha la polarità tesa e rilassata, la sua intensità è il potenziale elettrico e la quantità è la carica elettrica. L'Acqua ha la polarità profondo e superficiale, l'intensità è l'altezza o la pressione, la quantità è la quantità d'acqua. In tutti i casi la tensione è una differenza di intensità, e l'energia è definita allo stesso modo.",
    r: "Questa somiglianza è il pensiero analogico: chi capisce l'acqua ha già uno schema per capire il calore e l'elettricità." }
);

FIS_ORDER.push(
  { L: 13, t: "I dispositivi della macchina perpetua, partendo dalla lampadina", steps: ["Lampadina", "Pannello", "Pompa", "Ruota", "Dinamo"] },
  { L: 13, t: "Le forze della ventolina azionata dalla luce", steps: ["Luce", "Elettricità", "Rotazione", "Vento"] },
  { L: 13, t: "Il ramo principale dell'automobile", steps: ["Sostanze chimiche", "Motore", "Cambio", "Ruote", "Movimento"] },
  { L: 15, t: "Dalla sorgente all'espressione metaforica", steps: ["Dominio sorgente", "Proiezione parziale e unidirezionale", "Dominio di destinazione", "Espressioni metaforiche"] }
);

Object.assign(FIS_SUM, {
  13: [
    { t: "In breve", p: ["I diagrammi mostrano che in ogni passaggio si produce **calore**. Del Calore va distinta l'**intensità** (temperatura) dalla **quantità** (quantità di calore)."] },
    { t: "I diagrammi alla lavagna", p: ["In ogni dispositivo una parte dell'energia se ne va con il calore prodotto."],
      f: ["**Ventolina** · pannello, motore elettrico, pale: da 100 a 30", "**Torcia** · batteria, LED: da 100 a 60 (60%)", "**Torcia a manovella** · carica batterie, batteria, LED", "**Automobile** · motore, cambio, ruote: da 100 a 30 (30%); secondo ramo: alternatore, batteria"] },
    { t: "La macchina perpetua", p: ["Lampadina, pannello, pompa, ruota, dinamo **in cerchio**. Ogni dispositivo produce calore, quindi alla lampadina torna **meno energia**: la macchina si ferma. Visto come un unico riquadro, il mondo: **entra Luce, esce Calore**."] },
    { t: "Caldo e freddo", p: ["Nell'esperienza sono **due agenti separati**, relativi al nostro corpo. La scienza formale lavora con **una sola coppia**: calore e temperatura."] },
    { t: "I tre aspetti del Calore", p: ["Senza la distinzione tra i primi due non si capisce l'**equilibrio termico**."],
      f: ["**Intensità** · temperatura", "**Estensione** · quantità di calore (entropia, calorico)", "**Forza** · energia"] },
    { t: "Calore e temperatura non sono la stessa cosa", p: ["Doppia acqua alla stessa temperatura: serve il **doppio del calore**.", "Durante **fusione** e **solidificazione** il calore entra o esce, ma la **temperatura resta costante**."] },
    { t: "Propagazione", p: ["Il calore del sole si genera soprattutto **dopo che la luce è stata assorbita**."],
      f: ["**Conduzione** · attraverso i materiali, dal caldo al freddo, con tensione termica", "**Convezione** · con un fluido che scorre; la più efficiente (aria del Sahara)", "**Irraggiamento** · emesso dai corpi caldi con la radiazione"] }
  ],
  15: [
    { t: "In breve", p: ["I concetti nascono dall'**esperienza fisica**: diventano **image schema** e, con la **metafora**, ci fanno capire cose più astratte."] },
    { t: "Astrazione", p: ["Astratto qui vuol dire **schematico**. I bambini piccoli hanno accesso alle astrazioni fondamentali con i loro **strumenti cognitivi**: emozione, polarità, metafora, storia, linguaggio parlato, ritmo, disegno, movimento, gioco."] },
    { t: "Metafora concettuale", p: ["**Strumento di pensiero**: proietta un dominio **sorgente** su uno di **destinazione**, in modo **parziale** e **unidirezionale**."],
      f: ["**Il tempo è denaro** · sprecare tempo, risparmiare tempo", "**Una discussione è una guerra** · l'avvocato difese l'imputato", "**Il denaro è una sostanza** · il flusso di denaro", "**Dominio semplice** · la tensione elettrica è una scala verticale", "**Dominio complesso** · l'elettricità è una Forza della Natura"] },
    { t: "Due teorie della metafora", p: ["**Tradizionale**: riguarda le parole, serve all'arte, si basa su una somiglianza, se ne può fare a meno.", "**Concettuale**: riguarda i concetti, serve a capire, **crea** la somiglianza (Black), è inconscia e inevitabile."] },
    { t: "Image schema", p: ["Unità **senso-motorie** che nascono da movimento, oggetti e percezione (Johnson). Formano una **rete**, non una gerarchia."],
      f: ["**Contenitore** · da ingresso e chiusura", "**Polarità** · da scala, opposizioni binarie e percorso", "**Altri esempi** · sorgente-percorso-obiettivo, equilibrio, bloccaggio"] },
    { t: "Metafora e scienza", p: ["**Egan**: la logica della metafora è un prerequisito dell'indagine razionale; si sviluppa con le storie.", "**Eddington**: le impronte sulla costa dell'ignoto erano le nostre.", "**Gibbs**: la metafora è una forma di pensiero."] },
    { t: "Comunicare con la natura", p: ["Le storie danno un'esperienza **primaria**, in parallelo a quella fisica. La Natura si riempie di **agenti** e diventa quasi un partner sociale."] },
    { t: "Forze: intensità e quantità", p: ["La **tensione** è sempre una differenza di intensità. L'**energia** è definita allo stesso modo per tutte."],
      f: ["**Vento** · intensità del vento; estensione del vento", "**Luce** · luminosità; quantità di luce", "**Acqua** · altezza o pressione; quantità d'acqua", "**Elettricità** · potenziale elettrico; carica elettrica", "**Calore** · temperatura; quantità di calore (entropia)", "**Sostanze** · potenziale chimico; quantità di sostanza", "**Gravità** · potenziale gravitazionale; massa gravitazionale", "**Rotazione** · velocità di rotazione; momento angolare", "**Traslazione** · velocità; quantità di moto"] }
  ]
});

Object.assign(FIS_AUDIO, {
  13: [
    { t: "Ventolina e torcia", it: "In questa lezione vediamo le soluzioni degli esercizi di gruppo. Il professore le ha disegnate alla lavagna. Partiamo dalla ventolina azionata dalla luce. Ci sono tre dispositivi. Il pannello, il motore elettrico e le pale. Nel pannello la Luce tende l'Elettricità. Nel motore l'Elettricità tende la Rotazione. Nelle pale la Rotazione mette in moto il Vento. In ogni dispositivo si produce anche calore. La Luce porta cento parti di energia. Al Vento ne arrivano trenta. Ora la torcia elettrica. I dispositivi sono due, la batteria e la lampadina. Le sostanze chimiche tendono l'Elettricità, e l'Elettricità genera la Luce. Di cento parti ne arrivano sessanta. Se la torcia si ricarica a manovella, c'è un dispositivo in più. È il carica batterie. La Rotazione della manovella tende le sostanze chimiche della batteria." },
    { t: "Macchina perpetua e automobile", it: "Il terzo esercizio è la macchina perpetua. I dispositivi sono cinque, e formano un cerchio. Lampadina, pannello, pompa, ruota e dinamo. Dalla dinamo si torna alla lampadina. Perché non può funzionare per sempre? Perché in ogni dispositivo si produce calore. Il calore porta via una parte dell'energia. Alla lampadina ne torna sempre meno. Possiamo anche guardare tutto da lontano, come un unico riquadro. Il professore lo chiama mondo. Entra Luce, ed esce Calore. L'ultimo esempio è l'automobile. Nel serbatoio ci sono le sostanze chimiche, cioè la benzina. Nel motore esse tendono la Rotazione. La Rotazione passa per il cambio e arriva alle ruote. Le ruote danno il movimento. Di cento parti di energia, al movimento ne arrivano trenta. C'è anche un secondo ramo. Una parte della Rotazione va all'alternatore, che ricarica la batteria." },
    { t: "Caldo e freddo", it: "Passiamo alla Forza della Natura Calore. La prima domanda è questa. Caldo e freddo sono una forza, o due? Nella nostra esperienza sono due agenti separati. È caldo ciò che è più caldo di noi. È freddo ciò che è più freddo di noi. Quindi la percezione è relativa al nostro corpo. La fisica intuitiva può lavorare con il Caldo e con il Freddo. Li tratta come forze separate, anche se collegate. La scienza formale invece deve scegliere. Le basta una sola coppia, fatta di una qualità e di una quantità. Potrebbe usare il freddo. Ma in fisica scegliamo calore e temperatura." },
    { t: "Calore e temperatura", it: "Ogni Forza della Natura ha tre aspetti. Intensità, quantità e potenza. L'intensità del Calore è la temperatura. L'estensione è la quantità di calore, che si chiama anche entropia. Il terzo aspetto, la forza, riguarda l'energia. Attenzione, perché questa è una domanda tipica. Calore e temperatura non sono la stessa cosa. La temperatura dice quanto è caldo un corpo. Non dice quanto calore contiene. Senza questa differenza non capiamo l'equilibrio termico. Mettiamo a contatto due corpi diversi, con temperature diverse. Dopo un po' arrivano alla stessa temperatura. È come l'acqua in due vasi collegati, che arriva allo stesso livello." },
    { t: "Due prove", it: "Come dimostriamo che calore e temperatura sono diversi? Abbiamo due prove. La prima è la fusione del ghiaccio. Per sciogliere il ghiaccio serve calore. Ma durante la fusione la temperatura resta costante. Vale anche il contrario. Mettiamo una provetta d'acqua in una miscela di ghiaccio e sale. La miscela è a venti gradi sotto zero. Mentre l'acqua congela, perde calore. Eppure non diventa più fredda. La seconda prova è semplice. Scaldiamo una certa quantità d'acqua. Poi ne scaldiamo il doppio, fino alla stessa temperatura. Ci serve il doppio del calore. La temperatura è uguale, ma la quantità di calore è doppia." },
    { t: "Le parole del calore", it: "Come immaginiamo il calore? Lo immaginiamo dentro i corpi. È qualcosa che scorre, e che rende calde le cose. È quindi una quantità di tipo fluido. Per questa quantità esistono molte parole. Quantità di calore, calorico, materia termica. Oppure carica termica, entropia, fluido termico. Hanno tutte lo stesso significato. Indicano la dimensione dell'agente termico." },
    { t: "Conduzione e convezione", it: "Il calore si propaga in tre modi. Il primo è la conduzione. Il calore passa attraverso i materiali. Lo fa da solo, ma a una condizione. Ci deve essere una differenza di temperatura, cioè una tensione termica. Il calore va sempre dal più caldo al più freddo. Il flusso dipende da due fattori. Il primo è quanto è alta la tensione termica. Il secondo è quanto facilmente il materiale lascia passare il calore. Il secondo modo è la convezione. Qui il calore sta dentro un fluido. Quando il fluido scorre, il calore viaggia con lui. È il modo più efficiente. Pensa all'aria calda che arriva dal Sahara. Ci scalda molto più in fretta del sole." },
    { t: "Irraggiamento", it: "Il terzo modo è l'irraggiamento. Il calore è emesso dai corpi caldi, insieme alla radiazione. L'esempio è la luce del sole. Qui c'è un fatto interessante. La luce del sole è calda come la superficie del sole. Però trasporta relativamente poco calore. E allora perché ci scaldiamo? Perché il calore si genera dopo. Prima la luce viene assorbita dalla superficie della Terra, o dal nostro corpo. La luce porta energia. Questa energia serve a generare il calore. Ricorda la frase per l'esame. Il calore del sole si genera quando la luce viene assorbita." }
  ],
  15: [
    { t: "Le idee del corso", it: "Siamo all'ultima lezione. Il tema è l'origine dei concetti. Quali sono le idee più importanti del corso? La prima è l'astrazione. I bambini piccoli hanno già accesso alle astrazioni fondamentali. La seconda riguarda gli strumenti cognitivi. Sono l'emozione, la polarità, la metafora e la storia. Poi ci sono il linguaggio parlato, la rima, il ritmo e la musica. E ancora il disegno, il movimento, il gioco e la recitazione. La terza idea è che noi sperimentiamo le Forze della Natura. Vento, luce, acqua, fuoco, ghiaccio, cibo, elettricità e gravità." },
    { t: "Che cosa vuol dire astratto", it: "La parola astratto ha molti significati. Può voler dire non concreto, o non visibile. Può voler dire difficile, oppure matematico. Per noi il significato più importante è un altro. Astratto vuol dire schematico. Uno schema è una forma essenziale, come nell'arte. Pensa a una scultura antica, con un volto appena accennato. Mostra poche linee, ma noi riconosciamo subito un viso. In questo senso anche un bambino pensa in modo astratto." },
    { t: "La metafora concettuale", it: "Ora la teoria della metafora concettuale. La metafora è uno strumento di pensiero. Prendiamo la conoscenza da un'area, che si chiama dominio sorgente. La proiettiamo su un'altra area, il dominio di destinazione. Di solito questa è più astratta o più complessa. La proiezione è parziale, e va in una sola direzione. Facciamo un esempio. Il tempo è denaro. Questa è la metafora. Da qui nascono tante frasi. Risparmiare tempo. Sprecare tempo. Mi hai rubato un sacco di tempo. Queste frasi si chiamano espressioni metaforiche. Quindi una metafora genera molte espressioni metaforiche." },
    { t: "Domini semplici e complessi", it: "Quali domini usiamo come sorgente? Semplificando, ce ne sono di due tipi. I domini semplici sono gli schemi di immagine. Un esempio è la tensione elettrica vista come una scala verticale. I domini complessi sono invece reti di metafore. Un esempio è l'elettricità vista come una Forza della Natura. Così le metafore ci servono anche in fisica." },
    { t: "Due teorie a confronto", it: "Confrontiamo due teorie della metafora. Per la teoria tradizionale la metafora riguarda le parole. Serve per scopi artistici. Si basa su una somiglianza. Richiede un talento speciale, e possiamo farne a meno. Per la teoria concettuale è tutto diverso. La metafora riguarda i concetti. Serve a capire meglio. La usiamo tutti, ogni giorno, senza accorgercene. È un processo inevitabile del pensiero. E spesso non si basa su una somiglianza. La crea. Lo ha scritto Black nel millenovecentosessantadue. La metafora ci fa vedere simili due cose che sono diverse." },
    { t: "Gli schemi di immagine", it: "Veniamo agli schemi di immagine, in inglese image schema. Sono unità di percezione, legate ai sensi e al movimento. Nascono dalla nostra esperienza fisica. Secondo Johnson, nascono quando ci muoviamo nello spazio. Nascono anche quando manipoliamo gli oggetti. Alcuni esempi sono il percorso, l'equilibrio e il bloccaggio. Altri sono la scala, il contenitore e la polarità. Gli schemi non sono isolati, e non c'è una gerarchia. Formano una rete. Il contenitore nasce dagli schemi di ingresso e di chiusura. La polarità nasce dalla scala, dalle opposizioni e dal percorso. E ci permette di capire la differenza e la tensione." },
    { t: "Metafora e scienza", it: "Che cosa c'entra la metafora con la scienza? Kieran Egan ci dà una risposta. L'indagine razionale può essere vista come un'evoluzione della metafora. Allora la metafora è un prerequisito. La scuola deve svilupparla, e lo può fare con le storie. C'è poi una bella immagine di Eddington. Sulla costa dell'ignoto abbiamo trovato delle impronte strane. Abbiamo costruito teorie profonde per spiegarle. Alla fine abbiamo capito di chi erano. Erano le nostre. Cioè, nella natura ritroviamo ciò che la mente ci ha messo." },
    { t: "Parlare con la natura", it: "Non esiste solo l'esperienza fisica. Esiste anche l'esperienza del linguaggio. Anche le storie ci danno un'esperienza primaria. Se le due esperienze vanno insieme, nascono le storie di Forze della Natura. Allora vediamo la Natura in modo nuovo. È piena di agenti, con cui possiamo comunicare. Ci sentiamo capaci di prevedere che cosa faranno. Facciamo la stessa cosa con le persone. Così la Natura diventa quasi un partner sociale." },
    { t: "Tutte le forze insieme", it: "Il corso si chiude con una tabella. Tutte le Forze della Natura hanno la stessa struttura. Hanno una polarità, un'intensità, una tensione e una quantità. Vediamo qualche esempio. Per il Calore, l'intensità è la temperatura. La quantità è la quantità di calore. Per l'Elettricità, l'intensità è il potenziale elettrico. La quantità è la carica elettrica. Per l'Acqua, l'intensità è l'altezza, o la pressione. La quantità è la quantità d'acqua. Per la Rotazione, l'intensità è la velocità di rotazione. La quantità è il momento angolare. La tensione è sempre una differenza di intensità. E l'energia è definita allo stesso modo per tutte. Se all'esame ti blocchi, parti da qui. Prendi una forza, e descrivi questi aspetti uno per uno." }
  ]
});
