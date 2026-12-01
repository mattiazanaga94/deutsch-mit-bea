// ===== Biologia (esame orale, Prof. Wagensommer): vocabolario Lezioni 1-5 e slide Lezione 1 =====
// Fonte unica: PDF «Vocabolario Lezioni 1-5» e «Lezione 1 Wagensommer». Nessun contenuto esterno.
// BIO_VOC: [tedesco, plurale come nel PDF, italiano, lezione]
const BIO_VOC = [
  ["die Umwelt", "–", "l'ambiente", 1],
  ["das Umweltproblem", "-e", "il problema ambientale", 1],
  ["die Krise", "-n", "la crisi", 1],
  ["die globale Erwärmung", "–", "il riscaldamento globale", 1],
  ["die Korallenbleiche", "–", "lo sbiancamento dei coralli", 1],
  ["das Abschmelzen der Gletscher", "–", "lo scioglimento dei ghiacciai", 1],
  ["der Gletscher", "-", "il ghiacciaio", 1],
  ["die Desertifikation", "–", "la desertificazione", 1],
  ["die Naturkatastrophe", "-n", "la catastrofe naturale", 1],
  ["das Treibhausgas", "-e", "il gas serra", 1],
  ["der Treibhauseffekt", "–", "l'effetto serra", 1],
  ["die Umweltverschmutzung", "–", "l'inquinamento ambientale", 1],
  ["die Entwaldung", "–", "la deforestazione", 1],
  ["der Verbrauch", "–", "il consumo", 1],
  ["die Verschwendung", "–", "lo spreco", 1],
  ["der Rohstoff", "-e", "la materia prima", 1],
  ["der Schaden", "Schäden", "il danno", 1],
  ["der Trampelpfad", "-e", "il sentiero battuto", 1],
  ["die Erosion", "-en", "l'erosione", 1],
  ["selten / geschützt", "", "raro / protetto", 1],
  ["die Art", "-en", "la specie", 1],
  ["das Taxon", "Taxa", "il taxon", 1],
  ["die Rangstufe", "-n", "il rango (tassonomico)", 1],
  ["die Gattung", "-en", "il genere", 1],
  ["die Familie", "-n", "la famiglia", 1],
  ["die Flora", "Floren", "la flora", 1],
  ["die Vegetation", "-en", "la vegetazione", 1],
  ["die Pflanzengemeinschaft", "-en", "la comunità vegetale", 1],
  ["die Aufforstung", "-en", "il rimboschimento", 1],
  ["das Gebiet", "-e", "l'area, il territorio", 1],
  ["die Erhebung", "-en", "il rilevamento", 1],
  ["der Lebensraum", "-räume", "l'habitat", 1],
  ["die Höhenlage", "-n", "l'altitudine", 1],
  ["das Substrat", "-e", "il substrato", 1],
  ["die Dünenvegetation", "–", "la vegetazione dunale", 1],
  ["der Wald", "Wälder", "il bosco", 1],
  ["die Wiese / die Weide", "-n", "il prato / il pascolo", 1],
  ["der Tannenwald", "-wälder", "il bosco di abete bianco", 1],
  ["der Fichtenwald", "-wälder", "la pecceta (abete rosso)", 1],
  ["das Grasland", "–", "la prateria", 1],
  ["die Pflanzenblindheit (plant blindness)", "–", "la cecità verso le piante", 1],
  ["die Unfähigkeit", "–", "l'incapacità", 1],
  ["der Wert", "-e", "il valore", 1],
  ["die Grundlage des Lebens", "–", "la base della vita", 1],
  ["der Zoozentrismus", "–", "lo zoocentrismo", 1],
  ["das Vorurteil", "-e", "il pregiudizio", 1],
  ["anthropozentrisch", "", "antropocentrico", 1],
  ["die Erhaltung", "–", "la conservazione", 1],
  ["die Neugier", "–", "la curiosità", 1],
  ["die Fantasie", "-n", "la fantasia", 1],
  ["die nachhaltige Entwicklung", "–", "lo sviluppo sostenibile", 1],
  ["das Experiment", "-e", "l'esperimento", 1],
  ["der Samen", "-", "il seme", 1],
  ["keimen / die Keimung", "", "germinare / la germinazione", 1],
  ["die Watte", "–", "il cotone", 1],
  ["der Behälter", "-", "il contenitore", 1],
  ["abdecken", "", "coprire", 1],
  ["das Ergebnis", "-se", "il risultato", 1],
  ["die Kresse", "–", "il crescione", 1],
  ["die Hypothese", "-n", "l'ipotesi", 1],
  ["eine Hypothese formulieren", "", "formulare un'ipotesi", 1],
  ["Daten sammeln / analysieren", "", "raccogliere / analizzare dati", 1],
  ["die Beobachtung", "-en", "l'osservazione", 1],
  ["der Forschungskreis", "-e", "il ciclo della ricerca", 1],
  ["die Vermutung", "-en", "la supposizione, l'ipotesi", 1],
  ["die Gefäßpflanze", "-n", "la pianta vascolare", 1],
  ["der Kormophyt", "-en", "la cormofita", 1],
  ["die Wurzel", "-n", "la radice", 1],
  ["der Stängel / die Sprossachse", "- / -n", "il fusto", 1],
  ["das Blatt", "Blätter", "la foglia", 1],
  ["das Keimblatt", "-blätter", "il cotiledone", 1],
  ["die Monokotylen / Dikotylen (Pl.)", "", "monocotiledoni / dicotiledoni", 1],
  ["die Blüte", "-n", "il fiore", 2],
  ["der Bestandteil", "-e", "la parte, il componente", 2],
  ["das Kronblatt", "-blätter", "il petalo", 2],
  ["das Kelchblatt", "-blätter", "il sepalo", 2],
  ["das Perigonblatt / Tepal", "-blätter / -en", "il tepalo", 2],
  ["das Staubblatt", "-blätter", "lo stame", 2],
  ["der Staubfaden", "-fäden", "il filamento", 2],
  ["der Staubbeutel", "-", "l'antera", 2],
  ["der Stempel", "-", "il pistillo", 2],
  ["der Fruchtknoten", "-", "l'ovario", 2],
  ["die Samenanlage", "-n", "l'ovulo", 2],
  ["der Griffel", "-", "lo stilo", 2],
  ["die Narbe", "-n", "lo stigma", 2],
  ["verwachsen", "", "saldato, concresciuto", 2],
  ["die Lupe", "-n", "la lente d'ingrandimento", 2],
  ["die Frucht", "Früchte", "il frutto", 2],
  ["die Steinfrucht", "-früchte", "la drupa", 2],
  ["die Beere", "-n", "la bacca", 2],
  ["das Perikarp / Exokarp / Mesokarp / Endokarp", "", "pericarpo / esocarpo / mesocarpo / endocarpo", 2],
  ["fleischig / holzig", "", "carnoso / legnoso", 2],
  ["die Samenschale", "-n", "il tegumento del seme", 2],
  ["der Keimling / der Embryo", "-e / -s", "l'embrione", 2],
  ["das Endosperm", "-e", "l'endosperma", 2],
  ["unreif / reif", "", "immaturo / maturo", 2],
  ["der Klatschmohn", "–", "il papavero", 2],
  ["das Merkmal", "-e", "la caratteristica", 2],
  ["der Schulgarten / der Schulhof", "-gärten / -höfe", "l'orto / il cortile scolastico", 2],
  ["die Bildung", "–", "l'educazione, la formazione", 2],
  ["der Inhalt", "-e", "il contenuto", 2],
  ["die Kompetenz", "-en", "la competenza", 2],
  ["beobachten / beschreiben", "", "osservare / descrivere", 2],
  ["vergleichen / klassifizieren", "", "confrontare / classificare", 2],
  ["messen / experimentieren", "", "misurare / sperimentare", 2],
  ["die sinnliche Erfahrung", "-en", "l'esperienza sensoriale", 2],
  ["unersetzlich / verletzbar", "", "insostituibile / vulnerabile", 2],
  ["das Verantwortungsgefühl", "–", "il senso di responsabilità", 2],
  ["säen / pflanzen / pflegen", "", "seminare / piantare / curare", 2],
  ["ertasten", "", "riconoscere al tatto", 2],
  ["auswendig lernen", "", "imparare a memoria", 2],
  ["das Vorwissen", "–", "le conoscenze pregresse", 2],
  ["die Interaktion", "-en", "l'interazione", 2],
  ["der Austausch", "–", "lo scambio", 2],
  ["die Ko-Konstruktion", "–", "la co-costruzione", 2],
  ["das Herbarium / das Herbar", "Herbarien", "l'erbario", 2],
  ["der Herbarbogen", "-bögen", "il foglio d'erbario", 2],
  ["der Beleg", "-e", "il campione (d'erbario)", 2],
  ["die Sammlung", "-en", "la collezione", 2],
  ["sammeln / bestimmen", "", "raccogliere / identificare", 2],
  ["pressen / trocknen", "", "pressare / essiccare", 2],
  ["aufkleben / befestigen", "", "incollare / fissare", 2],
  ["beschriften / das Etikett", "- / -en", "etichettare / l'etichetta", 2],
  ["der Blühzeitpunkt", "-e", "il periodo di fioritura", 2],
  ["der Klimawandel", "–", "il cambiamento climatico", 2],
  ["die Wildpflanze", "-n", "la pianta selvatica", 2],
  ["das Exemplar", "-e", "l'esemplare", 2],
  ["das Naturschutzgebiet", "-e", "la riserva naturale", 2],
  ["welken", "", "appassire", 2],
  ["der Bestimmungsschlüssel", "-", "la chiave dicotomica", 2],
  ["saugfähiges Papier / Löschpapier", "", "carta assorbente", 2],
  ["die Zwischenlage („Windel“)", "-n", "lo strato intermedio («pannolino»)", 2],
  ["die Blumenpresse", "-n", "la pressa per fiori", 2],
  ["die Feuchtigkeit", "–", "l'umidità", 2],
  ["schimmeln", "", "ammuffire", 2],
  ["der Fundort", "-e", "il luogo di ritrovamento", 2],
  ["der Standort", "-e", "l'habitat, la stazione", 2],
  ["das Datum / der Sammler", "Daten / -", "la data / il raccoglitore", 2],
  ["die Meereshöhe", "–", "l'altitudine s.l.m.", 2],
  ["der Klebestreifen", "-", "il nastro adesivo", 2],
  ["die Mappe / die Schublade", "-n", "la cartella / il cassetto", 2],
  ["der botanische Garten", "-gärten", "l'orto botanico", 2],
  ["das Schild", "-er", "il cartellino", 2],
  ["das Verbreitungsgebiet", "-e", "l'areale", 2],
  ["die Heilpflanze", "-n", "la pianta medicinale", 2],
  ["heimisch / einheimisch", "", "autoctono, indigeno", 2],
  ["gebietsfremd / exotisch", "", "alloctono / esotico", 2],
  ["das Gewächshaus", "-häuser", "la serra", 2],
  ["die Artenvielfalt / Biodiversität", "–", "la biodiversità", 2],
  ["die Umweltbildung", "–", "l'educazione ambientale", 2],
  ["die Führung", "-en", "la visita guidata", 2],
  ["die Schatzsuche", "-n", "la caccia al tesoro", 2],
  ["die Zerstörung", "-en", "la distruzione", 3],
  ["die Verschlechterung", "-en", "il degrado", 3],
  ["die Fragmentierung", "-en", "la frammentazione", 3],
  ["die Hauptursache", "-n", "la causa principale", 3],
  ["der Verlust", "-e", "la perdita", 3],
  ["die Sumpf-Schwertlilie", "-n", "il giaggiolo acquatico", 3],
  ["das Süßwassergewässer", "-", "le acque dolci", 3],
  ["der Fluss / der Bach", "Flüsse / Bäche", "il fiume / il torrente", 3],
  ["der See / der Teich", "-n / -e", "il lago / lo stagno", 3],
  ["das Reisfeld", "-er", "la risaia", 3],
  ["die Eutrophierung", "-en", "l'eutrofizzazione", 3],
  ["die Anreicherung", "-en", "l'arricchimento", 3],
  ["das Nährsalz", "-e", "il sale nutritivo", 3],
  ["das Nitrat / das Phosphat", "-e", "il nitrato / il fosfato", 3],
  ["die Alge", "-n", "l'alga", 3],
  ["die Algenblüte", "-n", "la fioritura algale", 3],
  ["das Düngemittel", "-", "il fertilizzante", 3],
  ["das Abwasser", "-wässer", "le acque reflue", 3],
  ["die Selbstreinigung", "–", "l'autodepurazione", 3],
  ["der Abbau", "–", "la decomposizione", 3],
  ["der Sauerstoff", "–", "l'ossigeno", 3],
  ["der Sauerstoffmangel / die Hypoxie", "–", "la carenza di ossigeno / ipossia", 3],
  ["anoxisch / anaerob", "", "anossico / anaerobio", 3],
  ["der Grund (des Gewässers)", "–", "il fondo", 3],
  ["die Art (einheimisch / gebietsfremd)", "-en", "la specie (autoctona / alloctona)", 3],
  ["autochthon / allochthon", "", "autoctono / alloctono", 3],
  ["einführen / die Einführung", "", "introdurre / l'introduzione", 3],
  ["angepflanzt", "", "coltivato, piantato", 3],
  ["spontan vorkommend", "", "spontaneo", 3],
  ["unbeständig", "", "casuale", 3],
  ["eingebürgert", "", "naturalizzato", 3],
  ["invasiv", "", "invasivo", 3],
  ["der Archäophyt", "-en", "l'archeofita (prima del 1492)", 3],
  ["der Neophyt", "-en", "la neofita (dopo il 1492)", 3],
  ["besiedeln", "", "colonizzare", 3],
  ["die Generation", "-en", "la generazione", 3],
  ["sich vermehren / sich fortpflanzen", "", "moltiplicarsi / riprodursi", 3],
  ["eindringen", "", "invadere, penetrare", 3],
  ["das ökologische Optimum", "–", "l'optimum ecologico", 3],
  ["biotisch / abiotisch", "", "biotico / abiotico", 3],
  ["der Parasit", "-en", "il parassita", 3],
  ["das Raubtier", "-e", "il predatore", 3],
  ["der Konkurrent", "-en", "il concorrente", 3],
  ["die Ausbreitung", "–", "la diffusione", 3],
  ["die Herkunft", "–", "l'origine", 3],
  ["die Robinie", "-n", "la robinia", 3],
  ["der Götterbaum", "-bäume", "l'ailanto", 3],
  ["der Seidenspinner", "-", "il baco da seta", 3],
  ["die Raupe", "-n", "il bruco", 3],
  ["die Seide", "-n", "la seta", 3],
  ["das Greiskraut", "-kräuter", "il senecio", 3],
  ["giftig / das Alkaloid", "- / -e", "velenoso / l'alcaloide", 3],
  ["die Nutztiere (Pl.)", "", "gli animali da allevamento", 3],
  ["die Sumpfschildkröte", "-n", "la testuggine palustre", 3],
  ["die Schmuckschildkröte", "-n", "la tartaruga dalle orecchie rosse", 3],
  ["das Eichhörnchen", "-", "lo scoiattolo (rosso)", 3],
  ["das Grauhörnchen", "-", "lo scoiattolo grigio", 3],
  ["das Fell", "-e", "la pelliccia", 3],
  ["das Haarbüschel", "-", "il ciuffo di peli", 3],
  ["der Wettbewerb um Ressourcen", "–", "la competizione per le risorse", 3],
  ["verdrängen", "", "soppiantare", 3],
  ["die Verordnung", "-en", "il regolamento", 4],
  ["die Prävention", "-en", "la prevenzione", 4],
  ["das Management", "-s", "la gestione", 4],
  ["die Einbringung / Einschleppung", "-en", "l'introduzione (involontaria)", 4],
  ["in Kraft treten", "", "entrare in vigore", 4],
  ["die Ökosystemdienstleistung", "-en", "il servizio ecosistemico", 4],
  ["die Unionsliste", "-n", "l'elenco dell'Unione", 4],
  ["das Verbot", "-e", "il divieto", 4],
  ["der Handel / der Besitz", "–", "il commercio / il possesso", 4],
  ["der Transport / die Haltung", "–", "il trasporto / l'allevamento", 4],
  ["das Aussetzen (in die Natur)", "–", "il rilascio (in natura)", 4],
  ["der Mitgliedstaat", "-en", "lo Stato membro", 4],
  ["das Überwachungssystem", "-e", "il sistema di sorveglianza", 4],
  ["entfernen", "", "rimuovere", 4],
  ["der Aktionsplan", "-pläne", "il piano d'azione", 4],
  ["die Genehmigung / die Ausnahme", "-en / -n", "l'autorizzazione / la deroga", 4],
  ["die Biberratte", "-n", "la nutria", 4],
  ["der Signalkrebs", "-e", "il gambero della California", 4],
  ["die Asiatische Hornisse", "-n", "il calabrone asiatico", 4],
  ["das Drüsige Springkraut", "–", "la balsamina ghiandolosa", 4],
  ["der Naturschutz", "–", "la tutela della natura", 4],
  ["die Naturschutzbiologie", "–", "la biologia della conservazione", 4],
  ["anthropisch", "", "antropico", 4],
  ["entgegenwirken", "", "contrastare", 4],
  ["die Rote Liste", "-n", "la Lista Rossa", 4],
  ["die Blaue Liste", "-n", "la Lista Blu", 4],
  ["gefährdet / bedroht", "", "minacciato", 4],
  ["das Aussterben", "–", "l'estinzione", 4],
  ["ausgestorben", "", "estinto", 4],
  ["vom Aussterben bedroht (CR)", "", "in pericolo critico", 4],
  ["stark gefährdet (EN)", "", "in pericolo", 4],
  ["gefährdet (VU)", "", "vulnerabile", 4],
  ["potenziell gefährdet (NT)", "", "quasi minacciato", 4],
  ["nicht gefährdet (LC)", "", "non minacciato", 4],
  ["unzureichende Datengrundlage (DD)", "", "dati insufficienti", 4],
  ["nicht ausgewertet (NE)", "", "non valutato", 4],
  ["die Säugetiere / die Vögel (Pl.)", "", "i mammiferi / gli uccelli", 4],
  ["das Kriterium", "Kriterien", "il criterio", 4],
  ["die Abnahme der Bestandesgröße", "–", "la riduzione della popolazione", 4],
  ["die geographische Verbreitung", "–", "la distribuzione geografica", 4],
  ["die Population", "-en", "la popolazione", 4],
  ["fortpflanzungsfähig", "", "in grado di riprodursi", 4],
  ["der Rückgang / die Schwankung", "-gänge / -en", "il declino / la fluttuazione", 4],
  ["das Aussterberisiko", "-risiken", "il rischio di estinzione", 4],
  ["der Erhaltungszustand", "–", "lo stato di conservazione", 4],
  ["der Steinbrech", "-e", "la sassifraga", 4],
  ["das Gesetz", "-e", "la legge", 5],
  ["das Landesgesetz", "-e", "la legge provinciale", 5],
  ["rechtliche Bedeutung", "", "valore giuridico", 5],
  ["das Schutzgebiet", "-e", "l'area protetta", 5],
  ["das Rahmengesetz", "-e", "la legge quadro", 5],
  ["der Nationalpark", "-s", "il parco nazionale", 5],
  ["der Naturpark", "-s", "il parco naturale", 5],
  ["das Feuchtgebiet", "-e", "la zona umida", 5],
  ["die Landesfläche", "-n", "la superficie del territorio", 5],
  ["das Stilfser Joch", "–", "lo Stelvio", 5],
  ["das Biotop", "-e", "il biotopo", 5],
  ["das Naturdenkmal", "-mäler", "il monumento naturale", 5],
  ["die Quelle / der Wasserfall", "-n / -fälle", "la sorgente / la cascata", 5],
  ["die Höhle", "-n", "la grotta", 5],
  ["das Weltnaturerbe", "–", "il patrimonio naturale mondiale", 5],
  ["die Richtlinie", "-n", "la direttiva", 5],
  ["die Vogelschutzrichtlinie", "–", "la Direttiva Uccelli", 5],
  ["die FFH-/Habitatrichtlinie", "–", "la Direttiva Habitat", 5],
  ["das Netzwerk / das Netz", "-e", "la rete", 5],
  ["der Anhang", "-hänge", "l'allegato", 5],
  ["schützenswert", "", "degno di protezione", 5],
  ["BEG (Besonderes Schutzgebiet)", "", "ZSC (Zona Speciale di Conservazione)", 5],
  ["BSG (Besonderes Vogelschutzgebiet)", "", "ZPS (Zona di Protezione Speciale)", 5],
  ["der Hektar", "-", "l'ettaro", 5],
  ["das Ökosystem", "-e", "l'ecosistema", 5],
  ["die Lebensgemeinschaft / Biozönose", "-en", "la comunità di viventi / biocenosi", 5],
  ["Stoffe und Energie austauschen", "", "scambiare materia ed energia", 5],
  ["das dynamische Gleichgewicht", "–", "l'equilibrio dinamico", 5],
  ["offenes System", "", "sistema aperto", 5],
  ["unbelebt / belebt", "", "non vivente / vivente", 5],
  ["der Produzent (Erzeuger)", "-en", "il produttore", 5],
  ["der Konsument (Verbraucher)", "-en", "il consumatore", 5],
  ["der Destruent (Zersetzer)", "-en", "il decompositore", 5],
  ["autotroph / heterotroph", "", "autotrofo / eterotrofo", 5],
  ["die Bakterie / der Pilz", "-n / -e", "il batterio / il fungo", 5],
  ["der Kreislauf / der Zyklus", "-läufe / Zyklen", "il ciclo", 5],
  ["das Biom", "-e", "il bioma", 5],
  ["festländisch / terrestrisch", "", "terrestre", 5],
  ["der Niederschlag", "-schläge", "la precipitazione", 5],
  ["die Temperatur", "-en", "la temperatura", 5],
  ["der Breitengrad", "-e", "la latitudine, il parallelo", 5],
  ["die Höhe", "-n", "l'altitudine", 5],
  ["die Wüste", "-n", "il deserto", 5],
  ["die Sandwüste / Steinwüste", "-n", "deserto di sabbia / roccioso", 5],
  ["die Halbwüste", "-n", "il semideserto", 5],
  ["die Steppe", "-n", "la steppa", 5],
  ["die Savanne", "-n", "la savana", 5],
  ["die Tundra", "Tundren", "la tundra", 5],
  ["die Taiga (borealer Nadelwald)", "–", "la taiga (foresta boreale di conifere)", 5],
  ["der laubabwerfende Wald", "-wälder", "la foresta decidua", 5],
  ["der Regenwald", "-wälder", "la foresta pluviale", 5],
  ["die Macchia", "–", "la macchia mediterranea", 5],
  ["die Trockenzeit / die Regenzeit", "-en", "la stagione secca / delle piogge", 5],
  ["die Temperaturschwankung", "-en", "l'escursione termica", 5],
  ["kontinentales Klima", "", "clima continentale", 5],
  ["die Anpassung", "-en", "l'adattamento", 5],
  ["nachtaktiv", "", "notturno (attivo di notte)", 5],
  ["das Huftier", "-e", "l'ungulato", 5],
  ["das Nagetier", "-e", "il roditore", 5],
  ["der Strauch", "Sträucher", "l'arbusto", 5],
  ["krautig", "", "erbaceo", 5],
  ["schirmförmige Krone", "", "chioma a ombrello", 5],
  ["der Löwe / die Giraffe / das Nashorn", "", "il leone / la giraffa / il rinoceronte", 5],
];

const BIO_LESSONS = {
  1: "Crisi ambientali, flora e vegetazione, plant blindness, metodo scientifico",
  2: "Fiore, frutto, didattica, erbario, orto botanico",
  3: "Distruzione degli habitat, eutrofizzazione, specie alloctone",
  4: "Regolamento UE, conservazione, Liste Rosse, IUCN",
  5: "Leggi, aree protette, Natura 2000, ecosistemi, biomi"
};

// ===== Slide «Lezione 1 – Wagensommer»: solo contenuti delle slide =====
// Frasi da completare: {risposta|alternativa}
const BIO_CLOZE = [
  { s: "Taxon (Mehrzahl: {Taxa}): Einheit, der eine Gruppe von {Lebewesen} zugeordnet wird, ohne dass die taxonomische {Rangstufe} festgelegt wird.", it: "Taxon: unità a cui si assegna un gruppo di organismi senza fissarne il rango tassonomico.", t: "Grundbegriffe" },
  { s: "Die {Flora} ist die Gesamtheit/Liste der {Pflanzenarten}, die in einem bestimmten {Gebiet} leben.", it: "La flora è l'insieme/elenco delle specie vegetali che vivono in una determinata area.", t: "Flora" },
  { s: "Die Kenntnis der Flora stellt den ersten {Schritt} jeder Untersuchung der {Vegetation} dar.", it: "La conoscenza della flora è il primo passo di ogni studio della vegetazione.", t: "Flora" },
  { s: "Vegetation: {Pflanzengemeinschaft}, die aus verschiedenen Pflanzenarten besteht, die nebeneinander wachsen, da sie ähnliche {ökologische} Bedürfnisse haben.", it: "Vegetazione: comunità vegetale di specie diverse che crescono vicine perché hanno esigenze ecologiche simili.", t: "Vegetation" },
  { s: "«Räumlich auf natürliche Weise angeordnet» bedeutet, dass eine {Aufforstung} keine Vegetation ist.", it: "«Disposta nello spazio in modo naturale» significa che un rimboschimento non è vegetazione.", t: "Vegetation" },
  { s: "Bei der Erhebung der Flora wird der {Name} aller in einem bestimmten Gebiet vorkommenden {Pflanzenarten} notiert.", it: "Nel rilevamento della flora si annota il nome di tutte le specie vegetali presenti in un'area.", t: "Erhebung der Flora" },
  { s: "Die Pflanzen werden gesammelt, identifiziert, {getrocknet} und in einem {Herbarium} aufbewahrt.", it: "Le piante vengono raccolte, identificate, essiccate e conservate in un erbario.", t: "Erhebung der Flora" },
  { s: "Ökologische Informationen: {Lebensraum}, {Höhenlage}, {Substrat}.", it: "Informazioni ecologiche: habitat, altitudine, substrato.", t: "Erhebung der Flora" },
  { s: "{Seltene} und {geschützte} Arten dürfen nicht gesammelt werden!", it: "Le specie rare e protette non devono essere raccolte!", t: "Direkte Schäden" },
  { s: "Trampeln auf {Dünen}: Trampelpfade = {Erosion}.", it: "Calpestare le dune: sentieri battuti = erosione.", t: "Direkte Schäden" },
  { s: "Freisetzung von {Treibhausgasen} in die Atmosphäre (= {Treibhauseffekt}).", it: "Rilascio di gas serra nell'atmosfera (= effetto serra).", t: "Krisen" },
  { s: "{Verbrauch} und {Verschwendung} von Energie und {Rohstoffen}.", it: "Consumo e spreco di energia e materie prime.", t: "Krisen" },
  { s: "Globale Erwärmung: {Korallenbleiche}, Abschmelzen der {Gletscher}, {Desertifikation}.", it: "Riscaldamento globale: sbiancamento dei coralli, scioglimento dei ghiacciai, desertificazione.", t: "Krisen" },
  { s: "Plant blindness ist die {Unfähigkeit} der Menschheit, Pflanzen zu sehen und ihren {Wert} zu erkennen.", it: "La plant blindness è l'incapacità dell'umanità di vedere le piante e riconoscerne il valore.", t: "Plant blindness" },
  { s: "Doch Pflanzen sind die {Grundlage} des Lebens.", it: "Eppure le piante sono la base della vita.", t: "Plant blindness" },
  { s: "Im Gegensatz zu Tieren haben Pflanzen kein {Gesicht} und {bewegen} sich auch nicht.", it: "A differenza degli animali, le piante non hanno un volto e non si muovono.", t: "Ursachen" },
  { s: "Culture: Kinder fühlen sich mehr zu {Tieren} als zu Pflanzen hingezogen ({Zoozentrismus}).", it: "Cultura: i bambini sono più attratti dagli animali che dalle piante (zoocentrismo).", t: "Ursachen" },
  { s: "Pflanzen sind leichter {verfügbar} und {manipulierbar} im Vergleich zu Tieren.", it: "Le piante sono più facilmente disponibili e manipolabili rispetto agli animali.", t: "Ursachen" },
  { s: "Irrtümliches {anthropozentrisches} {Vorurteil}, Pflanzen seien den Tieren unterlegen.", it: "Errato pregiudizio antropocentrico secondo cui le piante sarebbero inferiori agli animali.", t: "Folgen" },
  { s: "Geringe {Investitionen} in die Forschung und {Erhaltung} von Pflanzen im Vergleich zu Tieren.", it: "Scarsi investimenti nella ricerca e nella conservazione delle piante rispetto agli animali.", t: "Folgen" },
  { s: "„Man schützt nur, was man {liebt}, und man liebt nur, was man {kennt}.“ (Konrad Lorenz)", it: "«Si protegge solo ciò che si ama, e si ama solo ciò che si conosce.»", t: "Folgen" },
  { s: "Der Begriff „Plant Blindness“ wird heute oft durch „Plant {Awareness} {Disparity}“ ersetzt.", it: "Il termine «plant blindness» oggi è spesso sostituito da «plant awareness disparity» (PAD).", t: "Vorbeugen" },
  { s: "Um plant blindness vorzubeugen, ist {Bildung}, insbesondere in {Kindergärten} und {Grundschulen}, unerlässlich.", it: "Per prevenire la plant blindness è indispensabile l'educazione, soprattutto nella scuola dell'infanzia e primaria.", t: "Vorbeugen" },
  { s: "Angeborene Fähigkeiten der Kinder: {Neugier}, {Fantasie}, {Spontaneität}.", it: "Capacità innate dei bambini: curiosità, fantasia, spontaneità.", t: "Vorbeugen" },
  { s: "Eine Zukunft für neue Generationen sichern ({nachhaltige} Entwicklung).", it: "Garantire un futuro alle nuove generazioni (sviluppo sostenibile).", t: "Vorbeugen" },
  { s: "Samen zum {Keimen} auf Baumwolle in 3 verschiedene {Behälter} legen.", it: "Mettere i semi a germinare sul cotone in 3 contenitori diversi.", t: "Experiment" },
  { s: "Einen Behälter vollständig {abdecken}, einen {teilweise} abdecken und einen {unbedeckt} lassen.", it: "Coprire completamente un contenitore, uno parzialmente e lasciarne uno scoperto.", t: "Experiment" },
  { s: "Eine {Hypothese} formulieren – ein {Experiment} durchführen – {Daten} sammeln.", it: "Formulare un'ipotesi – fare un esperimento – raccogliere dati.", t: "Wissenschaftliche Methode" },
  { s: "Die gesammelten Daten {analysieren} und zu einer wissenschaftlich korrekten {Antwort} gelangen.", it: "Analizzare i dati raccolti e arrivare a una risposta scientificamente corretta.", t: "Wissenschaftliche Methode" },
  { s: "Die drei Grundorgane der Gefäßpflanze: {Wurzel}, {Stängel} und {Blatt}.", it: "I tre organi fondamentali della pianta vascolare: radice, fusto e foglia.", t: "Keimung" },
  { s: "Monokotyledonen und Dikotyledonen haben eine unterschiedliche Anzahl embryonaler Blätter ({1|ein|eins} oder {2|zwei} {Keimblätter}).", it: "Monocotiledoni e dicotiledoni hanno un numero diverso di foglie embrionali (1 o 2 cotiledoni).", t: "Keimung" },
  { s: "{Zeichnen} ist ein hervorragendes {Hilfsmittel}, um Kindern die Veranschaulichung der Themen zu ermöglichen.", it: "Disegnare è uno strumento eccellente per aiutare i bambini a visualizzare gli argomenti.", t: "Keimung" },
  { s: "Kormus = {Wurzel} + {Spross|Sprossachse} + {Blatt}.", it: "Cormo = radice + fusto + foglia.", t: "Hilfe für L2" },
  { s: "Kormophyten: {Farnpflanzen}, {Nacktsamer}, {Bedecktsamer}.", it: "Cormofite: felci, gimnosperme, angiosperme.", t: "Hilfe für L2" }
];

// Quiz a scelta multipla: o[0] è la risposta giusta
const BIO_QUIZ = [
  { q: "Was ist ein Taxon?", o: ["Eine Einheit, der eine Gruppe von Lebewesen zugeordnet wird, ohne die Rangstufe festzulegen", "Die Liste aller Pflanzenarten eines Gebiets", "Eine Pflanzengemeinschaft mit ähnlichen ökologischen Bedürfnissen", "Ein getrocknetes Exemplar im Herbarium"] },
  { q: "Wie lautet die Mehrzahl von «Taxon»?", o: ["Taxa", "Taxone", "Taxons", "Taxen"] },
  { q: "Was ist die Flora?", o: ["Die Gesamtheit/Liste aller Pflanzentaxa in einem bestimmten Gebiet oder ökologischen Kontext", "Eine Pflanzengemeinschaft, die räumlich auf natürliche Weise angeordnet ist", "Die Aufforstung eines Gebiets", "Die Lehre von den Tieren"] },
  { q: "Was ist Vegetation?", o: ["Eine Pflanzengemeinschaft aus verschiedenen Arten, die nebeneinander wachsen und miteinander interagieren", "Die Liste aller Pflanzenarten Italiens", "Eine taxonomische Rangstufe", "Jede Fläche mit gepflanzten Bäumen"] },
  { q: "Ist eine Aufforstung Vegetation?", o: ["Nein, weil sie nicht räumlich auf natürliche Weise angeordnet ist", "Ja, weil dort Bäume wachsen", "Ja, aber nur im Gebirge", "Nein, weil sie keine Flora hat"] },
  { q: "Was ist der erste Schritt jeder Untersuchung der Vegetation?", o: ["Die Kenntnis der Flora", "Die Aufforstung", "Das Experiment mit Samen", "Die Rote Liste"] },
  { q: "Welche Informationen sammelt man bei der Erhebung der Flora neben dem Namen der Arten?", o: ["Geografische (Sammelort) und ökologische (Lebensraum, Höhenlage, Substrat)", "Nur die Farbe der Blüten", "Nur den Preis der Pflanzen", "Keine weiteren Informationen"] },
  { q: "Welches ist ein Beispiel für eine Flora?", o: ["Flora der Alpen", "Buchenwald", "Dünenvegetation", "Macchia"] },
  { q: "Welches ist ein Beispiel für Vegetation?", o: ["Dünenvegetation", "Flora Italiens", "Flora der Stadt Rom", "Segetalflora"] },
  { q: "Welche Vegetation zeigt die Folie aus Le Cesine (Lecce)?", o: ["Dünenvegetation", "Fichtenwald", "Tannenwald", "alpines Grasland"] },
  { q: "Welche Vegetation zeigt die Folie aus den Dolomiten?", o: ["Fichtenwald", "Dünenvegetation", "Tannenwald", "Wiese/Weide"] },
  { q: "Welche Vegetation zeigt die Folie aus Kefalonia (Griechenland)?", o: ["Tannenwald", "Fichtenwald", "alpines Grasland", "Dünenvegetation"] },
  { q: "Welche Vegetation zeigt die Folie aus dem Gran Sasso (Abruzzo)?", o: ["alpines Grasland", "Tannenwald", "Dünenvegetation", "Fichtenwald"] },
  { q: "Was zeigt die Folie aus den Monti Aurunci (Lazio)?", o: ["Wald und Wiese/Weide", "Dünenvegetation", "Fichtenwald", "Tannenwald"] },
  { q: "Wie heißt das Edelweiss wissenschaftlich?", o: ["Leontopodium alpinum Cass.", "Ruscus aculeatus L.", "Cypripedium calceolus L.", "Gentiana lutea L."] },
  { q: "Wie heißt der Mäusedorn wissenschaftlich?", o: ["Ruscus aculeatus L.", "Leontopodium alpinum Cass.", "Primula daonensis (Leyb.) Leyb.", "Gentiana lutea L."] },
  { q: "Welche Art steht NICHT auf der Folie «Seltene und geschützte Arten dürfen nicht gesammelt werden»?", o: ["Ruscus aculeatus L. (Mäusedorn)", "Cypripedium calceolus L.", "Primula daonensis (Leyb.) Leyb.", "Gentiana lutea L. subsp. lutea"] },
  { q: "Was ist KEIN direkter Schaden an Flora und Vegetation laut Folie?", o: ["Pflanzen zeichnen", "Trampeln auf Dünen", "Motocross in der Natur", "Seltene und geschützte Arten sammeln"] },
  { q: "Was verursachen Trampelpfade auf Dünen?", o: ["Erosion", "Korallenbleiche", "Aufforstung", "Keimung"] },
  { q: "Was ist der Treibhauseffekt laut Folie?", o: ["Freisetzung (und Anstieg) von Treibhausgasen in die Atmosphäre", "Das Abschmelzen der Gletscher", "Die Verschwendung von Wasser", "Die Entwaldung des Amazonas"] },
  { q: "Welches Beispiel für Entwaldung nennt die Folie?", o: ["Amazonas-Regenwald", "Dolomiten", "Gran Sasso", "Kefalonia"] },
  { q: "Welche Naturkatastrophe zeigt die Folie?", o: ["Dolomiten 2018", "Le Cesine 2018", "Gran Sasso 2009", "Monti Aurunci 2020"] },
  { q: "Wer hat den Begriff «plant blindness» geprägt?", o: ["Wandersee & Schussler (1999)", "Konrad Lorenz", "Gould (1993)", "Fthenakis (2009)"] },
  { q: "Was ist plant blindness?", o: ["Die Unfähigkeit der Menschheit, Pflanzen zu sehen und ihren Wert zu erkennen", "Eine Pflanzenkrankheit", "Die Unfähigkeit der Pflanzen, Licht zu sehen", "Ein Experiment mit verdeckten Samen"] },
  { q: "Welche zwei Ursachen nennen Wandersee und Schussler?", o: ["Human nature (fehlende visual attention) und Culture (Zoozentrismus)", "Klimawandel und Erosion", "Zu wenig Licht und zu wenig Wasser", "Aufforstung und Entwaldung"] },
  { q: "Was bedeutet Zoozentrismus hier?", o: ["Kinder fühlen sich mehr zu Tieren als zu Pflanzen hingezogen", "Tiere fressen zu viele Pflanzen", "Zoos sind wichtiger als botanische Gärten", "Pflanzen wachsen im Zoo"] },
  { q: "Was ist der visual cortex?", o: ["Der Bereich der Großhirnrinde, der visuelle Informationen verarbeitet", "Ein Teil der Pflanze", "Ein Teil des Auges, der Farben erkennt", "Ein Messgerät für Licht"] },
  { q: "Warum übersehen wir Pflanzen (human nature)?", o: ["Pflanzen haben kein Gesicht und bewegen sich nicht", "Pflanzen sind zu klein", "Pflanzen sind giftig", "Pflanzen wachsen nur nachts"] },
  { q: "Was ist KEINE Folge der plant blindness laut Folie?", o: ["Zu hohe Investitionen in die Erforschung von Pflanzen", "Unfähigkeit, Pflanzen in der Umwelt zu sehen", "Anthropozentrisches Vorurteil, Pflanzen seien den Tieren unterlegen", "Unfähigkeit, die Ästhetik des Pflanzenreichs zu schätzen"] },
  { q: "Von wem stammt das Zitat «Man schützt nur, was man liebt, und man liebt nur, was man kennt»?", o: ["Konrad Lorenz", "Gould", "Wandersee", "Schussler"] },
  { q: "Von wem stammt das Zitat «… kein Mensch wird jemals für das kämpfen, was er nicht liebt»?", o: ["Gould (1993)", "Konrad Lorenz", "Wandersee & Schussler", "Metzger & Labudde"] },
  { q: "Durch welchen Begriff wird «plant blindness» heute oft ersetzt?", o: ["Plant Awareness Disparity (PAD)", "Plant Blindness Disorder", "Zoozentrismus", "Plant Visual Attention"] },
  { q: "Wo ist Bildung gegen plant blindness besonders unerlässlich?", o: ["In Kindergärten und Grundschulen", "Nur an der Universität", "Nur in botanischen Gärten", "In Zoos"] },
  { q: "Welche angeborenen Fähigkeiten der Kinder nennt die Folie?", o: ["Neugier, Fantasie, Spontaneität", "Geduld, Ordnung, Disziplin", "Lesen, Schreiben, Rechnen", "Messen, Wiegen, Zählen"] },
  { q: "Wie viele Behälter braucht man für das Experiment «Was braucht eine Pflanze zum Leben?»?", o: ["3", "2", "4", "5"] },
  { q: "Worauf legt man die Samen im Experiment?", o: ["Auf Baumwolle", "Auf Sand", "Auf Papier", "Auf Steine"] },
  { q: "Welche Frage wird im Experiment NICHT gestellt?", o: ["Brauchen Pflanzen Dünger?", "Brauchen Pflanzen Licht?", "Brauchen Pflanzen Wasser?", "Brauchen Pflanzen Luft?"] },
  { q: "Was ist der erste Schritt der wissenschaftlichen Methode?", o: ["Eine Hypothese formulieren", "Daten analysieren", "Ein Experiment durchführen", "Zu einer Antwort gelangen"] },
  { q: "Was kommt im Forschungskreis direkt nach «Experiment durchführen»?", o: ["Beobachten & beschreiben", "Fragen stellen", "Ergebnisse erörtern", "Ideen & Vermutungen sammeln"] },
  { q: "Womit beginnt der Forschungskreis?", o: ["Fragen stellen", "Ergebnisse dokumentieren", "Experiment durchführen", "Beobachten & beschreiben"] },
  { q: "Welches sind die drei Grundorgane einer Gefäßpflanze?", o: ["Wurzel, Stängel, Blatt", "Blüte, Frucht, Samen", "Stempel, Staubblatt, Kronblatt", "Wurzel, Blüte, Samen"] },
  { q: "Wie viele Keimblätter haben Monokotyledonen?", o: ["1", "2", "3", "keine"] },
  { q: "Was gehört zu den Kormophyten?", o: ["Farnpflanzen, Nacktsamer, Bedecktsamer", "Algen, Pilze, Bakterien", "Moose und Flechten", "Nur Bäume"] },
  { q: "Pistillo heißt auf Deutsch …", o: ["Stempel", "Staubblatt", "Griffel", "Narbe"] },
  { q: "Ovario heißt auf Deutsch …", o: ["Fruchtknoten", "Samenanlage", "Staubbeutel", "Kelchblatt"] },
  { q: "Ovulo heißt auf Deutsch …", o: ["Samenanlage", "Fruchtknoten", "Narbe", "Griffel"] },
  { q: "Stame heißt auf Deutsch …", o: ["Staubblatt", "Stempel", "Kronblatt", "Staubfaden"] },
  { q: "Antera heißt auf Deutsch …", o: ["Staubbeutel", "Staubfaden", "Narbe", "Fruchtknoten"] },
  { q: "Petalo e sepalo heißen auf Deutsch …", o: ["Kronblatt und Kelchblatt", "Kelchblatt und Kronblatt", "Staubblatt und Keimblatt", "Perigonblatt und Keimblatt"] },
  { q: "Drupa e bacca heißen auf Deutsch …", o: ["Steinfrucht und Beere", "Beere und Steinfrucht", "Samen und Frucht", "Blüte und Frucht"] },
  { q: "Cotiledone heißt auf Deutsch …", o: ["Keimblatt", "Kelchblatt", "Kronblatt", "Staubblatt"] }
];

// Domande d'esame orale con risposta modello presa dalle slide
const BIO_ORAL = [
  { q: "Kann der Biologieunterricht helfen, aktuelle Umweltprobleme anzugehen?", it: "L'insegnamento della biologia può aiutare ad affrontare i problemi ambientali attuali?",
    a: ["Umwelt-, Klima- und Energie-Krisen, Entwaldung, Desertifikation und Umweltverschmutzung sind plant based Herausforderungen: Sie beziehen die Pflanzenwelt mit ein.", "Ihre Ursache liegt oft in der Pflanzenblindheit (plant blindness).", "Um plant blindness vorzubeugen, ist Bildung, insbesondere in Kindergärten und Grundschulen, unerlässlich."] },
  { q: "Welche Umwelt-, Klima- und Energie-Krisen kennen Sie?", it: "Quali crisi ambientali, climatiche ed energetiche conosce?",
    a: ["Globale Erwärmung: Korallenbleiche, Abschmelzen der Gletscher, Desertifikation, Naturkatastrophen (z. B. Dolomiten 2018).", "Freisetzung (und Anstieg) von Treibhausgasen in die Atmosphäre (= Treibhauseffekt).", "Umweltverschmutzung durch Industrien und Verkehr, Entwaldung (z. B. Amazonas-Regenwald).", "Verbrauch und Verschwendung von Energie und Rohstoffen: Heizung, Wasserverschwendung, Lebensmittelverschwendung."] },
  { q: "Welche direkten Schäden an Flora und Vegetation gibt es?", it: "Quali danni diretti alla flora e alla vegetazione esistono?",
    a: ["Trampeln auf Dünen (Trampelpfade = Erosion).", "Motocross in der Natur.", "Trampeln abseits des Pfades.", "Seltene und geschützte Arten sammeln: Sie dürfen nicht gesammelt werden (z. B. Gentiana lutea, Cypripedium calceolus, Leontopodium alpinum, Primula daonensis)."] },
  { q: "Was ist ein Taxon?", it: "Che cos'è un taxon?",
    a: ["Ein Taxon (Mehrzahl: Taxa) ist eine Einheit, der entsprechend bestimmter Kriterien eine Gruppe von Lebewesen zugeordnet wird, ohne dass die taxonomische Rangstufe festgelegt wird.", "Rangstufen sind z. B. Klasse, Ordnung, Familie, Gattung, Art, Unterart, Varietät."] },
  { q: "Was ist die Flora?", it: "Che cos'è la flora?",
    a: ["Die Flora ist die Gesamtheit/Liste aller Pflanzentaxa, die in einem bestimmten Gebiet wachsen (z. B. Flora Europas, Flora Italiens, Flora der Stadt Rom, Flora der Alpen)", "oder in einem spezifischen ökologischen Kontext (z. B. Segetalflora/Ackerbegleitflora, Waldflora).", "Die Kenntnis der Flora ist der erste Schritt jeder Untersuchung der Vegetation."] },
  { q: "Was ist Vegetation? Ist eine Aufforstung Vegetation?", it: "Che cos'è la vegetazione? Un rimboschimento è vegetazione?",
    a: ["Vegetation ist eine Pflanzengemeinschaft aus verschiedenen Pflanzenarten, die nebeneinander wachsen, da sie ähnliche ökologische Bedürfnisse haben, und miteinander interagieren, räumlich auf natürliche Weise angeordnet.", "Beispiele: Dünenvegetation, Macchia (mediterrane immergrüne Buschlandschaft), Buchenwald, Fichtenwald, Heide, Primärrasen.", "Eine Aufforstung ist keine Vegetation, weil sie nicht räumlich auf natürliche Weise angeordnet ist."] },
  { q: "Wie erfolgt die Erhebung der Flora?", it: "Come si effettua il rilevamento della flora?",
    a: ["Der Name aller in einem bestimmten Gebiet vorkommenden Pflanzenarten wird notiert.", "Die Pflanzen werden gesammelt, identifiziert, getrocknet und in einem Herbarium aufbewahrt.", "Man sammelt auch geografische Informationen (Sammelort) und ökologische Informationen (Lebensraum, Höhenlage, Substrat)."] },
  { q: "Nennen Sie Beispiele für Vegetation aus den Folien.", it: "Citi esempi di vegetazione dalle slide.",
    a: ["Dünenvegetation (Le Cesine, Lecce).", "Wald und Wiese/Weide (Monti Aurunci, Lazio).", "Tannenwald (Kefalonia, Ionische Inseln, Griechenland).", "Fichtenwald (Dolomiten, Trentino-Südtirol).", "alpines Grasland (Gran Sasso, Abruzzo)."] },
  { q: "Was ist plant blindness?", it: "Che cos'è la plant blindness?",
    a: ["Plant blindness (Pflanzenblindheit, Wandersee & Schussler 1999, 2001) ist die Unfähigkeit (Blindheit) der Menschheit, Pflanzen zu sehen und ihren Wert zu erkennen.", "Doch Pflanzen sind die Grundlage des Lebens, obwohl sich der Mensch dessen oft nicht bewusst ist.", "Heute wird der Begriff oft durch «Plant Awareness Disparity» (PAD) ersetzt."] },
  { q: "Was verursacht plant blindness?", it: "Che cosa causa la plant blindness?",
    a: ["Wandersee und Schussler nennen zwei Gründe.", "Human nature: das Fehlen von visual attention. Im Gegensatz zu Tieren haben Pflanzen kein Gesicht und bewegen sich nicht. Unser eye-brain system und unser visual cortex verwerfen einen Großteil der visuellen Informationen über Pflanzen.", "Culture: Kinder fühlen sich mehr zu Tieren als zu Pflanzen hingezogen (Zoozentrismus). Pflanzen sind aber leichter verfügbar und manipulierbar als Tiere; wenn Kinder sie besser kennenlernen, können sie eine Leidenschaft für Pflanzen ausbilden."] },
  { q: "Welche Folgen hat plant blindness?", it: "Quali conseguenze ha la plant blindness?",
    a: ["Unfähigkeit, Pflanzen in der Umwelt zu sehen, wahrzunehmen und zu erkennen.", "Mangelnde Fähigkeit, die Bedeutung von Pflanzen in der Biosphäre und in den menschlichen Beziehungen zu berücksichtigen.", "Unfähigkeit, die Ästhetik und Einzigartigkeit des Pflanzenreichs zu schätzen.", "Irrtümliches anthropozentrisches Vorurteil, Pflanzen seien den Tieren unterlegen.", "Geringe Investitionen in die Forschung und Erhaltung von Pflanzen im Vergleich zu Tieren.", "„Man schützt nur, was man liebt, und man liebt nur, was man kennt.“ (Konrad Lorenz)"] },
  { q: "Wie kann man plant blindness verhindern?", it: "Come si può prevenire la plant blindness?",
    a: ["Durch Bildung, insbesondere in Kindergärten und Grundschulen: Kinder haben angeborene Fähigkeiten wie Neugier, Fantasie und Spontaneität.", "Das bedeutet: das Bewusstsein für die Welt um uns herum steigern; den Wert von Pflanzen und der Natur lehren; lehren, Pflanzen und die Pflanzenlandschaft zu schätzen; Pflanzen als hochspezialisierte Lebewesen respektieren; eine Zukunft für neue Generationen sichern (nachhaltige Entwicklung).", "Eine weitere Möglichkeit: mit Kindern einfache Experimente durchführen."] },
  { q: "Beschreiben Sie das Experiment «Was braucht eine Pflanze zum Leben?».", it: "Descriva l'esperimento «Di che cosa ha bisogno una pianta per vivere?».",
    a: ["Samen zum Keimen auf Baumwolle in 3 verschiedene Behälter legen.", "Einen Behälter vollständig abdecken, einen teilweise abdecken und einen unbedeckt lassen.", "Fragen zum Ergebnis: Brauchen Pflanzen Licht? Brauchen Pflanzen Wasser? Brauchen Pflanzen Luft? Brauchen Pflanzen Erde?"] },
  { q: "Wie gibt man eine wissenschaftlich korrekte Antwort auf eine Frage?", it: "Come si dà una risposta scientificamente corretta a una domanda?",
    a: ["Mit der wissenschaftlichen Methode:", "1. Eine Hypothese formulieren. 2. Ein Experiment durchführen. 3. Daten sammeln, Beobachtungen beschreiben. 4. Die gesammelten Daten analysieren. 5. Zu einer (wissenschaftlich korrekten) Antwort gelangen."] },
  { q: "Beschreiben Sie den Forschungskreis der Naturwissenschaften.", it: "Descriva il ciclo della ricerca nelle scienze naturali.",
    a: ["Fragen stellen → Ideen & Vermutungen sammeln → Experiment durchführen → Beobachten & beschreiben → Ergebnisse dokumentieren → Ergebnisse erörtern (und wieder Fragen stellen)."] },
  { q: "Was kann man Kindern mit dem Keimen von Samen im Klassenzimmer zeigen?", it: "Che cosa si può mostrare ai bambini facendo germinare semi in classe?",
    a: ["Die Anfangsstadien des Wachstums einer Gefäßpflanze.", "Man kann die Begriffe «Gefäßpflanze» und «Kormophyt» einführen und über die drei Grundorgane sprechen: Wurzel, «Stängel» und Blatt.", "Man kann Samen von Monokotyledonen (1 Keimblatt) und Dikotyledonen (2 Keimblätter) keimen lassen.", "Zeichnen ist ein hervorragendes Hilfsmittel, um die Themen zu veranschaulichen."] },
  { q: "Was sind Kormus, Kormophyten und Gefäßpflanzen?", it: "Che cosa sono il cormo, le cormofite e le piante vascolari?",
    a: ["Kormus = Wurzel + Spross(achse) + Blatt.", "Kormophyten und Gefäßpflanzen: Farnpflanzen, Nacktsamer, Bedecktsamer."] },
  { q: "Welche Themen behandelt der Kurs in diesem Jahr?", it: "Quali argomenti tratta il corso quest'anno?",
    a: ["Umwelt-, Klima- und Energie-Krisen, nachhaltige Entwicklung und Umwelterziehung; plant blindness; Flora und Vegetation; die wissenschaftliche Methode; Herbarien und botanische Gärten.", "Verlust der biologischen Vielfalt (Zerstörung von Lebensräumen, invasive gebietsfremde Arten); Naturschutz (gefährdete Arten, Rote Listen, Naturschutzgebiete).", "Ökosysteme, Biome; Höhenstufen der Vegetation in den Alpen; Ökosystemdienstleistungen; Wasserkreislauf, biogeochemische Kreisläufe; Nahrungskette, Nahrungsnetz; Evolution und Anpassung.", "Form und Funktion; der menschliche Körper; giftige und gefährliche Pflanzen, Pilze und Tiere in Trentino-Südtirol."] }
];

// Metti in ordine
const BIO_ORDER = [
  { t: "Die wissenschaftliche Methode", it: "Il metodo scientifico", steps: ["Eine Hypothese formulieren", "Ein Experiment durchführen", "Daten sammeln, Beobachtungen beschreiben", "Die gesammelten Daten analysieren", "Zu einer (wissenschaftlich korrekten) Antwort gelangen"] },
  { t: "Forschungskreis Naturwissenschaften", it: "Il ciclo della ricerca", steps: ["Fragen stellen", "Ideen & Vermutungen sammeln", "Experiment durchführen", "Beobachten & beschreiben", "Ergebnisse dokumentieren", "Ergebnisse erörtern"] },
  { t: "Erhebung der Flora", it: "Il rilevamento della flora (dalla slide 20)", steps: ["Pflanzen sammeln", "identifizieren", "trocknen", "im Herbarium aufbewahren"] }
];

// ===== Logica =====
const BIO_GAPS_DAYS = [1, 1, 3, 7, 14, 30];
const bioSt = de => (S.bio || {})[de];
function bioMark(de, ok) {
  S.bio = S.bio || {}; const s = S.bio[de] || { box: 0, due: today(), ok: 0, ko: 0 };
  if (ok) { s.ok++; s.box = Math.min(5, s.box + 1); s.due = dstr(new Date(Date.now() + BIO_GAPS_DAYS[s.box] * 864e5)); }
  else { s.ko++; s.box = 0; s.due = today(); }
  S.bio[de] = s; save();
}
let bioL = 1;
const bioOf = x => (x.L || 1) === bioL;
const bioBase = () => "biologia/" + bioL;
const bioPool = () => BIO_VOC.filter(v => v[3] === bioL);
const bioHasSlides = l => BIO_ORAL.some(o => (o.L || 1) === l);
const bioKnown = pool => pool.filter(v => (bioSt(v[0]) || {}).box >= 3).length;
const bioWeak = () => bioPool().filter(v => { const s = bioSt(v[0]); return s && s.ko && s.box < 2; });
const bioDue = pool => pool.filter(v => { const s = bioSt(v[0]); return s && s.due <= today(); });
const ART_RE = /^(der|die|das) (.+)$/;
const isNoun = v => ART_RE.test(v[0]) && !v[0].includes(" / ") && !/\(Pl\.\)/.test(v[0]);
// Plurale completo a partire dalla notazione del PDF (-e, -, -räume, Schäden…)
function bioPlural(v) {
  const m = v[0].match(ART_RE); if (!m) return "";
  const pl = v[1]; let noun = m[2].replace(/\s*\(.*\)$/, "");
  if (!pl || pl === "–" || pl.includes("/") || noun.includes(" ")) return "";
  if (pl === "-") return noun;
  if (!pl.startsWith("-")) return pl;
  const tail = pl.slice(1);
  if (tail.length <= 2) return noun + tail;
  const base = tail.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").slice(0, 3);
  const k = noun.toLowerCase().lastIndexOf(base);
  return k < 0 ? "" : noun.slice(0, k) + (k === 0 ? tail[0].toUpperCase() + tail.slice(1) : tail);
}
const bioPlLabel = v => { const p = bioPlural(v); return p ? "die " + p : v[1] && v[1] !== "–" ? v[1] : ""; };
// Voce → frase da completare «articolo + parola»
function bioWriteItem(v) {
  const m = v[0].match(ART_RE);
  let s;
  if (m) { const main = m[2].replace(/\s*\(.*\)$/, ""), rest = m[2].slice(main.length); s = `{${m[1]}} {${main}}${rest}`; }
  else s = `{${v[0].replace(/\s*\(.*\)$/, "")}}${(v[0].match(/\s*\(.*\)$/) || [""])[0]}`;
  return { s, it: "Lezione " + v[3], hint: v[2], task: m ? "SCRIVI ARTICOLO E PAROLA IN TEDESCO" : "SCRIVI IN TEDESCO", x: `${v[0]}${bioPlLabel(v) ? " · Pl. " + bioPlLabel(v) : ""} = ${v[2]}`, mark: ok => bioMark(v[0], ok) };
}
const bioWritable = v => !v[0].includes(" / ") && !v[0].includes("/") && !/\(Pl\.\)/.test(v[0]);
function bioPlItem(v) {
  const p = bioPlural(v);
  return { s: `${v[0]} → die {${p}}`, it: v[2], hint: "Lezione " + v[3], task: "SCRIVI IL PLURALE", x: `${v[0]} · Pl. die ${p}`, mark: ok => bioMark(v[0], ok) };
}
const bioSlideItem = c => Object.assign({}, c, { hint: "Slide · " + c.t, task: "COMPLETA LA FRASE DELLA SLIDE" });
const BIO_OPT = (again, task) => ({ again: bioBase() + "/" + again, crumb: "Biologia · Lezione " + bioL, back: bioBase(), nav: "biologia", task });

function bioHub(a, b, c) {
  if (a === "ia") return bioAIView();
  if (/^[1-5]$/.test(a || "")) { bioL = +a; return bioLesson(b, c); }
  const cards = [1, 2, 3, 4, 5].map(l => {
    const pool = BIO_VOC.filter(v => v[3] === l), known = pool.filter(v => (bioSt(v[0]) || {}).box >= 3).length, sl = bioHasSlides(l);
    return `<button class="mod" data-go="biologia/${l}"><span class="chip" style="--c:${sl ? "#30b06a" : "#8e8e93"}">${ic(sl ? "book" : "library")}</span><b>Lezione ${l}</b><small>${esc(BIO_LESSONS[l])}<br>${pool.length} parole · ${known} consolidate${sl ? " · slide" : " · solo vocabolario"}</small><span class="go">${ic("right")}</span></button>`;
  }).join("");
  view("Biologia", `
    <div class="card"><div class="row"><span class="chip lg" style="--c:#30b06a">${ic("lightbulb")}</span><div style="flex:1"><h2 style="margin:0">Biologia · esame orale</h2>
      <small class="muted">Didaktik der Biologie und der Chemie · Prof. Wagensommer · solo i contenuti di slide e vocabolario</small></div></div>
      <p class="muted" style="margin:14px 0 0">Studia una lezione alla volta: ogni lezione ha flashcard, esercizi e, dove ci sono le slide, domande d'esame, quiz e frasi da completare.</p></div>
    <div class="sec"><h3>Lezioni</h3></div>
    <div class="mods">${cards}</div>
    <div class="sec"><h3>Simulazione d'esame</h3></div>
    <div class="mods">${mod("biologia/ia", "sparkles", "Esame orale con l'IA", "Il professore ti interroga e ti corregge", "#d6336c")}</div>`, { nav: "biologia" });
}
function bioLesson(a, b) {
  const B = bioBase(), cloze = BIO_CLOZE.filter(bioOf), quiz = BIO_QUIZ.filter(bioOf), oral = BIO_ORAL.filter(bioOf), order = BIO_ORDER.filter(bioOf), slides = oral.length > 0;
  if (a === "lista") return bioList();
  if (a === "card") return bioCards(b);
  if (a === "articolo") return bioArticle();
  if (a === "scrivi") return runCloze("Scrivi in tedesco", shuffle(b === "errori" ? bioWeak() : bioPool()).filter(bioWritable).slice(0, 12).map(bioWriteItem), BIO_OPT("scrivi" + (b ? "/" + b : "")));
  if (a === "plurale") return runCloze("Il plurale", shuffle(bioPool().filter(v => isNoun(v) && bioPlural(v))).slice(0, 12).map(bioPlItem), BIO_OPT("plurale"));
  if (a === "slide") return runCloze("Completa le slide", shuffle(cloze).slice(0, 12).map(bioSlideItem), BIO_OPT("slide"));
  if (a === "quiz") return bioQuiz(quiz);
  if (a === "orale") return bioOral(b, oral);
  if (a === "ordine") return bioOrder(order);
  if (a === "test") {
    const items = shuffle(shuffle(bioPool().filter(bioWritable)).slice(0, slides ? 6 : 10).map(bioWriteItem)
      .concat(shuffle(bioPool().filter(v => isNoun(v) && bioPlural(v))).slice(0, slides ? 4 : 6).map(bioPlItem))
      .concat(shuffle(cloze).slice(0, 6).map(bioSlideItem)));
    return runCloze("Test misto · Lezione " + bioL, items, BIO_OPT("test"));
  }
  const pool = bioPool(), known = bioKnown(pool), due = bioDue(pool).length, weak = bioWeak().length;
  view("Lezione " + bioL, `
    <div class="card"><div class="row"><span class="chip lg" style="--c:#30b06a">${ic("book")}</span><div style="flex:1"><h2 style="margin:0">Lezione ${bioL}</h2>
      <small class="muted">${esc(BIO_LESSONS[bioL])}</small></div></div>
      <p class="muted" style="margin:12px 0 0">${pool.length} parole · ${known} consolidate${due ? ` · ${due} da ripassare` : ""}${slides ? ` · ${oral.length} domande d'esame` : " · slide non ancora caricate"}</p>
      <div class="progress thin" style="margin-top:10px"><i style="width:${pool.length ? known / pool.length * 100 : 0}%"></i></div></div>
    ${slides ? `<div class="sec"><h3>Slide</h3></div>
    <div class="mods">
      ${mod(B + "/orale", "mic", "Domande d'esame", oral.length + " domande con risposta dalle slide", "#ff375f")}
      ${mod(B + "/quiz", "checksq", "Quiz sulle slide", quiz.length + " domande a scelta multipla", "#0071e3")}
      ${mod(B + "/slide", "edit", "Completa le slide", cloze.length + " frasi delle slide con lacune", "#30b06a")}
      ${order.length ? mod(B + "/ordine", "grid", "Metti in ordine", order.map(o => o.t).join(" · "), "#e8590c") : ""}
    </div>` : ""}
    <div class="sec"><h3>Vocabolario</h3></div>
    <div class="mods">
      ${mod(B + "/lista", "library", "Elenco parole", "Tedesco, plurale, italiano · con voce", "#5e5ce6")}
      ${mod(B + "/card/de", "layers", "Flashcard tedesco → italiano", "Leggi il tedesco, ricorda l'italiano", "#0071e3")}
      ${mod(B + "/card/it", "layers", "Flashcard italiano → tedesco", "Di' la parola con l'articolo", "#bf5af2")}
      ${mod(B + "/articolo", "checksq", "der, die o das?", "L'articolo giusto per ogni sostantivo", "#e8590c")}
      ${mod(B + "/scrivi", "pen", "Scrivi in tedesco", "Completa con articolo e parola", "#30b06a")}
      ${mod(B + "/plurale", "pen", "Il plurale", "Scrivi la forma plurale", "#0d9488")}
      ${weak ? mod(B + "/scrivi/errori", "refresh", "Ripassa gli errori", weak + " parole sbagliate di recente", "#ff375f") : ""}
    </div>
    <div class="sec"><h3>Verifica</h3></div>
    <div class="mods">${mod(B + "/test", "grad", "Test misto", slides ? "Vocabolario + slide, 16 frasi" : "Vocabolario, 16 frasi", "#b8860b")}${mod("biologia/ia", "sparkles", "Esame orale con l'IA", "Il professore ti interroga", "#d6336c")}</div>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
}

let bioQ = "";
function bioList() {
  const draw = () => {
    const q = norm(bioQ), pool = bioPool().filter(v => !q || norm(v[0] + " " + v[2]).includes(q));
    const groups = [1, 2, 3, 4, 5].map(l => [l, pool.filter(v => v[3] === l)]).filter(g => g[1].length);
    $("bl").innerHTML = groups.map(([l, vs]) => `<div class="card"><h3 style="margin-top:0">Lezione ${l} <small class="muted">· ${esc(BIO_LESSONS[l])}</small></h3>
      ${vs.map(v => { const st = bioSt(v[0]), pl = bioPlLabel(v); return `<div class="vocab"><div style="flex:1"><b>${esc(v[0])}</b>${pl ? ` <small class="muted">· Pl. ${esc(pl)}</small>` : ""}${st && st.box >= 3 ? ` <span class="badge ok">${ic("check")}</span>` : ""}<br><small>${esc(v[2])}</small></div>${sayBtn(v[0])}</div>`; }).join("")}</div>`).join("") || `<div class="card empty">${ic("search")}<p>Nessuna parola trovata.</p></div>`;
  };
  view("Vocabolario di biologia", `<div class="card"><div class="search"><input class="answer" id="bq" placeholder="Cerca in tedesco o in italiano…" value="${esc(bioQ)}" autocomplete="off">${ic("search")}</div></div><div id="bl"></div>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
  $("bq").oninput = e => { bioQ = e.target.value; draw(); };
  draw();
}

function bioCards(dir) {
  const itde = dir === "it", pool = bioPool();
  const weak = shuffle(pool.filter(v => { const s = bioSt(v[0]); return s && s.box < 2; }));
  const fresh = shuffle(pool.filter(v => !bioSt(v[0])));
  const cards = weak.concat(fresh, shuffle(pool)).filter((v, i, a) => a.indexOf(v) === i).slice(0, 20);
  if (!cards.length) return emptyState("Flashcard", "Nessuna parola in questo mazzo.");
  const total = cards.length, missed = new Set(); let i = 0, known = 0;
  const draw = () => {
    if (i >= cards.length) { const xp = 6 + known * 2; addXP(xp); return finished("Mazzo completato", `${known} su ${total} giuste al primo colpo`, xp, bioBase() + "/card/" + (dir || "de")); }
    const v = cards[i], pl = bioPlLabel(v);
    const de = `${esc(v[0])}${pl ? `<br><small style="font-size:.9rem;opacity:.8">Pl. ${esc(pl)}</small>` : ""}`;
    view("Flashcard Biologia", `${stepbar(i, cards.length)}
      <div class="flash" id="fc"><div class="inner"><div class="face"><span class="tag">${itde ? "COME SI DICE IN TEDESCO?" : "CHE COSA SIGNIFICA?"}</span><div class="prompt" style="margin-top:10px;font-size:1.5rem">${itde ? esc(v[2]) : de}</div><small>Lezione ${v[3]}</small></div>
        <div class="face back"><span class="tag" style="color:#fff;opacity:.8">${itde ? "TEDESCO" : "ITALIANO"}</span><div class="prompt" style="margin-top:10px;font-size:1.5rem">${itde ? de : esc(v[2])}</div><small>${itde ? esc(v[2]) : esc(v[0])}</small></div></div></div>
      <div class="row" style="justify-content:center"><button class="btn ghost" data-say="${esc(v[0])}">${ic("volume")} Ascolta</button>
        <button class="btn danger" id="no">${ic("refresh")} Da ripassare</button><button class="btn" id="yes">${ic("check")} La so</button></div>
      <p class="muted" style="text-align:center;margin-top:14px">${itde ? "Di' la parola ad alta voce con l'articolo, poi gira la carta." : "Pensa alla traduzione, poi gira la carta."}<br><span class="kbd">Spazio</span> gira · <span class="kbd">1</span> da ripassare · <span class="kbd">2</span> la so</p>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
    if (!itde) speak(v[0]);
    const fc = $("fc"); let flipped = false;
    const flip = () => { fc.classList.toggle("flip"); if (!flipped) { flipped = true; if (itde) speak(v[0]); } };
    fc.onclick = flip;
    const yes = () => { if (!missed.has(v)) { bioMark(v[0], true); known++; } i++; draw(); };
    const no = () => { if (!missed.has(v)) { bioMark(v[0], false); missed.add(v); cards.push(v); } i++; draw(); };
    $("yes").onclick = yes; $("no").onclick = no;
    const kh = e => { if (e.target.tagName === "INPUT") return; if (e.code === "Space") { e.preventDefault(); flip(); } if (e.key === "2") yes(); if (e.key === "1") no(); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

function bioArticle() {
  const qs = shuffle(bioPool().filter(isNoun)).slice(0, 15), arts = ["der", "die", "das"]; let i = 0, score = 0;
  if (!qs.length) return emptyState("der, die o das?", "Nessun sostantivo in questa lezione.");
  const draw = () => {
    if (i >= qs.length) { addXP(score * 2); return finished(`${score} su ${qs.length}`, score >= qs.length * .8 ? "Articoli sicuri." : "Ripassa l'elenco e riprova.", score * 2, bioBase() + "/articolo"); }
    const v = qs[i], [, art, noun] = v[0].match(ART_RE), pl = bioPlLabel(v);
    view("der, die o das?", `${stepbar(i, qs.length)}<div class="card"><span class="tag">QUALE ARTICOLO?</span>
      <div class="prompt" style="margin:12px 0 2px;font-size:1.6rem">___ ${esc(noun)}</div><p class="muted" style="margin:0">${esc(v[2])}</p>
      ${arts.map((k, j) => `<button class="opt" data-k="${k}"><span class="k">${j + 1}</span><span>${k}</span></button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
    const answer = k => {
      if ($app.querySelector(".opt:disabled")) return;
      const ok = k === art; if (ok) score++; bioMark(v[0], ok);
      $app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.k === art) x.classList.add("ok"); else if (x.dataset.k === k) x.classList.add("bad"); });
      const fb = $("fb"); fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = `${ok ? pick(PRAISE) : "No."} <b>${esc(v[0])}</b>${pl ? ` <span class="muted">· Pl. ${esc(pl)}</span>` : ""}`;
      speak(v[0]); later(() => { i++; draw(); }, ok ? 1600 : 3200);
    };
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => answer(b.dataset.k));
    const kh = e => { if (/^[1-3]$/.test(e.key)) answer(arts[+e.key - 1]); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

function bioQuiz(src) {
  const qs = shuffle(src).slice(0, 15); let i = 0, score = 0; const wrong = [];
  const draw = () => {
    if (i >= qs.length) {
      addXP(score * 3);
      view("Risultato", `<div class="card result"><div class="big-num">${score}/${qs.length}</div><h2 style="margin-top:8px">${score >= 13 ? "Eccellente" : score >= 10 ? "Buon lavoro" : "Continua così"}</h2><p class="muted">+${score * 3} punti</p></div>
        ${wrong.length ? `<div class="card"><h3>Da rivedere</h3>${wrong.map(q => `<div class="vocab"><div><b>${esc(q.q)}</b><br><small>${esc(q.o[0])}</small></div>${sayBtn(q.q + " " + q.o[0])}</div>`).join("")}</div>` : ""}
        <div class="row"><button class="btn" data-go="${bioBase()}/quiz">${ic("refresh")} Ancora</button><button class="btn ghost" data-go="${bioBase()}">Torna alla lezione</button></div>`, { back: true, nav: "biologia" });
      if (score >= 13) confetti(); return;
    }
    const q = qs[i], opts = shuffle(q.o);
    view("Quiz sulle slide", `${stepbar(i, qs.length)}<div class="card"><span class="tag">LEZIONE ${bioL} · SLIDE</span>
      <div class="prompt" style="margin:12px 0 10px;font-size:1.25rem">${esc(q.q)}</div>
      ${opts.map((o, j) => `<button class="opt" data-k="${j}"><span class="k">${j + 1}</span><span>${esc(o)}</span></button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
    const answer = j => {
      if ($app.querySelector(".opt:disabled") || !opts[j]) return;
      const ok = opts[j] === q.o[0]; if (ok) score++; else wrong.push(q);
      $app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (opts[+x.dataset.k] === q.o[0]) x.classList.add("ok"); else if (+x.dataset.k === j) x.classList.add("bad"); });
      const fb = $("fb"); fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = `${ok ? pick(PRAISE) : "Risposta giusta:"} <b>${esc(q.o[0])}</b>`;
      speak(q.o[0]); later(() => { i++; draw(); }, ok ? 2000 : 4200);
    };
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => answer(+b.dataset.k));
    const kh = e => { if (/^[1-4]$/.test(e.key)) answer(+e.key - 1); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

function bioOral(mode, src) {
  if (mode !== "card") {
    return view("Domande d'esame", `
      <p class="muted" style="margin:0 0 16px">Risposte modello prese solo dalle slide della Lezione ${bioL}. Leggi la domanda, rispondi ad alta voce in tedesco, poi apri la risposta e confronta.</p>
      <div class="row" style="margin-bottom:16px"><button class="btn" data-go="${bioBase()}/orale/card">${ic("mic")} Allenati con le carte</button></div>
      ${src.map(o => `<details class="card acc"><summary><div style="flex:1"><h3 style="margin:0">${esc(o.q)}</h3><small class="muted">${esc(o.it)}</small></div>${ic("right")}</summary>
        <div class="theory" style="margin-top:12px">${o.a.map(p => `<div class="vocab"><span style="flex:1">${esc(p)}</span>${sayBtn(p)}</div>`).join("")}</div></details>`).join("")}`,
      { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
  }
  const cards = shuffle(src); let i = 0, known = 0;
  const draw = () => {
    if (i >= cards.length) { const xp = 5 + known * 3; addXP(xp); return finished("Domande completate", `${known} su ${cards.length} sapute`, xp, bioBase() + "/orale/card"); }
    const o = cards[i];
    view("Domande d'esame", `${stepbar(i, cards.length)}<div class="card"><span class="tag">RISPONDI AD ALTA VOCE IN TEDESCO</span>
      <div class="prompt" style="margin:12px 0 4px;font-size:1.35rem">${esc(o.q)}</div><p class="muted" style="margin:0">${esc(o.it)}</p>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-say="${esc(o.q)}">${ic("volume")} Ascolta la domanda</button><button class="btn" id="show">${ic("eye")} Mostra la risposta</button></div>
      <div id="ans" hidden><div class="theory" style="margin-top:14px">${o.a.map(p => `<div class="vocab"><span style="flex:1">${esc(p)}</span>${sayBtn(p)}</div>`).join("")}</div>
      <div class="row" style="margin-top:14px"><button class="btn danger" id="no">${ic("refresh")} Da ripassare</button><button class="btn" id="yes">${ic("check")} La sapevo</button></div></div></div>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
    speak(o.q);
    $("show").onclick = () => { $("ans").hidden = false; $("show").remove(); };
    $("yes").onclick = () => { known++; i++; draw(); };
    $("no").onclick = () => { i++; draw(); };
  };
  draw();
}

function bioOrder(src) {
  const sets = shuffle(src); let si = 0, score = 0;
  const draw = () => {
    if (si >= sets.length) { addXP(score * 4); return finished(`${score} su ${sets.length}`, "Sequenze delle slide", score * 4, bioBase() + "/ordine"); }
    const set = sets[si], opts = shuffle(set.steps.map((s, k) => ({ s, k }))); let n = 0, errors = 0;
    view("Metti in ordine", `${stepbar(si, sets.length)}<div class="card"><span class="tag">TOCCA I PASSAGGI NELL'ORDINE GIUSTO</span>
      <h2 style="margin:10px 0 2px">${esc(set.t)}</h2><p class="muted" style="margin:0 0 12px">${esc(set.it)}</p>
      <ol id="done" class="theory" style="margin:0 0 12px"></ol>
      ${opts.map((o, j) => `<button class="opt" data-k="${o.k}"><span class="k">${j + 1}</span><span>${esc(o.s)}</span></button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: "Biologia · Lezione " + bioL, nav: "biologia" });
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (+b.dataset.k === n) {
        b.disabled = true; b.classList.add("ok"); $("done").insertAdjacentHTML("beforeend", `<li>${esc(set.steps[n])}</li>`); n++;
        if (n === set.steps.length) {
          if (!errors) score++;
          const fb = $("fb"); fb.className = "feedback " + (errors ? "bad" : "ok");
          fb.innerHTML = errors ? `Completato con ${errors} errori.` : pick(PRAISE);
          speak(set.steps.join(". ")); later(() => { si++; draw(); }, 3500);
        }
      } else { errors++; b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 600); }
    });
  };
  draw();
}

// ===== Simulazione d'esame orale con l'IA (Gemini) =====
// L'IA usa SOLO il materiale qui sotto (slide + vocabolario), mai conoscenze esterne.
function bioSource(mode, L) {
  const ls = L ? [L] : [1, 2, 3, 4, 5];
  const slides = ls.filter(bioHasSlides).map(l => `FOLIEN LEKTION ${l}:\n` + BIO_ORAL.filter(o => (o.L || 1) === l).map(o => `F: ${o.q}\nA: ${o.a.join(" ")}`).join("\n\n") + "\n" + BIO_CLOZE.filter(c => (c.L || 1) === l).map(c => c.s.replace(/\{([^}|]+)[^}]*\}/g, "$1")).join("\n")).join("\n\n");
  const voc = ls.map(l => `WORTSCHATZ Lektion ${l} (${BIO_LESSONS[l]}):\n` + BIO_VOC.filter(v => v[3] === l).map(v => `${v[0]}${v[1] && v[1] !== "–" ? " (Pl. " + v[1] + ")" : ""} = ${v[2]}`).join("; ")).join("\n\n");
  return mode === "voc" || !slides ? voc : `${slides}\n\n${voc}`;
}
const BIO_AI_SYS = (mode, L) => `Du bist Prüfer in der mündlichen Prüfung «Didaktik der Biologie und der Chemie: inhaltliche Vertiefung» (Prof. Wagensommer, Universität Bozen, Bildungswissenschaften für den Primarbereich). Die Prüfung ist auf Deutsch; die Studentin ist Italienerin (Deutsch B1-B2).
STRENGE REGEL: Verwende AUSSCHLIESSLICH das folgende Kursmaterial. Füge KEINE Fakten, Beispiele, Definitionen oder Fachbegriffe hinzu, die nicht im Material stehen. Bewerte den Inhalt nur danach, was im Material steht.
${mode === "voc" ? "Stelle nur Fragen zum Wortschatz: deutsches Wort mit Artikel und Plural nennen, Übersetzung, Begriffe einer Lektion aufzählen oder in einem Satz verwenden. Keine inhaltlichen Erklärungen, die nicht im Material stehen." : "Stelle Fragen wie in einer echten mündlichen Prüfung zu den Inhalten der Folien (Definitionen, Ursachen, Folgen, Beispiele, Experiment, Methode) und nutze den Wortschatz."}
Erklärungen und Bewertungen für die Studentin auf Italienisch; Fragen, Musterantworten und Korrekturen auf Deutsch. Antworte nur mit gültigem JSON ohne Markdown.

${bioSource(mode, L)}`;

let bioAI = { mode: "slide", L: 0, turns: [], cur: null, busy: false };
async function bioAINext(follow) {
  const asked = bioAI.turns.map(t => t.q).join(" | ");
  bioAI.busy = true; bioAIView();
  try {
    if (follow) bioAI.cur = { q: follow, it: "" };
    else {
      const r = await gemini(`Stelle die nächste Prüfungsfrage. Wiederhole keine dieser bereits gestellten Fragen: ${asked || "(keine)"}.
JSON: {"frage": "Frage auf Deutsch", "frage_it": "traduzione italiana", "thema": "Thema kurz"}`, BIO_AI_SYS(bioAI.mode, bioAI.L), true, false, 1);
      bioAI.cur = { q: String(r.frage || ""), it: String(r.frage_it || ""), t: String(r.thema || "") };
    }
    bioAI.busy = false; bioAIView(); speak(bioAI.cur.q);
  } catch (e) { bioAI.busy = false; aiError("Esame orale con l'IA", e, () => bioAINext(follow)); }
}
async function bioAICheck(answer) {
  const q = bioAI.cur; bioAI.busy = true; bioAIView(answer);
  try {
    const r = await gemini(`Frage: ${q.q}
Antwort der Studentin (evtl. per Spracherkennung diktiert, ignoriere daher fehlende Satzzeichen): ${answer}
Bewerte streng, aber fair, nur anhand des Kursmaterials.
JSON: {"note": Zahl 0-10 (Inhalt und Sprache zusammen), "inhalt_it": "cosa è giusto, cosa manca o è sbagliato rispetto alle slide (in italiano, 2-4 frasi)", "fehler": [{"falsch": "...", "richtig": "...", "warum_it": "spiegazione breve"}], "musterantwort": "Musterantwort auf Deutsch, 3-5 Sätze, nur mit Inhalten aus dem Material", "nachfrage": "eine kurze Nachfrage des Prüfers auf Deutsch zum selben Thema oder leer"}`, BIO_AI_SYS(bioAI.mode, bioAI.L), true, true, 0.3);
    const ev = { note: Math.max(0, Math.min(10, +r.note || 0)), inhalt: String(r.inhalt_it || ""), fehler: arr(r.fehler).slice(0, 8), muster: String(r.musterantwort || ""), nach: String(r.nachfrage || "") };
    bioAI.turns.push({ q: q.q, it: q.it, a: answer, ev }); bioAI.cur = null; bioAI.busy = false;
    addXP(Math.round(ev.note)); bioAIView();
  } catch (e) { bioAI.busy = false; bioAIView(answer); toast(aiMsg(e)); }
}
function bioAIView(draft) {
  const turns = bioAI.turns, last = turns[turns.length - 1], avg = turns.length ? (turns.reduce((s, t) => s + t.ev.note, 0) / turns.length).toFixed(1) : null;
  const evHTML = t => `<div class="card"><span class="tag">DOMANDA</span><p style="margin:6px 0 2px"><b>${esc(t.q)}</b></p>${t.it ? `<small class="muted">${esc(t.it)}</small>` : ""}
    <p class="muted" style="margin:10px 0 0"><b>La tua risposta:</b> ${esc(t.a)}</p>
    <div class="row" style="margin-top:12px"><span class="badge ${t.ev.note >= 6 ? "ok" : ""}">Voto ${t.ev.note}/10</span></div>
    <p class="theory" style="margin:10px 0 0">${md(t.ev.inhalt)}</p>
    ${t.ev.fehler.length ? `<h4 style="margin:14px 0 6px">Errori di lingua</h4>${t.ev.fehler.map(f => `<div class="vocab"><div style="flex:1"><s class="muted">${esc(f.falsch)}</s> → <b>${esc(f.richtig)}</b><br><small class="muted">${esc(f.warum_it)}</small></div></div>`).join("")}` : ""}
    ${t.ev.muster ? `<h4 style="margin:14px 0 6px">Risposta modello</h4><div class="vocab"><span style="flex:1">${esc(t.ev.muster)}</span>${sayBtn(t.ev.muster)}</div>` : ""}</div>`;
  let body;
  if (!bioAI.cur && !turns.length && !bioAI.busy) {
    body = `<div class="card"><h2 style="margin-top:0">Simulazione d'esame orale</h2>
      <p class="muted">L'IA fa la parte del professore: ti fa una domanda, tu rispondi a voce o per iscritto in tedesco, e lei ti corregge contenuto e lingua. Usa solo le slide e il vocabolario del corso, niente di esterno. Scegli una lezione o tutte; per le lezioni senza slide chiede solo il vocabolario.</p>
      <div class="row" style="margin-top:8px">${seg("bal", ["Tutte", "L1", "L2", "L3", "L4", "L5"], bioAI.L ? "L" + bioAI.L : "Tutte")}</div>
      <div class="row" style="margin-top:8px">${seg("bam", ["Slide + vocabolario", "Solo vocabolario"], bioAI.mode === "voc" ? "Solo vocabolario" : "Slide + vocabolario")}</div>
      <div class="row" style="margin-top:16px"><button class="btn lg" id="start">${ic("play")} Inizia l'esame</button></div></div>`;
  } else {
    body = `${avg ? `<div class="row" style="margin-bottom:12px"><span class="tag">${turns.length} domande · media ${avg}/10</span><span class="spacer"></span><button class="btn ghost" id="restart">${ic("refresh")} Ricomincia</button></div>` : ""}
      ${turns.slice(0, -1).length ? `<details class="card acc"><summary><h3 style="margin:0">Domande precedenti</h3>${ic("right")}</summary>${turns.slice(0, -1).map(evHTML).join("")}</details>` : ""}
      ${!bioAI.cur && last ? evHTML(last) : ""}
      ${bioAI.cur ? `<div class="card"><span class="tag">IL PROFESSORE CHIEDE${bioAI.cur.t ? " · " + esc(bioAI.cur.t.toUpperCase()) : ""}</span>
        <div class="prompt" style="margin:10px 0 4px;font-size:1.3rem">${esc(bioAI.cur.q)}</div>${bioAI.cur.it ? `<small class="muted">${esc(bioAI.cur.it)}</small>` : ""}
        <div class="row" style="margin-top:10px"><button class="btn ghost" data-say="${esc(bioAI.cur.q)}">${ic("volume")} Riascolta</button></div>
        <textarea class="answer" id="msg" rows="5" style="margin-top:12px" placeholder="Rispondi in tedesco, a voce o scrivendo…">${esc(draft || "")}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn" id="mic">${ic("mic")} Parla</button><span class="spacer"></span><button class="btn ghost" id="skip">Salta</button><button class="btn" id="send" ${bioAI.busy ? "disabled" : ""}>${ic("send")} ${bioAI.busy ? "Correggo…" : "Invia la risposta"}</button></div><small class="muted" id="mhint"></small></div>`
      : bioAI.busy ? `<div class="card"><div class="skeleton"></div><div class="skeleton" style="width:70%"></div><small class="muted">Il professore sta pensando…</small></div>`
      : `<div class="row">${last && last.ev.nach ? `<button class="btn" id="follow">${ic("chat")} Rispondi alla domanda di approfondimento</button>` : ""}<button class="btn ${last && last.ev.nach ? "ghost" : ""}" id="next">${ic("right")} Nuova domanda</button></div>
        ${last && last.ev.nach ? `<p class="muted" style="margin-top:8px">Approfondimento: «${esc(last.ev.nach)}»</p>` : ""}`}`;
  }
  view("Esame orale con l'IA", body, { back: true, crumb: "Biologia", nav: "biologia", keepScroll: !!bioAI.cur });
  bindSeg("bal", v => { bioAI.L = v === "Tutte" ? 0 : +v.slice(1); bioAIView(); });
  bindSeg("bam", v => { bioAI.mode = v === "Solo vocabolario" ? "voc" : "slide"; bioAIView(); });
  if ($("start")) $("start").onclick = () => bioAINext();
  if ($("restart")) $("restart").onclick = () => { bioAI = { mode: bioAI.mode, L: bioAI.L, turns: [], cur: null, busy: false }; bioAIView(); };
  if ($("next")) $("next").onclick = () => bioAINext();
  if ($("follow")) $("follow").onclick = () => bioAINext(last.ev.nach);
  if ($("skip")) $("skip").onclick = () => bioAINext();
  if ($("send")) {
    const dk = dictate($("mic"), $("msg"), { hint: "mhint" }); cleanup.push(() => dk.stop());
    $("send").onclick = () => { if (dk.active) dk.stop(); const t = $("msg").value.trim(); if (t.length < 3) return toast("Scrivi o di' la tua risposta."); if (!bioAI.busy) bioAICheck(t); };
  }
}
