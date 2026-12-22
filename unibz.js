// ===== Esame di lingua tedesca B2 · Libera Università di Bolzano (unibz) =====
// Struttura dal PDF ufficiale «unibz language exam structure B1-B2-C1» (a.a. 2024-25):
// Modulo I (80 min): 2 ascolti di 5–6 min + 2 testi di 600–700 parole, 1 esercizio ciascuno
//   (vero/falso/non presente, scelta multipla, abbinamento, completamento, formazione di parole).
// Modulo II (60 min): un testo di ca. 280 parole, a scelta fra due tracce.
// Modulo III (ca. 15 min): 2 monologhi, preparazione 2×3 min, produzione 2×2,5 min, registrati al computer.
// Si supera con almeno il 60% in ogni modulo; senza il Modulo I non si accede a II e III.

const UZ_MOD = {
  I: { t: "Modulo I", s: "Ascolto, lettura e strutture linguistiche", min: 80, ic: "headphones", c: "#0071e3" },
  II: { t: "Modulo II", s: "Produzione scritta · ca. 280 parole", min: 60, ic: "pen", c: "#e8590c" },
  III: { t: "Modulo III", s: "Produzione orale · 2 monologhi", min: 15, ic: "mic", c: "#ff375f" }
};
const UZ_TYPES = {
  rfn: { t: "Vero / falso / non presente", de: "Richtig, falsch oder nicht im Text?" },
  mc: { t: "Scelta multipla", de: "Wählen Sie die richtige Antwort." },
  match: { t: "Abbinamento", de: "Ordnen Sie zu." },
  gap: { t: "Completamento", de: "Ergänzen Sie die Lücken." },
  wb: { t: "Formazione di parole", de: "Bilden Sie aus dem Wort in Klammern die passende Form." }
};
const UZ_H_TYPES = ["rfn", "mc", "match"], UZ_L_TYPES = ["mc", "match", "gap", "wb"];
const UZ_THEMES = ["Wohnungssuche von Studierenden in Bozen", "Mehrsprachigkeit in Südtirol", "Overtourism in den Dolomiten", "Künstliche Intelligenz an Universitäten", "Klimawandel und Gletscher in den Alpen", "Homeoffice und neue Arbeitsmodelle", "Nachhaltige Mobilität in Städten", "Ernährungstrends junger Menschen", "Ehrenamt und freiwilliges Engagement", "Fachkräftemangel in der Pflege", "Digitale Medien und Konzentration", "Bergsport und Sicherheit", "Regionale Landwirtschaft und Apfelanbau", "Studieren im Ausland mit Erasmus", "Lebenslanges Lernen", "Second-Hand-Mode und Konsum", "Wasser als knappe Ressource", "Stadt oder Land: Wo leben junge Menschen?", "Schlaf und Gesundheit", "Die Vier-Tage-Woche", "Lesen im digitalen Zeitalter", "Wölfe und Bären in den Alpen", "Bürgerbeteiligung in der Gemeinde", "Start-ups in kleinen Regionen"];
const UZ_SYS = "Du bist erfahrene Autorin von Prüfungsmaterialien für die Deutschprüfungen des Sprachenzentrums der Freien Universität Bozen (unibz) auf Niveau B2 des GER und DaF-Lehrerin. Deine Texte wirken authentisch (Zeitungsartikel, Reportagen, Radiobeiträge, Interviews, Vorträge, Diskussionen), sind sprachlich fehlerfrei, sachlich korrekt und genau auf Niveau B2 des GER, nicht C1. Die Aufgaben prüfen Verständnis, nicht Allgemeinwissen. Erklärungen für die Lernende (Italienerin) auf Italienisch. Antworte ausschließlich mit gültigem JSON ohne Markdown.";

// Livello dei testi del Modulo I: B2 descritto in modo concreto, perché «B2 autentico» porta Gemini verso il C1.
const UZ_LEVEL = `Sprachniveau B2 (GER), nicht C1: Ein B2-Lerner versteht die Hauptaussagen und wichtige Details von klar aufgebauten Texten zu konkreten und abstrakten Themen in der Standardsprache.
- Sätze meist 12–22 Wörter, höchstens ein Nebensatz pro Satz; Passiv, Konjunktiv II und Nominalisierungen nur gelegentlich, nie gehäuft.
- Allgemeinsprachlicher Wortschatz zu aktuellen Themen; Fachwörter, seltene Redewendungen, Ironie und Anspielungen vermeiden oder im Text kurz erklären.
- Klare Struktur: ein Gedanke pro Absatz, Konnektoren (deshalb, trotzdem, außerdem, einerseits … andererseits) machen den Zusammenhang deutlich.
- Meinungen, Gründe, Zahlen und Beispiele werden ausdrücklich genannt, nicht nur angedeutet.`;
const UZ_ITEMS = `Regeln für die Aufgaben: Jede Frage prüft eine Hauptaussage, eine Meinung oder ein wichtiges Detail, das im Text klar steht (keine Nebensächlichkeiten, keine Fangfragen zu einzelnen Wörtern). Die richtige Antwort ist mit anderen Worten formuliert als der Text. Falsche Optionen sind plausibel, werden aber durch den Text eindeutig widerlegt. Eine gut vorbereitete B2-Lernende sollte etwa 70 % richtig lösen.`;

// ---------- Modulo II · tracce (B2, ca. 280 parole). Tipi di testo dal PDF.
const UZ_WRITE = [
  { id: "uw1", ty: "Zeitungsartikel", title: "Wohnungsnot in Bozen", reg: "neutral, sachlich",
    sit: "Die Studierendenzeitung der unibz sucht Beiträge zum Thema „Wohnen in Bozen“. Viele Studierende finden keine bezahlbare Wohnung. Schreiben Sie einen Artikel.",
    pts: ["Beschreiben Sie die aktuelle Situation", "Nennen Sie mögliche Ursachen", "Schildern Sie Folgen für Studierende", "Machen Sie konkrete Lösungsvorschläge"] },
  { id: "uw2", ty: "Beschwerde (E-Mail)", title: "Ferienwohnung am Gardasee", reg: "formell (Sie)",
    sit: "Sie haben über eine Online-Plattform eine Ferienwohnung am Gardasee gebucht. Die Wohnung entsprach überhaupt nicht der Beschreibung. Schreiben Sie an den Vermieter.",
    pts: ["Grund Ihres Schreibens und Buchungsdaten", "Was nicht der Beschreibung entsprach", "Welche Folgen das für Ihren Urlaub hatte", "Was Sie jetzt erwarten (mit Frist)"] },
  { id: "uw3", ty: "Motivationsschreiben", title: "Erasmus-Stipendium", reg: "formell (Sie)",
    sit: "Sie möchten ein Semester an einer Universität in Wien studieren und bewerben sich beim International Relations Office der unibz um ein Erasmus-Stipendium.",
    pts: ["Stellen Sie sich und Ihr Studium kurz vor", "Begründen Sie die Wahl der Universität", "Beschreiben Sie, was Sie dort lernen möchten", "Erklären Sie, warum gerade Sie das Stipendium bekommen sollten"] },
  { id: "uw4", ty: "Rezension", title: "Ein Film, der Sie bewegt hat", reg: "neutral",
    sit: "Ein Kulturblog sammelt Rezensionen von Leserinnen und Lesern. Schreiben Sie eine Rezension über einen Film, den Sie vor Kurzem gesehen haben.",
    pts: ["Titel, Genre und worum es geht (ohne das Ende zu verraten)", "Was Ihnen gefallen hat", "Was Sie kritisch sehen", "Für wen Sie den Film empfehlen"] },
  { id: "uw5", ty: "Persönliche E-Mail", title: "Tipps für das Studium in Bozen", reg: "informell (du)",
    sit: "Ihr Freund Lukas aus Innsbruck überlegt, im nächsten Jahr an der unibz zu studieren, und bittet Sie um Rat. Schreiben Sie ihm eine E-Mail.",
    pts: ["Wie das Studium an der unibz organisiert ist (Sprachen, Kurse)", "Wie das Leben in Bozen ist", "Worauf er bei der Wohnungssuche achten sollte", "Ein Angebot, ihm zu helfen"] },
  { id: "uw6", ty: "Projektbeschreibung", title: "Ein mehrsprachiges Tandemprojekt", reg: "neutral, sachlich",
    sit: "Die Universität fördert Projekte von Studierenden. Sie möchten ein Sprachtandem-Projekt (Deutsch – Italienisch – Englisch) auf dem Campus starten. Beschreiben Sie Ihr Projekt.",
    pts: ["Ziel und Zielgruppe des Projekts", "Ablauf und Organisation", "Benötigte Mittel (Räume, Geld, Personen)", "Erwarteter Nutzen für die Universität"] },
  { id: "uw7", ty: "Kurzer Essay", title: "Anwesenheitspflicht an der Universität", reg: "neutral, argumentativ",
    sit: "In einem Seminar diskutieren Sie, ob an Universitäten Anwesenheitspflicht in allen Lehrveranstaltungen gelten sollte. Schreiben Sie einen kurzen Essay.",
    pts: ["Führen Sie in das Thema ein", "Argumente für die Anwesenheitspflicht", "Argumente dagegen", "Ihre begründete Meinung als Fazit"] },
  { id: "uw8", ty: "Bericht", title: "Ihr Praktikum", reg: "neutral, sachlich",
    sit: "Nach Ihrem Praktikum bittet Sie die Universität um einen Bericht, der zukünftigen Praktikantinnen und Praktikanten helfen soll.",
    pts: ["Wo und wie lange Sie das Praktikum gemacht haben", "Ihre Aufgaben", "Was Sie gelernt haben", "Was gut und was weniger gut war, mit Empfehlungen"] },
  { id: "uw9", ty: "Erzählung", title: "Ein Tag, der alles verändert hat", reg: "erzählend",
    sit: "Eine Literaturzeitschrift für junge Autorinnen und Autoren veranstaltet einen Schreibwettbewerb mit dem Titel „Ein Tag, der alles verändert hat“. Schreiben Sie eine Geschichte.",
    pts: ["Ausgangssituation: Wer, wann, wo?", "Das unerwartete Ereignis", "Wie die Hauptfigur reagiert", "Was sich danach verändert hat"] },
  { id: "uw10", ty: "Formelle E-Mail (Arbeit)", title: "Anfrage für ein Praktikum", reg: "formell (Sie)",
    sit: "Sie möchten im Sommer ein Praktikum in einem Hotel in Meran machen. Auf der Website des Hotels steht nichts über Praktika. Schreiben Sie an die Personalabteilung.",
    pts: ["Stellen Sie sich vor", "Warum Sie sich für dieses Hotel interessieren", "Fragen zu Zeitraum, Aufgaben und Unterkunft", "Ihre Qualifikationen und Sprachkenntnisse"] },
  { id: "uw11", ty: "Rezension", title: "Hotelbewertung", reg: "neutral",
    sit: "Sie haben ein Wochenende in einem Wellnesshotel in Südtirol verbracht. Schreiben Sie eine Bewertung für ein Reiseportal.",
    pts: ["Lage, Zimmer und Service", "Was besonders positiv war", "Was nicht Ihren Erwartungen entsprach", "Preis-Leistungs-Verhältnis und Empfehlung"] },
  { id: "uw12", ty: "Blogbeitrag", title: "Eine Woche ohne Smartphone", reg: "persönlich, lebendig",
    sit: "Für Ihren Blog haben Sie ein Experiment gemacht: eine Woche ohne Smartphone. Schreiben Sie einen Blogbeitrag darüber.",
    pts: ["Warum Sie das Experiment gemacht haben", "Was im Alltag schwierig war", "Was Sie Positives entdeckt haben", "Ihr Fazit und ein Rat an Ihre Leser"] },
  { id: "uw13", ty: "Kurzer Essay", title: "Tourismus in Südtirol: Segen oder Fluch?", reg: "neutral, argumentativ",
    sit: "Jedes Jahr kommen Millionen Gäste nach Südtirol. Schreiben Sie einen kurzen Essay zum Thema „Tourismus in Südtirol: Segen oder Fluch?“.",
    pts: ["Einleitung mit Bedeutung des Themas", "Vorteile für die Region", "Nachteile für Umwelt und Bevölkerung", "Ihre Meinung und mögliche Lösungen"] },
  { id: "uw14", ty: "Motivationsschreiben", title: "Freiwilligenprojekt im Nationalpark", reg: "formell (Sie)",
    sit: "Der Nationalpark Stilfserjoch sucht Freiwillige für ein Umweltprojekt im Sommer (Pflege von Wanderwegen, Führungen für Kinder). Bewerben Sie sich.",
    pts: ["Wie Sie von dem Projekt erfahren haben", "Warum Sie mitmachen möchten", "Welche Erfahrungen und Fähigkeiten Sie mitbringen", "Wann Sie verfügbar sind und eine Frage zur Organisation"] },
  { id: "uw15", ty: "Bericht", title: "Informationsabend über Mobilität", reg: "neutral, sachlich",
    sit: "Sie haben für die Studierendenvertretung an einem Informationsabend der Stadt Bozen über neue Fahrradwege und öffentliche Verkehrsmittel teilgenommen. Schreiben Sie einen Bericht für die anderen Studierenden.",
    pts: ["Wann, wo und wer teilgenommen hat", "Die wichtigsten Pläne der Stadt", "Reaktionen und Diskussion im Publikum", "Ihre Einschätzung: Was bedeutet das für Studierende?"] },
  { id: "uw16", ty: "Leserbrief", title: "Autofreie Innenstadt", reg: "formell, argumentativ",
    sit: "In der Lokalzeitung haben Sie gelesen, dass die Innenstadt an Wochenenden komplett für Autos gesperrt werden soll. Schreiben Sie einen Leserbrief.",
    pts: ["Auf welchen Artikel Sie sich beziehen", "Ihre Meinung zum Vorschlag", "Mögliche Folgen für Anwohner und Geschäfte", "Einen eigenen Vorschlag"] }
];

// ---------- Modulo III · temi per i monologhi (B2: opinioni su temi d'attualità, vantaggi e svantaggi)
const UZ_TALK = [
  { t: "Homeoffice", q: "Ist Arbeiten von zu Hause ein Fortschritt oder ein Risiko?" },
  { t: "Soziale Medien", q: "Bringen soziale Medien Menschen näher zusammen oder isolieren sie sie?" },
  { t: "Studieren im Ausland", q: "Sollte jede Studentin und jeder Student ein Semester im Ausland verbringen?" },
  { t: "Tourismus in den Alpen", q: "Brauchen beliebte Orte in den Dolomiten Besucherbegrenzungen?" },
  { t: "Mehrsprachige Schule", q: "Sollten Kinder in Südtirol schon im Kindergarten zwei oder drei Sprachen lernen?" },
  { t: "Autofreie Städte", q: "Sollten Innenstädte für private Autos gesperrt werden?" },
  { t: "Künstliche Intelligenz im Studium", q: "Sollen Studierende KI-Programme für ihre Arbeiten benutzen dürfen?" },
  { t: "Online-Shopping", q: "Online kaufen oder im Geschäft vor Ort: Was ist besser?" },
  { t: "Vegetarische Ernährung", q: "Sollten Mensen und Schulkantinen mehr oder nur vegetarische Gerichte anbieten?" },
  { t: "Fast Fashion", q: "Billige Mode: Freiheit für alle oder Problem für Umwelt und Arbeiter?" },
  { t: "Wohnen", q: "Mit 25 noch bei den Eltern, in einer WG oder allein wohnen?" },
  { t: "Handyverbot in Schulen", q: "Sollten Smartphones in Schulen komplett verboten werden?" },
  { t: "Freiwilliges soziales Jahr", q: "Sollte ein soziales Jahr für junge Menschen Pflicht werden?" },
  { t: "Online-Unterricht", q: "Kann Online-Unterricht den Präsenzunterricht an der Universität ersetzen?" },
  { t: "Fliegen oder Zug fahren", q: "Sollten Kurzstreckenflüge verboten werden, wenn es eine Zugverbindung gibt?" },
  { t: "Stadt oder Land", q: "Wo lebt man als junger Mensch besser: in der Stadt oder auf dem Land?" },
  { t: "Bargeld", q: "Sollten wir Bargeld abschaffen und nur noch digital bezahlen?" },
  { t: "Vier-Tage-Woche", q: "Ist die Vier-Tage-Woche ein gutes Modell für die Zukunft?" },
  { t: "Nebenjob im Studium", q: "Sollten Studierende neben dem Studium arbeiten?" },
  { t: "Streaming oder Kino", q: "Hat das Kino im Zeitalter von Streaming-Diensten noch eine Zukunft?" },
  { t: "Olympische Spiele", q: "Lohnen sich Großveranstaltungen wie Olympische Winterspiele für eine Region?" },
  { t: "Haustiere in der Stadt", q: "Sollte man in einer kleinen Stadtwohnung einen Hund halten?" },
  { t: "Lebenslanges Lernen", q: "Muss man heute sein ganzes Leben lang lernen, um im Beruf erfolgreich zu sein?" },
  { t: "Ehrenamt", q: "Sollte freiwilliges Engagement im Lebenslauf und im Studium stärker anerkannt werden?" }
];
const UZ_TALK_PTS = ["Stellen Sie das Thema kurz vor.", "Nennen Sie Vorteile.", "Nennen Sie Nachteile.", "Geben Sie ein Beispiel (auch aus Ihrer Erfahrung oder aus Südtirol/Italien).", "Sagen Sie Ihre Meinung und begründen Sie sie."];
const UZ_TALK_RM = [["Einleitung", ["Ich möchte heute über das Thema … sprechen.", "Dieses Thema ist aktuell, weil …", "Zunächst möchte ich erklären, worum es geht."]],
  ["Vorteile", ["Ein großer Vorteil ist, dass …", "Dafür spricht vor allem, dass …", "Positiv ist außerdem, dass …"]],
  ["Nachteile", ["Andererseits darf man nicht vergessen, dass …", "Ein Nachteil besteht darin, dass …", "Kritisch sehe ich, dass …"]],
  ["Beispiel", ["Ein gutes Beispiel dafür ist …", "In Südtirol / in Italien sieht man das daran, dass …", "Ich habe selbst erlebt, dass …"]],
  ["Meinung", ["Meiner Meinung nach überwiegen die Vorteile / Nachteile, weil …", "Ich bin davon überzeugt, dass …", "Alles in allem würde ich sagen, dass …"]],
  ["Struttura", ["Erstens … zweitens … schließlich …", "Darüber hinaus …", "Zusammenfassend lässt sich sagen, dass …"]]];

// ---------- Strutture linguistiche · formazione di parole (offline). {risposta|alternativa}, maiuscole contano.
const UZ_WB = [
  ["Die {Entscheidung} ist ihr nicht leichtgefallen.", "entscheiden", "verbo → nome in -ung"],
  ["Nach der {Bewerbung} wurde sie zu einem Gespräch eingeladen.", "sich bewerben", "verbo → nome in -ung"],
  ["Die {Vorbereitung} auf die Prüfung hat drei Monate gedauert.", "vorbereiten", "verbo → nome in -ung"],
  ["Für die {Anmeldung} brauchen Sie einen gültigen Ausweis.", "anmelden", "verbo → nome in -ung"],
  ["Die {Erfahrung} im Ausland hat ihn stark geprägt.", "erfahren", "verbo → nome in -ung"],
  ["Die {Verbesserung} der Luftqualität ist ein wichtiges Ziel der Stadt.", "verbessern", "verbo → nome in -ung"],
  ["Die {Entwicklung} neuer Technologien schreitet schnell voran.", "entwickeln", "verbo → nome in -ung"],
  ["Ohne die {Unterstützung} ihrer Eltern hätte sie das Studium nicht geschafft.", "unterstützen", "verbo → nome in -ung"],
  ["Er hat eine gute {Lösung} für das Problem gefunden.", "lösen", "verbo → nome in -ung"],
  ["Die {Freiheit} der Presse ist ein Grundrecht.", "frei", "aggettivo → nome in -heit"],
  ["Die {Sicherheit} der Fahrgäste hat oberste Priorität.", "sicher", "aggettivo → nome in -heit"],
  ["{Gesundheit} ist wichtiger als Geld.", "gesund", "aggettivo → nome in -heit"],
  ["Die {Zufriedenheit} der Kunden ist deutlich gestiegen.", "zufrieden", "aggettivo → nome in -heit"],
  ["Die hohe {Arbeitslosigkeit} unter jungen Menschen macht vielen Sorgen.", "arbeitslos", "aggettivo → nome in -igkeit"],
  ["Sie arbeitet mit großer {Genauigkeit}.", "genau", "aggettivo → nome in -igkeit"],
  ["Die {Möglichkeit}, im Ausland zu studieren, sollte man nutzen.", "möglich", "aggettivo → nome in -keit"],
  ["Die {Schwierigkeit} besteht darin, Beruf und Familie zu vereinbaren.", "schwierig", "aggettivo → nome in -keit"],
  ["Die {Mobilität} in den Städten muss nachhaltiger werden.", "mobil", "aggettivo → nome in -ität"],
  ["Die {Diskussion} über das Thema dauerte zwei Stunden.", "diskutieren", "verbo in -ieren → nome in -ion"],
  ["Ich warte noch auf eine {Reaktion} der Universität.", "reagieren", "verbo in -ieren → nome in -ion"],
  ["Die {Organisation} der Veranstaltung war hervorragend.", "organisieren", "verbo in -ieren → nome in -ation"],
  ["Die {Freundschaft} zwischen den beiden hält seit der Schulzeit.", "der Freund", "nome → nome in -schaft"],
  ["Das {Ergebnis} der Umfrage war überraschend.", "ergeben", "verbo → nome in -nis"],
  ["Gute {Kenntnisse} in Fremdsprachen werden vorausgesetzt.", "kennen", "verbo → nome in -nis (plurale)"],
  ["Die {Größe} der Wohnung ist ideal für zwei Personen.", "groß", "aggettivo → nome in -e (con Umlaut)"],
  ["Die {Länge} des Textes sollte etwa 280 Wörter betragen.", "lang", "aggettivo → nome in -e (con Umlaut)"],
  ["Die {Höhe} der Studiengebühren ist umstritten.", "hoch", "aggettivo → nome in -e"],
  ["Die {Teilnehmer|Teilnehmenden|Teilnehmerinnen} des Kurses erhalten ein Zertifikat.", "teilnehmen", "verbo → persona in -er / participio sostantivato"],
  ["Die {Bewohner|Bewohnerinnen} des Hauses beschwerten sich über den Lärm.", "bewohnen", "verbo → persona in -er"],
  ["Beim {Lesen} der Zeitung habe ich die Anzeige entdeckt.", "lesen", "infinito sostantivato (das …)"],
  ["Das {Rauchen} ist in allen Räumen verboten.", "rauchen", "infinito sostantivato (das …)"],
  ["Nach langem {Nachdenken} hat sie zugesagt.", "nachdenken", "infinito sostantivato (das …)"],
  ["Die {Ankunft} des Zuges verzögert sich um zehn Minuten.", "ankommen", "verbo → nome irregolare (-kunft)"],
  ["Die {Abfahrt} ist um acht Uhr.", "abfahren", "verbo → nome in -t"],
  ["Die {Wahl} des Studienfachs ist nicht einfach.", "wählen", "verbo → nome senza suffisso"],
  ["Der {Besuch} des Museums ist für Studierende kostenlos.", "besuchen", "verbo → nome senza suffisso"],
  ["Wir haben ein sehr {persönliches} Gespräch geführt.", "die Person", "nome → aggettivo in -lich (declinato)"],
  ["Er hat mir eine sehr {freundliche} Antwort geschickt.", "der Freund", "nome → aggettivo in -lich (declinato)"],
  ["Die Gebühr ist {jährlich} zu bezahlen.", "das Jahr", "nome → aggettivo in -lich (con Umlaut)"],
  ["Der Text ist für Anfänger kaum {verständlich}.", "verstehen", "verbo → aggettivo in -lich"],
  ["Sie ist eine sehr {geduldige} Lehrerin.", "die Geduld", "nome → aggettivo in -ig (declinato)"],
  ["Heute ist es auf dem Berg sehr {windig}.", "der Wind", "nome → aggettivo in -ig"],
  ["Nach dem Regen waren die Wege ziemlich {schmutzig}.", "der Schmutz", "nome → aggettivo in -ig"],
  ["Sie interessiert sich sehr für {politische} Themen.", "die Politik", "nome → aggettivo in -isch (declinato)"],
  ["Er hat eine sehr {praktische} Lösung gefunden.", "die Praxis", "nome → aggettivo in -isch (declinato)"],
  ["Das Problem ist leicht {lösbar}.", "lösen", "verbo → aggettivo in -bar (si può …)"],
  ["Das Leitungswasser ist hier {trinkbar}.", "trinken", "verbo → aggettivo in -bar (si può …)"],
  ["Seine Handschrift ist kaum {lesbar}.", "lesen", "verbo → aggettivo in -bar (si può …)"],
  ["Nach der Kündigung war er drei Monate {arbeitslos}.", "die Arbeit", "nome → aggettivo in -los (senza …)"],
  ["Ihre Sorge war völlig {grundlos}.", "der Grund", "nome → aggettivo in -los (senza …)"],
  ["Das war ein sehr {sinnvoller} Vorschlag.", "der Sinn", "nome → aggettivo in -voll (declinato)"],
  ["Das Projekt wurde {erfolgreich} abgeschlossen.", "der Erfolg", "nome → aggettivo in -reich"],
  ["Das Hotel ist für seine Lage sehr {preiswert}.", "der Preis", "nome → aggettivo in -wert"],
  ["Er hat leider {fehlerhafte} Angaben gemacht.", "der Fehler", "nome → aggettivo in -haft (declinato)"],
  ["Sie ist eine sehr {sparsame} Person.", "sparen", "verbo → aggettivo in -sam (declinato)"],
  ["Die Antwort war leider {unvollständig}.", "vollständig (contrario)", "prefisso un- = contrario"],
  ["Es ist {unmöglich}, alles an einem Tag zu schaffen.", "möglich (contrario)", "prefisso un- = contrario"],
  ["Der Kellner war ausgesprochen {unhöflich}.", "höflich (contrario)", "prefisso un- = contrario"],
  ["Das war nur ein {Missverständnis}.", "missverstehen", "prefisso miss- + nome in -nis"],
  ["Die {steigenden} Mieten sind ein großes Problem.", "steigen", "participio presente come aggettivo"],
  ["Die {zunehmende} Digitalisierung verändert die Arbeitswelt.", "zunehmen", "participio presente come aggettivo"],
  ["Das {gestohlene} Fahrrad wurde gestern gefunden.", "stehlen", "participio passato come aggettivo"],
  ["Der {verlorene} Schlüssel lag unter dem Sofa.", "verlieren", "participio passato come aggettivo"],
  ["Wir müssen den Text noch etwas {kürzen}.", "kurz", "aggettivo → verbo (con Umlaut)"],
  ["Die Stadt will die Radwege {verbreitern}.", "breit", "aggettivo → verbo con ver- … -ern"],
  ["Die Firma will ihre Produktion {verdoppeln}.", "doppelt", "aggettivo → verbo con ver-"],
  ["Kannst du mir die Regel bitte {erklären}?", "klar", "aggettivo → verbo con er- (con Umlaut)"]
];

const uzList = () => (S.unibz = arr(S.unibz));
const uzWords = t => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const uzTimerHTML = id => `<span class="timer" id="${id}">${ic("clock")}<span></span></span>`;
const uzCrumb = { back: true, crumb: "Esame B2 unibz", nav: "unibz" };

// ============================================================ HUB
function uzHub(a, b) {
  if (a === "piano") return uzPlan();
  if (a === "completo") return uzFull();
  if (a === "m1") return uzModule1(p => uzSave({ "Modulo I": p }));
  if (a === "m2") return uzModule2(p => uzSave({ "Modulo II": p }));
  if (a === "m3") return uzModule3(null, p => uzSave({ "Modulo III": p }));
  if (a === "ascolto" || a === "lettura") return uzSingle(a === "ascolto" ? "H" : "L", b);
  if (a === "parole") return b === "guidato" ? uzWbGuided() : b === "veloce" ? uzWordFormation() : uzWbGuide();
  if (a === "monologo") return b ? uzModule3([UZ_TALK[+b] || pick(UZ_TALK)], () => go("unibz/monologo"), true) : uzTalkList();
  if (a === "scrittura") return b ? uzWriteTask(UZ_WRITE.find(t => t.id === b), null) : uzWriteList();
  const list = uzList(), last = list[0];
  view("Esame B2 unibz", `
    <section class="hero"><small style="opacity:.8;font-weight:600;letter-spacing:.06em">LIBERA UNIVERSITÀ DI BOLZANO · GENNAIO 2027</small><h2>Esame di lingua tedesca B2</h2>
      <p>Tre moduli al computer, circa 155 minuti in tutto. Per superarlo serve almeno il <b>60% in ogni modulo</b>, e senza il Modulo I non si accede agli altri due.</p>
      ${last ? `<div class="kpis">${Object.entries(last.mods).map(([k, v]) => `<div class="kpi"><b>${v}%</b><small>${esc(k)}</small></div>`).join("")}<div class="kpi"><b>${list.length}</b><small>prove fatte</small></div></div>` : ""}</section>
    <div class="card"><div class="row"><b>Cronometro come all'esame</b><span class="spacer"></span><label class="row tag"><input type="checkbox" id="timed" ${S.timed ? "checked" : ""}> Attivo</label></div>
      <p class="muted" style="margin:6px 0 0">Ascolti e testi del Modulo I sono generati da zero ogni volta da Gemini. Scrittura e orale vengono corretti con i criteri dell'esame.</p></div>
    ${uzPlanCard()}
    <div class="mods">
      ${mod("unibz/completo", "grad", "Simulazione completa", "Modulo I → II → III, con lo stesso sbarramento dell'esame", "#b8860b")}
      ${Object.entries(UZ_MOD).map(([k, m]) => mod("unibz/m" + k.length, m.ic, m.t + " · " + m.min + " min", m.s, m.c)).join("")}
    </div>
    <div class="sec"><h3>Com'è fatto l'esame</h3></div>
    <div class="card"><table class="tbl">
      <tr><th>Modulo</th><th>Tempo</th><th>Che cosa</th></tr>
      <tr><td><b>I</b></td><td>80 min</td><td><b>Ascolto:</b> 2 brani audio di 5–6 minuti, un esercizio per brano (vero/falso/non presente, scelta multipla, abbinamento).<br><b>Lettura e strutture:</b> 2 testi di 600–700 parole, un esercizio per testo (scelta multipla, abbinamento, completamento, formazione di parole). Il risultato appare subito sullo schermo.</td></tr>
      <tr><td><b>II</b></td><td>60 min</td><td>Un testo di circa 280 parole, a scelta fra due tracce: articolo/blog d'attualità, racconto, mail formale o di reclamo, lettera motivazionale, mail personale, descrizione di un progetto, recensione, saggio breve, relazione.</td></tr>
      <tr><td><b>III</b></td><td>ca. 15 min</td><td>2 monologhi registrati al computer: 3 minuti di preparazione e 2,5 minuti di parlato ciascuno. Esprimere opinioni su temi d'attualità, con vantaggi e svantaggi. Si svolge al pomeriggio.</td></tr>
    </table>
    <p class="muted" style="margin:12px 0 0">Superato il Modulo I, i Moduli II e III vanno superati entro 18 mesi. Fonte: <a href="https://guide.unibz.it/assets/languages/language-exams/Students_2024-25_unibz-language-exam-structure-B1-B2-C1_IT.pdf" target="_blank" rel="noopener">struttura delle prove unibz</a>. Il documento non dice quante volte si ascolta un brano, quante domande ha ogni esercizio né se si possono prendere appunti: qui l'audio si ascolta due volte e gli appunti sono permessi.</p></div>
    <div class="sec"><h3>Allenati su una singola parte</h3></div>
    <div class="card">
      ${UZ_H_TYPES.map(t => uzLi("unibz/ascolto/" + t, "Ascolto", UZ_TYPES[t].t, "Brano di 5–6 minuti generato dall'IA")).join("")}
      ${UZ_L_TYPES.map(t => uzLi("unibz/lettura/" + t, "Lettura", UZ_TYPES[t].t, "Testo di 600–700 parole generato dall'IA")).join("")}
      ${uzLi("unibz/parole", "Strutture", "Formazione di parole · guida + esercizi", `Come si fa, le regole e ${UZ_WB.length} frasi passo passo, senza IA`)}
      ${uzLi("unibz/scrittura", "Scrittura", "Una traccia del Modulo II", `${UZ_WRITE.length} tracce B2 · 280 parole · correzione IA`)}
      ${uzLi("unibz/monologo", "Orale", "Un monologo del Modulo III", `${UZ_TALK.length} temi · 3 min preparazione + 2,5 min`)}
    </div>
    ${uzTexts().length ? `<div class="sec"><h3>I tuoi testi del Modulo II · correzione</h3></div>${uzTextsCard(5)}${uzTexts().length > 5 ? `<button class="btn ghost sm" data-go="unibz/scrittura">Tutti i testi (${uzTexts().length})</button>` : ""}` : ""}
    ${list.length ? `<div class="sec"><h3>Storico</h3></div><div class="card"><table class="tbl"><tr><th>Data</th><th>Risultati</th><th>Esito</th></tr>${list.slice(0, 12).map(x => `<tr><td>${x.d}</td><td>${Object.entries(x.mods).map(([k, v]) => `${esc(k)} ${v}%`).join(" · ")}</td><td>${Object.values(x.mods).every(v => v >= 60) ? `<span class="badge ok">≥ 60%</span>` : `<span class="badge">Non ancora</span>`}</td></tr>`).join("")}</table></div>` : ""}`, { nav: "unibz" });
  $("timed").onchange = e => { S.timed = e.target.checked; save(); };
}
const uzLi = (go, tag, t, s) => `<button class="li" style="margin-bottom:8px" data-go="${go}"><span class="badge">${esc(tag)}</span><span class="t"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="end">${ic("right")}</span></button>`;
function uzSave(mods, practice) {
  const list = uzList(); list.unshift({ d: today(), mods, full: Object.keys(mods).length === 3 });
  if (list.length > 60) list.length = 60;
  if (!practice) addXP(Object.keys(mods).length === 3 ? 80 : 30);
  save();
  const pass = Object.values(mods).every(v => v >= 60);
  view("Risultato", `<div class="card result"><span class="chip lg" style="--c:${pass ? "#30b06a" : "#ff9f0a"}">${ic(pass ? "medal" : "target")}</span>
    <h2>${pass ? "Superato" : "Non ancora"}</h2><p class="muted">Esame B2 unibz · simulazione · soglia 60% per modulo</p></div>
    <div class="card">${Object.entries(mods).map(([k, v]) => `<div style="margin:12px 0"><div class="row"><b>${esc(k)}</b><span class="spacer"></span><b>${v}%</b> ${v >= 60 ? `<span class="badge ok">OK</span>` : `<span class="badge">&lt; 60%</span>`}</div><div class="progress" style="margin-top:6px"><i style="width:${v}%"></i></div></div>`).join("")}</div>
    <div class="row"><button class="btn" data-go="unibz">Torna all'esame unibz</button><button class="btn ghost" data-go="lab/fehler">Ripassa gli errori</button></div>`, uzCrumb);
  if (pass) confetti();
}

// ============================================================ SIMULAZIONE COMPLETA
function uzFull() {
  const mods = {};
  uzModule1(p1 => {
    mods["Modulo I"] = p1;
    const go2 = () => uzModule2(p2 => { mods["Modulo II"] = p2; uzModule3(null, p3 => { mods["Modulo III"] = p3; uzSave(mods); }); });
    if (p1 >= 60) return go2();
    view("Modulo I non superato", `<div class="card result"><span class="chip lg" style="--c:#ff9f0a">${ic("alert")}</span><h2>${p1}%: sotto il 60%</h2>
      <p class="muted">All'esame vero ti fermeresti qui: chi non supera il Modulo I non può fare il II e il III.</p></div>
      <div class="row"><button class="btn" id="stop">Termina e salva</button><button class="btn ghost" id="cont">Continua comunque (solo allenamento)</button></div>`, uzCrumb);
    $("stop").onclick = () => uzSave(mods);
    $("cont").onclick = go2;
  });
}

// ============================================================ MODULO I · ascolto + lettura
function uzGen(sec, type) {
  const H = sec === "H", T = UZ_TYPES[type], theme = pick(UZ_THEMES);
  const n = { rfn: 10, mc: 8, match: 8, gap: 10, wb: 10 }[type];
  let task;
  if (H) task = {
    rfn: `${n} Aussagen in der Reihenfolge des Hörtextes. options immer genau ["Richtig", "Falsch", "Nicht im Text"]; jede Kategorie mindestens zweimal. "Nicht im Text" heißt: Der Text sagt zu dieser Aussage nichts; sie passt zum Thema, aber man erkennt beim Hören klar, dass sie nicht vorkommt.`,
    mc: `${n} Fragen in der Reihenfolge des Hörtextes, je 3 Antwortoptionen (nur eine richtig).`,
    match: `Der Hörtext ist eine Diskussion oder ein Interview mit 3 Gästen plus Moderation (Moderation zählt nicht). ${n} Aussagen, die jeweils genau einer der 3 Personen zugeordnet werden. options = die 3 Namen der Gäste, für alle Fragen gleich und in gleicher Reihenfolge.`
  }[type];
  else task = {
    mc: `${n} Fragen in der Reihenfolge des Textes, je 3 Antwortoptionen (nur eine richtig, die anderen plausibel).`,
    match: `Der Text besteht aus 6 Abschnitten (texts mit label "Abschnitt 1" bis "Abschnitt 6", ohne Überschriften). 6 Fragen: q = "Abschnitt 1" usw.; options = 8 passende Überschriften (6 richtige + 2 Distraktoren), für alle Fragen gleich und in gleicher Reihenfolge.`,
    gap: `Im Text sind genau ${n} Lücken, markiert als [1] bis [${n}] (anstelle des Wortes). Lücken testen Konnektoren, Präpositionen, Verben mit Präposition, feste Wendungen und Wortschatz. ${n} Fragen: q = "[1]" usw.; je 4 options (einzelne Wörter oder kurze Wendungen), nur eine passt grammatisch UND inhaltlich.`,
    wb: `Im Text sind genau ${n} Lücken, markiert als [1] bis [${n}]. In jede Lücke gehört ein Wort, das aus einem Grundwort abgeleitet wird (Nomen aus Verben/Adjektiven: -ung, -heit, -keit, -ion, -nis; Adjektive: -lich, -ig, -isch, -bar, -los; Partizipien als Adjektive; Präfix un-), in der richtigen grammatischen Form (Endung, Plural, Großschreibung). ${n} Fragen: q = "[1]" usw.; "base" = das Grundwort (z. B. "entscheiden"); "answers" = Liste der richtigen Formen (meist nur eine). Keine options.`
  }[type];
  const prompt = H
    ? `Erstelle eine Hörverstehensaufgabe für die Deutschprüfung B2 der Freien Universität Bozen (unibz), Modul I. Aufgabentyp: ${T.de}
Hörtext: ein authentischer Radiobeitrag, ein Interview, eine Diskussion oder ein Vortrag zum Thema „${theme}“ (bei Bedarf passendes verwandtes Thema), Länge 750–850 Wörter (= 5–6 Minuten gesprochen), natürliche, deutlich gesprochene Standardsprache mit Zahlen und Meinungen, ohne Dialekt. Als "segments": [{"speaker": "Name", "text": "..."}] in der richtigen Reihenfolge (jeder Beitrag 1–5 Sätze; Sprecher mit Vor- und Nachnamen oder "Moderatorin").
${UZ_LEVEL}
Aufgabe: ${task}
${UZ_ITEMS}
JSON: {"title": "...", "instructions": "Aufgabenstellung auf Deutsch wie in der Prüfung", "segments": [...], "questions": [{"q": "...", "options": [...], "a": Index, "expl": "Begründung auf Italienisch mit der Stelle im Text"}], "glossar": [{"de": "schwieriges Wort oder Wendung aus dem Text", "it": "traduzione italiana"}]}
"glossar": 8–12 Wörter oder Wendungen aus dem Text, die für B2-Lernende schwierig sein können.`
    : `Erstelle eine Leseverstehensaufgabe für die Deutschprüfung B2 der Freien Universität Bozen (unibz), Modul I (Leseverstehen und sprachliche Strukturen). Aufgabentyp: ${T.de}
Text: ein Zeitungs- oder Magazinartikel im Stil einer Regionalzeitung oder eines Magazins zum Thema „${theme}“, 600–700 Wörter, mit Überschrift, in Absätzen (durch Leerzeile getrennt).
${UZ_LEVEL}
Aufgabe: ${task}
${type === "mc" || type === "match" ? UZ_ITEMS : "Lücken nur mit häufigem B2-Wortschatz und B2-Grammatik; das Grundwort bzw. die richtige Option ist für B2-Lernende bekannt."}
JSON: {"title": "Überschrift des Artikels", "instructions": "Aufgabenstellung auf Deutsch wie in der Prüfung", "texts": [{"label": "...", "text": "..."}], "questions": [{"q": "...", ${type === "wb" ? '"base": "...", "answers": ["..."]' : '"options": [...], "a": Index'}, "expl": "Erklärung auf Italienisch"}], "glossar": [{"de": "schwieriges Wort oder Wendung aus dem Text", "it": "traduzione italiana"}]}
"glossar": 8–12 Wörter oder Wendungen aus dem Text, die für B2-Lernende schwierig sein können (bei Lücken nicht die Lösungen).`;
  return gemini(prompt, UZ_SYS, true, false, 0.6).then(d => uzClean(d, sec, type));
}
function uzClean(d, sec, type) {
  let qs = arr(d.questions).filter(q => q && q.q);
  if (type === "wb") qs = qs.map(q => ({ q: q.q, base: String(q.base || ""), answers: arr(q.answers).map(String).filter(Boolean), expl: q.expl })).filter(q => q.base && q.answers.length);
  else {
    qs = qs.map(q => ({ ...q, options: arr(q.options).map(String), a: +q.a })).filter(q => q.options.length >= 2 && q.a >= 0 && q.a < q.options.length);
    if (type === "mc" || type === "gap") qs = qs.map(q => { const o = shuffle(q.options.map((t, i) => ({ t, ok: i === q.a }))); return { ...q, options: o.map(x => x.t), a: o.findIndex(x => x.ok) }; });
  }
  if (qs.length < 4) throw new Error("BADJSON");
  if (sec === "H" && !arr(d.segments).length) throw new Error("BADJSON");
  if (sec === "L" && !arr(d.texts).length) throw new Error("BADJSON");
  const glossar = arr(d.glossar).filter(g => g && g.de && g.it).slice(0, 14);
  return { ...d, glossar, questions: qs, segments: arr(d.segments), texts: arr(d.texts), sec, type };
}
function uzModule1(onDone) {
  const hTypes = shuffle(UZ_H_TYPES).slice(0, 2), lTypes = [pick(["mc", "match"]), pick(["gap", "wb"])];
  const parts = [...hTypes.map((t, i) => ({ sec: "H", type: t, n: i + 1 })), ...lTypes.map((t, i) => ({ sec: "L", type: t, n: i + 1 }))];
  const m = UZ_MOD.I;
  view(m.t, `<div class="card result"><span class="chip lg" style="--c:${m.c}">${ic(m.ic)}</span><h2>${m.t}</h2>
    <p class="muted">${m.s} · ${m.min} minuti ${S.timed ? "(cronometro attivo)" : ""}</p>
    <ul class="theory" style="text-align:left;max-width:560px;margin:14px auto">${parts.map(p => `<li><b>${p.sec === "H" ? "Ascolto" : "Lettura"} ${p.n}</b>: ${UZ_TYPES[p.type].t.toLowerCase()}</li>`).join("")}</ul>
    <p class="muted" style="max-width:560px;margin:0 auto 16px">Gemini prepara le quattro parti mentre lavori. Ogni parte vale un quarto del modulo.</p>
    <button class="btn lg" id="start">Inizia ${ic("right")}</button></div>`, uzCrumb);
  $("start").onclick = () => {
    if (!S.gkey) return keySetup();
    const deadline = S.timed ? Date.now() + m.min * 6e4 : 0;
    parts.forEach(p => { p.data = uzGen(p.sec, p.type); p.data.catch(() => {}); });
    const res = []; let i = 0;
    const next = () => {
      if (i >= parts.length) return uzM1Result(res, onDone);
      const p = parts[i++];
      if (deadline && Date.now() > deadline) { res.push({ p, sc: 0, tot: 1, pct: 0 }); toast("Tempo del modulo scaduto."); return next(); }
      uzPart(p, deadline, (sc, tot) => { res.push({ p, sc, tot, pct: Math.round(sc / tot * 100) }); next(); }, `Parte ${i} di ${parts.length}`);
    };
    next();
  };
}
function uzM1Result(res, onDone) {
  const pct = Math.round(res.reduce((s, r) => s + r.pct, 0) / res.length);
  view("Risultato Modulo I", `<div class="card result"><div class="big-num">${pct}%</div><h2>${pct >= 60 ? "Modulo I superato" : "Sotto il 60%"}</h2><p class="muted">Come all'esame, il risultato del Modulo I appare subito.</p></div>
    <div class="card"><table class="tbl">${res.map(r => `<tr><td>${r.p.sec === "H" ? "Ascolto" : "Lettura"} ${r.p.n} · ${UZ_TYPES[r.p.type].t.toLowerCase()}</td><td>${r.sc}/${r.tot}</td><td><b>${r.pct}%</b></td></tr>`).join("")}</table></div>
    <button class="btn lg" id="cont">Continua ${ic("right")}</button>`, uzCrumb);
  $("cont").onclick = () => onDone(pct);
}
function uzSingle(sec, type) {
  if (!(sec === "H" ? UZ_H_TYPES : UZ_L_TYPES).includes(type)) return uzHub();
  if (!S.gkey) return keySetup();
  const p = { sec, type, n: 1, data: uzGen(sec, type) };
  uzPart(p, 0, (sc, tot) => {
    addXP(sc * 2);
    const pct = Math.round(sc / tot * 100);
    const box = document.createElement("div"); box.className = "card";
    box.innerHTML = `<div class="row"><b>${sc}/${tot} · ${pct}%</b> ${pct >= 60 ? `<span class="badge ok">≥ 60%</span>` : `<span class="badge">&lt; 60%</span>`}<span class="spacer"></span><button class="btn" data-go="unibz/${sec === "H" ? "ascolto" : "lettura"}/${type}">${ic("refresh")} Un altro</button><button class="btn ghost" data-go="unibz">Torna</button></div>`;
    $app.appendChild(box); box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, "Allenamento", true);
}
async function uzPart(p, deadline, done, label, single) {
  const name = (p.sec === "H" ? "Ascolto" : "Lettura") + (single ? "" : " " + p.n);
  loading(name, UZ_TYPES[p.type].t);
  let d;
  try { d = await p.data; }
  catch (e) { return aiError(name, e, () => { p.data = uzGen(p.sec, p.type); uzPart(p, deadline, done, label, single); }); }
  const H = p.sec === "H"; let plays = 2;
  const gapMark = s => esc(s).replace(/\[(\d{1,2})\]/g, `<span class="uzgap">($1)</span>`);
  view(name, `<div class="card"><div class="row"><span class="badge">B2 unibz · ${esc(label)}</span><span class="tag">${UZ_TYPES[p.type].t}</span><span class="spacer"></span>${deadline ? uzTimerHTML("tm") : ""}</div>
    <h2 style="margin-top:8px">${esc(d.title || name)}</h2><p class="theory">${esc(d.instructions || UZ_TYPES[p.type].de)}</p>
    ${H ? `<div class="row"><button class="btn lg" id="play">${ic("play")} Ascolta (<span id="pl">${plays}</span>)</button><button class="btn ghost" id="stopa" hidden>Ferma</button><span class="tag">ca. ${Math.round(uzWords(d.segments.map(s => s.text).join(" ")) / 140)} minuti · puoi ascoltare due volte</span></div>
      <textarea class="answer" rows="3" placeholder="Appunti (facoltativi)" style="margin-top:12px"></textarea>`
      : d.texts.map(x => `<div class="textbox"><span class="lbl">${esc(x.label || "")}</span><div class="reading">${gapMark(x.text)}</div></div>`).join("")}</div>
    <div class="card"><h3>${p.type === "wb" ? "Scrivi la parola nella forma giusta" : "Domande"}</h3><div id="qs"></div></div>`, uzCrumb);
  if (H) {
    $("play").onclick = () => { if (plays <= 0) return; plays--; $("pl").textContent = plays; $("play").disabled = true; $("stopa").hidden = false;
      speakSegments(d.segments, null, () => { const b = $("play"); if (b) { b.disabled = plays <= 0; $("stopa").hidden = true; } }); };
    $("stopa").onclick = () => { speechSynthesis.cancel(); $("play").disabled = plays <= 0; $("stopa").hidden = true; };
  }
  const finish = uzItems($("qs"), d.questions, (sc, tot) => {
    if (H) { const t = document.createElement("details"); t.className = "card"; t.innerHTML = `<summary class="tag" style="cursor:pointer">Mostra la trascrizione</summary><p class="reading">${esc(d.segments.map(s => s.speaker + ": " + s.text).join("\n"))}</p>`; $app.appendChild(t); }
    if (d.glossar.length) { const g = document.createElement("details"); g.className = "card"; g.innerHTML = `<summary class="tag" style="cursor:pointer">Parole difficili del ${H ? "brano" : "testo"} (${d.glossar.length})</summary><table class="tbl" style="margin-top:10px">${d.glossar.map(x => `<tr><td><b>${esc(x.de)}</b></td><td>${esc(x.it)}</td></tr>`).join("")}</table>`; $app.appendChild(g); }
    if (single) return done(sc, tot);
    const box = document.createElement("div"); box.className = "card";
    box.innerHTML = `<div class="row"><b>${sc}/${tot} (${Math.round(sc / tot * 100)}%)</b><span class="spacer"></span><button class="btn" id="nextP">Continua ${ic("right")}</button></div>`;
    $app.appendChild(box); $("nextP").onclick = () => done(sc, tot);
  });
  if (deadline) countdown($("tm"), Math.max(5, Math.round((deadline - Date.now()) / 1000)), () => { toast("Tempo del modulo scaduto: consegna automatica."); finish(); });
}
// Domande: scelta (options/a) oppure parola da scrivere (base/answers). Le maiuscole contano.
function uzItems(el, qs, onDone) {
  const L = "ABCDEFGHIJK", ans = {};
  el.innerHTML = qs.map((q, i) => `<div class="qblock" data-i="${i}" style="margin-bottom:20px">
    ${q.base ? `<div class="row" style="flex-wrap:wrap"><b>${esc(q.q)}</b><span class="tag">${esc(q.base)}</span>${ic("right")}<input class="answer uzin" data-i="${i}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" style="flex:1;min-width:160px;margin:0"></div>`
      : `<div class="q" style="font-size:1.02rem">${i + 1}. ${md(q.q)}</div>${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${L[k]}</span><span>${esc(o)}</span></button>`).join("")}`}
    <div class="feedback"></div></div>`).join("") + `<button class="btn lg" id="uzsub">Consegna</button>`;
  el.querySelectorAll(".qblock").forEach(b => b.querySelectorAll(".opt").forEach(o => o.onclick = () => {
    if (el.dataset.locked) return;
    b.querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x === o));
    b.querySelectorAll(".opt").forEach(x => x.style.borderColor = x === o ? "var(--primary)" : "");
    ans[b.dataset.i] = +o.dataset.k;
  }));
  const finish = () => {
    if (el.dataset.locked) return; el.dataset.locked = 1;
    let sc = 0;
    qs.forEach((q, i) => {
      const b = el.querySelector(`.qblock[data-i="${i}"]`), f = b.querySelector(".feedback");
      let ok;
      if (q.base) {
        const inp = b.querySelector("input"), v = inp.value.trim().replace(/\s+/g, " ");
        ok = q.answers.some(a => a.trim() === v); inp.disabled = true; inp.classList.add(ok ? "ok" : "bad");
        const near = !ok && q.answers.some(a => norm(a) === norm(v));
        f.innerHTML = (ok ? "Corretto." : `Soluzione: <b>${esc(q.answers.join(" / "))}</b>${near ? " (attenzione a maiuscole o Umlaut)" : ""}.`) + (q.expl ? ` <span class="muted">${esc(q.expl)}</span>` : "");
      } else {
        ok = ans[i] === q.a;
        b.querySelectorAll(".opt").forEach(x => { x.disabled = true; x.style.borderColor = ""; if (+x.dataset.k === q.a) x.classList.add("ok"); else if (+x.dataset.k === ans[i]) x.classList.add("bad"); });
        f.innerHTML = (ok ? "Corretto." : ans[i] === undefined ? "Nessuna risposta." : "Sbagliato.") + (q.expl ? ` <span class="muted">${esc(q.expl)}</span>` : "");
      }
      if (ok) sc++; f.className = "feedback " + (ok ? "ok" : "bad");
    });
    const btn = $("uzsub"); if (btn) btn.remove();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    onDone(sc, qs.length);
  };
  $("uzsub").onclick = finish;
  return finish;
}

// ============================================================ STRUTTURE · formazione di parole (offline)
function uzWordFormation() {
  const items = shuffle(UZ_WB).slice(0, 12).map(([s, base, x]) => ({ s, hint: base, x, task: "FORMA LA PAROLA GIUSTA", it: "", cs: true }));
  runCloze("Formazione di parole", items, { again: "unibz/parole/veloce", back: "unibz/parole", nav: "unibz", crumb: "Formazione di parole" });
}

// Guida: che cos'è l'esercizio e il metodo in 4 passi
const UZ_WB_N = [["-ung", "die", "verbo", "entscheiden → die Entscheidung, vorbereiten → die Vorbereitung"],
  ["-heit", "die", "aggettivo breve", "frei → die Freiheit, gesund → die Gesundheit"],
  ["-keit", "die", "aggettivo in -lich, -ig, -bar, -sam", "möglich → die Möglichkeit, schwierig → die Schwierigkeit"],
  ["-igkeit", "die", "aggettivo in -los, -haft o breve", "arbeitslos → die Arbeitslosigkeit, genau → die Genauigkeit"],
  ["-ion / -ation", "die", "verbo in -ieren", "diskutieren → die Diskussion, organisieren → die Organisation"],
  ["-ität", "die", "aggettivo straniero", "mobil → die Mobilität"],
  ["-schaft", "die", "nome di persona", "der Freund → die Freundschaft"],
  ["-nis", "das / die", "verbo", "ergeben → das Ergebnis, kennen → die Kenntnis"],
  ["-e (spesso + Umlaut)", "die", "aggettivo di misura", "groß → die Größe, lang → die Länge"],
  ["-er", "der", "verbo → la persona che lo fa", "teilnehmen → der Teilnehmer"],
  ["infinito con maiuscola", "das", "verbo → l'azione", "lesen → das Lesen, beim Lesen"],
  ["senza finale", "der / die", "verbo", "besuchen → der Besuch, wählen → die Wahl, ankommen → die Ankunft"]];
const UZ_WB_A = [["-lich", "con la qualità di …", "die Person → persönlich, verstehen → verständlich"],
  ["-ig", "che ha …", "die Geduld → geduldig, der Wind → windig"],
  ["-isch", "relativo a …", "die Politik → politisch, die Praxis → praktisch"],
  ["-bar", "che si può …", "lösen → lösbar, trinken → trinkbar"],
  ["-los", "senza …", "die Arbeit → arbeitslos, der Grund → grundlos"],
  ["-voll / -reich", "pieno di …", "der Sinn → sinnvoll, der Erfolg → erfolgreich"],
  ["-sam / -haft", "che tende a … / con …", "sparen → sparsam, der Fehler → fehlerhaft"],
  ["un-", "il contrario", "möglich → unmöglich, höflich → unhöflich"],
  ["-end (participio I)", "che sta facendo", "steigen → die steigenden Mieten"],
  ["ge-…-t / -en (participio II)", "che è stato …", "stehlen → das gestohlene Fahrrad"]];
function uzWbGuide() {
  const row = c => `<tr>${c.map((x, i) => `<td>${i ? esc(x) : `<b>${esc(x)}</b>`}</td>`).join("")}</tr>`;
  view("Formazione di parole", `
    <section class="hero"><small style="opacity:.8;font-weight:600;letter-spacing:.06em">MODULO I · STRUTTURE LINGUISTICHE</small><h2>Come si fa la formazione di parole</h2>
      <p>Nel testo ci sono delle lacune. Accanto a ogni lacuna c'è una <b>parola base</b>, per esempio <i>entscheiden</i>. Non devi inventare niente: devi <b>trasformare</b> quella parola nella forma che serve alla frase, per esempio <i>Entscheidung</i>.</p></section>
    <div class="row" style="margin:4px 0 18px"><button class="btn" data-go="unibz/parole/guidato">${ic("right")} Allenamento passo passo</button><button class="btn ghost" data-go="unibz/parole/veloce">Allenamento veloce (12 frasi)</button></div>
    <div class="sec"><h3>Il metodo in 4 passi</h3></div>
    <div class="card theory">
      <p><b>1. Leggi tutta la frase</b>, non solo la lacuna. Guarda la parola subito prima e quella subito dopo.</p>
      <p><b>2. Decidi che tipo di parola serve.</b> È la domanda più importante:</p>
      <table class="tbl"><tr><th>Se vedi…</th><th>Serve…</th><th>Esempio</th></tr>
        <tr><td>un articolo (der, die, ein…) o una preposizione (nach, beim…) e dopo la lacuna <b>non</b> c'è un nome</td><td><b>un nome</b>, con la maiuscola</td><td>Die ___ (entscheiden) ist … → <b>Entscheidung</b></td></tr>
        <tr><td>la lacuna è il soggetto all'inizio della frase</td><td><b>un nome</b></td><td>___ (gesund) ist wichtig → <b>Gesundheit</b></td></tr>
        <tr><td>subito dopo la lacuna c'è un nome</td><td><b>un aggettivo con la desinenza</b></td><td>eine sehr ___ (der Freund) Antwort → <b>freundliche</b></td></tr>
        <tr><td>sein, werden, finden o un altro verbo vicino, e nessun nome dopo</td><td><b>un aggettivo o avverbio senza desinenza</b></td><td>Das Problem ist leicht ___ (lösen) → <b>lösbar</b></td></tr>
        <tr><td>un verbo modale (müssen, wollen…) o zu, e manca l'infinito alla fine</td><td><b>un verbo all'infinito</b></td><td>Wir müssen den Text ___ (kurz) → <b>kürzen</b></td></tr></table>
      <p style="margin-top:14px"><b>3. Scegli la finale giusta</b> con le tabelle qui sotto. Chiediti anche se il senso è positivo o negativo (<i>un-</i>, <i>-los</i>).</p>
      <p><b>4. Controlla la forma finale:</b> maiuscola per i nomi (all'esame conta), singolare o plurale (lo dice il verbo: <i>ist</i> o <i>sind</i>), desinenza dell'aggettivo, Umlaut (groß → Größe, Jahr → jährlich).</p></div>
    <div class="sec"><h3>Esempio svolto</h3></div>
    <div class="card theory"><p class="cloze" style="margin-top:0">Wir haben ein sehr ________ Gespräch geführt. <span class="badge">die Person</span></p>
      <p><b>Passo 1-2.</b> Dopo la lacuna c'è <i>Gespräch</i>, un nome: serve un aggettivo che lo descrive.</p>
      <p><b>Passo 3.</b> Da un nome si fa un aggettivo con <i>-lich</i>: Person → <i>persönlich</i> (con Umlaut).</p>
      <p><b>Passo 4.</b> <i>ein … Gespräch</i> è neutro, accusativo, dopo <i>ein</i> → desinenza <b>-es</b>: <b>persönliches</b>.</p></div>
    <div class="sec"><h3>Nomi: le finali più frequenti</h3></div>
    <div class="card theory"><p class="muted" style="margin-top:0">Quasi tutti i nomi derivati sono femminili (die). Trucco per -heit / -keit: dopo -lich, -ig, -bar, -sam si usa <b>-keit</b>; dopo -los e -haft <b>-igkeit</b>; altrimenti di solito <b>-heit</b>.</p>
      <table class="tbl"><tr><th>Finale</th><th>Genere</th><th>Da…</th><th>Esempi</th></tr>${UZ_WB_N.map(row).join("")}</table></div>
    <div class="sec"><h3>Aggettivi: le finali più frequenti</h3></div>
    <div class="card theory"><p class="muted" style="margin-top:0">Davanti a un nome l'aggettivo prende la desinenza (ein freundlich<b>er</b> Mann, die steigend<b>en</b> Mieten). Dopo sein/werden resta senza desinenza.</p>
      <table class="tbl"><tr><th>Finale</th><th>Significato</th><th>Esempi</th></tr>${UZ_WB_A.map(row).join("")}</table></div>
    <div class="sec"><h3>Verbi da aggettivi</h3></div>
    <div class="card theory"><p style="margin-top:0">kurz → <b>kürzen</b>, breit → <b>verbreitern</b>, doppelt → <b>verdoppeln</b>, klar → <b>erklären</b>. Spesso con <i>ver-</i> o <i>er-</i> e Umlaut.</p></div>
    <div class="sec"><h3>Gli errori che costano punti</h3></div>
    <div class="card theory"><p style="margin-top:0">Nome scritto con la minuscola · aggettivo davanti al nome senza desinenza · singolare al posto del plurale (Gute <b>Kenntnisse</b> … werden) · Umlaut dimenticato · parola giusta ma tipo sbagliato (Entscheiden invece di Entscheidung).</p></div>
    <div class="row" style="margin-top:8px"><button class="btn" data-go="unibz/parole/guidato">${ic("right")} Allenamento passo passo</button><button class="btn ghost" data-go="unibz/parole/veloce">Allenamento veloce</button></div>`, { back: true, crumb: "Esame B2 unibz", nav: "unibz" });
}

// Allenamento passo passo: 1) che tipo di parola serve 2) scrivi la parola 3) spiegazione
const UZ_ART = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|keinen|keinem|keiner|keines)$/i;
const UZ_PREP = /^(beim|nach|vor|mit|bei|von|vom|zum|zur|für|ohne|über|auf|in|im|aus|durch)$/i;
function uzWbKind(x) { return /→ verbo/.test(x) ? "V" : /aggettivo$|aggettivo |participio|un-/.test(x.replace(/.*→/, "→")) && !/→ nome|→ persona|sostantivato|miss-/.test(x) ? "A" : "N"; }
function uzWbWhy(s, kind, ans) {
  const [pre, post] = s.split(/\{[^}]+\}/), b = (pre.trim().split(/\s+/).pop() || "").replace(/[^\wäöüÄÖÜß]/g, ""), a = (post.trim().split(/\s+/)[0] || "").replace(/[^\wäöüÄÖÜß]/g, "");
  const nounAfter = /^[A-ZÄÖÜ]/.test(a);
  if (kind === "N") return !pre.trim() ? `La lacuna è all'inizio ed è il soggetto della frase: serve un <b>nome</b>, con la maiuscola.`
    : UZ_ART.test(b) ? `Prima della lacuna c'è l'articolo «${esc(b)}» e dopo non c'è un nome: serve un <b>nome</b>, con la maiuscola.`
    : UZ_PREP.test(b) ? `Prima della lacuna c'è «${esc(b)}»: dopo una preposizione serve un <b>nome</b>, con la maiuscola.`
    : `La parola fa da soggetto o da oggetto: serve un <b>nome</b>, con la maiuscola.`;
  if (kind === "V") return `Nella frase c'è un verbo modale (müssen, wollen, können…) e alla fine manca l'infinito: serve un <b>verbo</b>.`;
  return nounAfter ? `Subito dopo la lacuna c'è il nome «${esc(a)}»: serve un <b>aggettivo</b> che lo descrive, con la desinenza giusta (qui <b>-${esc((ans.match(/(en|er|es|em|e)$/) || [""])[0])}</b>).`
    : `Dopo la lacuna non c'è un nome: la parola dice com'è qualcosa o come si fa. Serve un <b>aggettivo/avverbio senza desinenza</b>.`;
}
function uzWbGuided() {
  const items = shuffle(UZ_WB).slice(0, 10), KN = { N: "Un nome", A: "Un aggettivo / avverbio", V: "Un verbo" };
  let i = 0, score = 0, kindOK = 0; const wrong = [];
  const draw = () => {
    if (i >= items.length) {
      const pct = Math.round(score / items.length * 100); addXP(score * 3);
      view("Risultato", `<div class="card result"><div class="big-num">${pct}%</div><h2 style="margin-top:8px">${pct >= 80 ? "Ottimo" : pct >= 60 ? "Sufficiente all'esame" : "Continua così"}</h2>
        <p class="muted">${score} parole giuste su ${items.length} · tipo di parola riconosciuto ${kindOK} volte su ${items.length}</p></div>
        ${wrong.length ? `<div class="card"><h3>Da rivedere</h3>${wrong.map(([s, base, x]) => `<div class="vocab"><div><b>${md(s.replace(/\{([^}|]+)[^}]*\}/g, "**$1**"))}</b><br><small class="muted">${esc(base)} · ${esc(x)}</small></div></div>`).join("")}</div>` : ""}
        <div class="row"><button class="btn" data-go="unibz/parole/guidato">${ic("refresh")} Ancora</button><button class="btn ghost" data-go="unibz/parole">Rileggi la guida</button></div>`, { back: true, nav: "unibz" });
      if (pct >= 90) confetti(); return;
    }
    const [s, base, x] = items[i], kind = uzWbKind(x), g = s.match(/\{([^}]+)\}/)[1], ans = gapAns(g)[0];
    const blank = esc(s).replace(/\{[^}]+\}/, `<span class="gapfix" style="opacity:.5">________</span>`);
    view("Passo passo", `${stepbar(i, items.length)}<div class="card"><span class="tag">PASSO 1 · CHE TIPO DI PAROLA SERVE?</span>
      <div style="margin-top:8px"><span class="badge">${esc(base)}</span></div><p class="cloze">${blank}</p>
      ${["N", "A", "V"].map((k, n) => `<button class="opt" data-k="${k}"><span class="k">${n + 1}</span>${KN[k]}</button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: "Formazione di parole", nav: "unibz" });
    let picked = false;
    const choose = k => {
      if (picked) return; picked = true;
      const ok = k === kind; if (ok) kindOK++;
      $app.querySelectorAll(".opt").forEach(b => { b.disabled = true; if (b.dataset.k === kind) b.classList.add("ok"); else if (b.dataset.k === k) b.classList.add("bad"); });
      const fb = $("fb"); fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = `${ok ? "Giusto." : "Non proprio."} ${uzWbWhy(s, kind, ans)}`;
      later(step2, ok ? 1400 : 3200);
    };
    const step2 = () => {
      view("Passo passo", `${stepbar(i, items.length)}<div class="card"><span class="tag">PASSO 2 · SCRIVI LA PAROLA</span>
        <div style="margin-top:8px"><span class="badge">${esc(base)}</span> <span class="badge">${KN[kind]}</span></div>
        <p class="muted" style="margin:10px 0 0">${uzWbWhy(s, kind, ans)}</p>
        <p class="muted" style="margin:6px 0 0">Regola: <b>${esc(x)}</b>. Controlla maiuscola, plurale, desinenza e Umlaut.</p>
        <p class="cloze">${clozeHTML({ s })}</p>
        <div class="row" style="margin-top:16px"><button class="btn" id="chk">Controlla</button><button class="btn ghost" id="sol">Mostra soluzione</button></div>
        <div id="fb" class="feedback"></div></div>`, { back: true, crumb: "Formazione di parole", nav: "unibz" });
      const inp = $app.querySelector("input.gap"); inp.focus();
      let done = false;
      const check = reveal => {
        if (done) { i++; return draw(); }
        done = true; const v = inp.value, ok = !reveal && gapOK(v, g, true);
        inp.disabled = true; inp.classList.add(ok ? "ok" : "bad");
        if (!ok) { wrong.push(items[i]); inp.insertAdjacentHTML("afterend", `<span class="gapsol">${esc(ans)}</span>`); } else score++;
        let tip = "";
        if (!ok && !reveal && v.trim()) {
          if (v.trim().toLowerCase() === ans.toLowerCase()) tip = "La parola è giusta, ma conta la maiuscola/minuscola: i nomi si scrivono con la maiuscola, aggettivi e verbi con la minuscola.";
          else if (kind === "A" && ans.toLowerCase().startsWith(v.trim().toLowerCase())) tip = "La base è giusta, manca la desinenza dell'aggettivo davanti al nome.";
          else if (v.trim().replace(/[äöü]/gi, m => ({ ä: "a", ö: "o", ü: "u", Ä: "A", Ö: "O", Ü: "U" })[m]) === ans.replace(/[äöü]/gi, m => ({ ä: "a", ö: "o", ü: "u", Ä: "A", Ö: "O", Ü: "U" })[m])) tip = "Quasi: manca o è di troppo l'Umlaut.";
        }
        const fb = $("fb"); fb.className = "feedback " + (ok ? "ok" : "bad");
        fb.innerHTML = `${ok ? pick(PRAISE) : reveal ? "Soluzione:" : "Non ancora."} <b>${esc(base)} → ${esc(ans)}</b> · ${esc(x)}${tip ? `<br>${esc(tip)}` : ""}`;
        speak(s.replace(/\{([^}|]+)[^}]*\}/g, "$1"));
        $("chk").textContent = "Avanti"; const so = $("sol"); if (so) so.remove();
      };
      $("chk").onclick = () => check(false); $("sol").onclick = () => check(true);
      inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(false); } };
      const kh = e => { if (e.key === "Enter" && done && e.target.tagName !== "INPUT") { e.preventDefault(); check(false); } };
      document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
    };
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => choose(b.dataset.k));
    const kh = e => { if (/^[1-3]$/.test(e.key)) choose(["N", "A", "V"][+e.key - 1]); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

// ============================================================ MODULO II · produzione scritta
const uzTexts = () => sxList().filter(e => /unibz/.test(e.task.ex || ""));
// Testi del Modulo II già corretti: si riaprono con la correzione completa frase per frase
function uzTextsCard(max) {
  const list = uzTexts();
  if (!list.length) return "";
  return `<div class="card">${list.slice(0, max).map(e => `<a class="task" href="#scrittura/storico/${e.id}" style="text-decoration:none;color:inherit"><span class="sx-score" style="--c:${sxScoreColor(e.r.prozent)}">${e.r.prozent}</span><span class="t"><b>${esc(e.task.title || "")}</b><small>${sxDate(e.d)} · ${sxWords(e.text)} parole · ${arr(e.r.fehler).length} errori · vedi la correzione</small></span>${ic("right")}</a>`).join("")}</div>`;
}
function uzWriteList() {
  const done = new Set(uzTexts().map(e => e.task.id));
  const drafts = UZ_WRITE.filter(t => sxGet("uz-" + t.id).trim());
  view("Tracce Modulo II", `${uzTexts().length ? `<div class="sec"><h3>I tuoi testi corretti</h3></div>${uzTextsCard(60)}` : ""}
    ${drafts.length ? `<div class="sec"><h3>Testi scritti ma non ancora corretti</h3></div><div class="card">${drafts.map(t => uzLi("unibz/scrittura/" + t.id, "Bozza", t.title, `${uzWords(sxGet("uz-" + t.id))} parole · apri e premi «Consegna e correggi»`)).join("")}</div>` : ""}
    <div class="sec"><h3>Tracce</h3></div><p class="muted">Circa 280 parole, 60 minuti. All'esame scegli una traccia fra due.</p>
    <div class="card">${UZ_WRITE.map(t => uzLi("unibz/scrittura/" + t.id, t.ty, t.title + (done.has(t.id) ? " ✓" : ""), t.reg)).join("")}</div>`, uzCrumb);
}
function uzModule2(onDone) {
  let pair = shuffle(UZ_WRITE).slice(0, 2);
  while (pair[0].ty === pair[1].ty) pair = shuffle(UZ_WRITE).slice(0, 2);
  const m = UZ_MOD.II, end = S.timed ? Date.now() + m.min * 6e4 : 0;
  view(m.t, `<div class="card"><div class="row"><span class="badge">B2 unibz · ${m.t}</span><span class="spacer"></span>${end ? uzTimerHTML("tm") : ""}</div>
    <h2 style="margin:10px 0 6px">Scegli una delle due tracce</h2><p class="muted" style="margin:0">Scrivi circa 280 parole. Il tempo (60 minuti) è già partito.</p></div>
    ${pair.map(t => `<div class="card"><div class="row"><span class="tag" style="color:var(--primary)">${esc(t.ty)}</span><span class="spacer"></span><span class="tag">${esc(t.reg)}</span></div><h3 style="margin:8px 0 6px">${esc(t.title)}</h3><p class="theory" style="margin:0">${esc(t.sit)}</p><ul class="theory sx-pts">${t.pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul><button class="btn" data-pick="${t.id}">Scelgo questa ${ic("right")}</button></div>`).join("")}`, uzCrumb);
  if (end) countdown($("tm"), m.min * 60, () => {});
  $app.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => uzWriteTask(UZ_WRITE.find(t => t.id === b.dataset.pick), onDone, end));
}
function uzWriteTask(t, onDone, end) {
  if (!t) return uzWriteList();
  const dk = "uz-" + t.id;
  if (!onDone && S.timed) end = Date.now() + 60 * 6e4;
  view("Modulo II", `<div class="card"><div class="row"><span class="badge">${esc(t.ty)}</span><span class="tag">${esc(t.reg)}</span><span class="spacer"></span>${end ? uzTimerHTML("tm") : ""}</div>
      <h2 style="margin:10px 0 6px">${esc(t.title)}</h2><p class="theory" style="margin:0">${esc(t.sit)}</p>
      <ul class="theory sx-pts">${t.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul><small class="muted">Circa 280 parole</small></div>
    <div class="card"><textarea class="answer sx-ta" id="sxtxt" rows="16" placeholder="Scrivi qui il tuo testo (circa 280 parole)…" spellcheck="false" autocapitalize="sentences"></textarea>
      <div class="row" style="margin-top:10px"><span class="tag" id="wc">0 parole</span><span class="tag" id="saved"></span><span class="spacer"></span><button class="btn" id="sxgo">${ic("sparkles")} Consegna e correggi</button></div></div>`, uzCrumb);
  const ta = $("sxtxt"); ta.value = sxGet(dk);
  const wc = () => { const n = uzWords(ta.value); $("wc").textContent = `${n} / 280 parole`; $("wc").style.color = !n ? "" : n < 250 || n > 340 ? "#e8590c" : "var(--ok)"; sxSet(dk, ta.value); $("saved").textContent = ta.value ? "bozza salvata" : ""; };
  ta.oninput = wc; wc();
  if (end) countdown($("tm"), Math.max(5, Math.round((end - Date.now()) / 1000)), () => { toast("Tempo scaduto: all'esame il testo verrebbe consegnato ora."); });
  $("sxgo").onclick = async () => {
    const text = ta.value.trim();
    if (uzWords(text) < 40) return toast("Scrivi almeno 40 parole.");
    if (!S.gkey) return keySetup();
    const task = { id: t.id, lv: "B2", ty: "", ex: "unibz B2 · Modulo II", exam: "Deutschprüfung B2 der Freien Universität Bozen (unibz), Modul II", words: 280, min: 60,
      title: `${t.title} (${t.ty})`, sit: `${t.sit} Textsorte: ${t.ty}. Register: ${t.reg}.`, pts: t.pts };
    $("sxgo").disabled = true; $("sxgo").innerHTML = `${ic("sparkles")} Correzione in corso…`;
    const box = document.createElement("div"); box.className = "card";
    box.innerHTML = `<div class="skeleton"></div><div class="skeleton" style="width:80%"></div><small class="muted">Gemini sta correggendo il testo con i criteri dell'esame (può volerci un minuto)…</small>`;
    $("sxgo").closest(".card").after(box);
    try {
      const r = await sxCorrect(task, text);
      const id = "w" + Date.now().toString(36);
      const list = sxList(); list.unshift({ id, d: new Date().toISOString(), task, text, r, att: 1, root: id }); if (list.length > 60) list.length = 60;
      S.writings++;
      arr(r.fehler).slice(0, 6).forEach(f => S.errors.unshift({ d: today(), you: f.original, fix: "**" + f.korrektur + "** – " + f.erklaerung }));
      S.errors = S.errors.slice(0, 200); sxSet(dk, ""); save(); addXP(Math.round(r.prozent / 4));
      if (!onDone) return go("scrittura/storico/" + id);
      sxShow(id, { cont: () => onDone(r.prozent) });
    } catch (err) { box.innerHTML = aiErrBox(err); $("sxgo").disabled = false; $("sxgo").innerHTML = `${ic("sparkles")} Consegna e correggi`; }
  };
}

// ============================================================ MODULO III · produzione orale (2 monologhi)
function uzTalkList() {
  view("Monologhi", `<p class="muted">3 minuti per prepararti, poi 2 minuti e mezzo di parlato. Viene registrato tutto, come all'esame.</p>
    <div class="card">${uzLi("unibz/monologo/" + Math.floor(Math.random() * UZ_TALK.length), "A caso", "Tema a sorpresa", "Come all'esame: non sai prima il tema")}
    ${UZ_TALK.map((t, i) => uzLi("unibz/monologo/" + i, "Tema " + (i + 1), t.t, t.q)).join("")}</div>`, uzCrumb);
}
async function uzRecorder() {
  if (!S.uzAudio || !navigator.mediaDevices || !window.MediaRecorder) return null;
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }), mr = new MediaRecorder(st), ch = [];
    mr.ondataavailable = e => e.data.size && ch.push(e.data); mr.start();
    return { stop: () => new Promise(r => { mr.onstop = () => { st.getTracks().forEach(t => t.stop()); r(ch.length ? URL.createObjectURL(new Blob(ch, { type: mr.mimeType || "audio/webm" })) : ""); }; try { mr.stop(); } catch { r(""); } }) };
  } catch { return null; }
}
function uzModule3(fixed, onDone, single) {
  if (S.uzAudio === undefined) S.uzAudio = true;
  const topics = fixed || (() => { const s = shuffle(UZ_TALK); return [s[0], s[1]]; })();
  const out = [], m = UZ_MOD.III;
  view(single ? "Monologo" : m.t, `<div class="card result"><span class="chip lg" style="--c:${m.c}">${ic(m.ic)}</span><h2>${single ? "Monologo" : m.t}</h2>
    <p class="muted">${topics.length} ${topics.length > 1 ? "monologhi" : "monologo"} · ${topics.length > 1 ? "2×" : ""}3 min di preparazione · ${topics.length > 1 ? "2×" : ""}2,5 min di parlato</p>
    <ul class="theory" style="text-align:left;max-width:560px;margin:14px auto"><li>Leggi il tema e prepara gli appunti: dopo 3 minuti la registrazione parte da sola (puoi anche iniziare prima).</li>
      <li>Parla per tutti i 2,5 minuti: introduzione, vantaggi, svantaggi, esempio, opinione.</li>
      <li>Il microfono trascrive quello che dici (Chrome/Edge su PC, Safari su iPhone). Gemini valuta la trascrizione: la pronuncia non si può valutare.</li></ul>
    <label class="row tag" style="justify-content:center;margin-bottom:16px"><input type="checkbox" id="aud" ${S.uzAudio ? "checked" : ""}> Registra anche l'audio per riascoltarti (se il microfono dà problemi su iPhone, disattivalo)</label>
    <button class="btn lg" id="start">Inizia ${ic("right")}</button></div>`, uzCrumb);
  $("aud").onchange = e => { S.uzAudio = e.target.checked; save(); };
  $("start").onclick = () => run(0);
  const run = k => {
    if (k >= topics.length) return uzTalkEval(topics, out, onDone, single);
    const t = topics[k]; let phase = "prep", stopTimer = null, dk = null, rec = null;
    const ttl = `Monologo ${k + 1}${topics.length > 1 ? " di " + topics.length : ""}`;
    view(ttl, `<div class="card"><div class="row"><span class="badge" id="ph">Preparazione</span><span class="spacer"></span>${uzTimerHTML("tm")}</div>
        <h2 style="margin:10px 0 6px">${esc(t.t)}</h2><p class="theory" style="margin:0;font-size:1.1rem"><b>${esc(t.q)}</b></p>
        <ul class="theory">${UZ_TALK_PTS.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
      <div class="card" id="notes"><span class="tag">APPUNTI</span><textarea class="answer" rows="4" placeholder="Parole chiave, struttura…"></textarea>
        <details style="margin-top:10px"><summary class="tag" style="cursor:pointer">Espressioni utili</summary>${UZ_TALK_RM.map(([h, l]) => `<p style="margin:10px 0 4px"><b>${esc(h)}</b></p>${l.map(x => `<div class="vocab"><span>${esc(x)}</span></div>`).join("")}`).join("")}</details>
        <div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn" id="go">${ic("mic")} Inizia a parlare ora</button></div></div>
      <div class="card" id="talk" hidden><div class="row"><span class="tag">TRASCRIZIONE</span><span class="spacer"></span><button class="btn ghost sm" id="mic">${ic("mic")} Parla</button></div>
        <textarea class="answer" id="tr" rows="7" placeholder="Il testo appare qui mentre parli. Se il riconoscimento vocale non funziona, puoi scriverlo."></textarea><small class="muted" id="mhint"></small>
        <div class="row" style="margin-top:12px"><span class="tag" id="wc"></span><span class="spacer"></span><button class="btn soft" id="end">Ho finito</button></div></div>`, uzCrumb);
    const finish = async () => {
      if (phase !== "talk") return; phase = "done";
      if (stopTimer) stopTimer(); if (dk && dk.active) dk.stop();
      const url = rec ? await rec.stop() : "";
      out[k] = { text: ($("tr")?.value || "").trim(), url };
      run(k + 1);
    };
    const talk = async () => {
      if (phase !== "prep") return; phase = "talk";
      if (stopTimer) stopTimer();
      $("ph").textContent = "Registrazione"; $("ph").classList.add("ok"); $("go").remove(); $("talk").hidden = false;
      dk = dictate($("mic"), $("tr"), { label: "Parla", hint: "mhint", onText: v => { $("wc").textContent = uzWords(v) + " parole"; } });
      cleanup.push(() => { if (dk.active) dk.stop(); });
      $("tr").oninput = e => { $("wc").textContent = uzWords(e.target.value) + " parole"; };
      $("mic").click();
      rec = await uzRecorder();
      if (rec) cleanup.push(() => rec.stop());
      stopTimer = countdown($("tm"), 150, () => { toast("Tempo finito."); finish(); });
      $("end").onclick = finish;
    };
    stopTimer = countdown($("tm"), 180, talk);
    $("go").onclick = talk;
  };
}
async function uzTalkEval(topics, out, onDone, single) {
  if (!out.some(o => o && uzWords(o.text) >= 10)) {
    view("Valutazione", `<div class="card">${ic("info")}<p>Non ho ricevuto abbastanza testo da valutare. Controlla che il microfono sia consentito (o scrivi la trascrizione) e riprova.</p><div class="row"><button class="btn" data-go="unibz/monologo">Riprova</button><button class="btn ghost" data-go="unibz">Torna</button></div></div>`, uzCrumb);
    return;
  }
  if (!S.gkey) return keySetup();
  loading("Valutazione orale", "Valuto i monologhi con i criteri B2");
  let r;
  try {
    r = await gemini(`Deutschprüfung B2 der Freien Universität Bozen (unibz), Modul III: ${topics.length} Monolog(e), je 3 Minuten Vorbereitung und 2,5 Minuten Sprechzeit. Erwartet (B2): sich klar und detailliert zu einem aktuellen Thema äußern, Vor- und Nachteile nennen, Meinung begründen.
${topics.map((t, i) => `Monolog ${i + 1}: Thema „${t.t}“ – Frage: ${t.q}
Transkript (automatische Spracherkennung, Zeichensetzung und Groß-/Kleinschreibung ignorieren; ${uzWords(out[i]?.text)} Wörter in 2,5 Minuten):
"""${out[i]?.text || "(nichts gesagt)"}"""`).join("\n\n")}

Bewerte jeden Monolog streng, aber fair, je 0–5 Punkte: "Aufgabenerfüllung" (Thema, Vor- und Nachteile, Beispiel, begründete Meinung), "Kohärenz" (Aufbau, Konnektoren), "Wortschatz" (Spektrum, Präzision), "Strukturen" (Korrektheit und Vielfalt der Grammatik), "Flüssigkeit" (Umfang und Redefluss, aus Wortzahl und Transkript geschätzt: unter 150 Wörter ist zu wenig, 250–350 ist gut). Aussprache kann nicht bewertet werden.
Für jeden Monolog: "prozent" 0–100 (60 = bestanden), "staerken" und "verbessern" (je 2–3 Punkte auf Italienisch, konkret mit Beispielen aus dem Transkript), "fehler" (bis zu 5 wichtigste Sprachfehler: {"original": "...", "korrektur": "...", "erklaerung": "Italienisch"}), "musterloesung" (Mustermonolog auf Deutsch, B2+, ca. 280 Wörter, der Beas Ideen übernimmt).
JSON: {"monologe": [{"punkte": {"Aufgabenerfüllung": 0, "Kohärenz": 0, "Wortschatz": 0, "Strukturen": 0, "Flüssigkeit": 0}, "prozent": 0, "staerken": [""], "verbessern": [""], "fehler": [{"original": "", "korrektur": "", "erklaerung": ""}], "musterloesung": ""}]}`, UZ_SYS, true, true, 0.3);
  } catch (e) { return aiError("Valutazione orale", e, () => uzTalkEval(topics, out, onDone, single)); }
  const ms = arr(r.monologe).slice(0, topics.length);
  ms.forEach(x => { x.prozent = Math.max(0, Math.min(100, Math.round(+x.prozent || 0))); x.punkte = Object.fromEntries(Object.entries(x.punkte || {}).map(([k, v]) => [k, Math.max(0, Math.min(5, Math.round(+v || 0)))])); });
  const pct = ms.length ? Math.round(ms.reduce((s, x) => s + x.prozent, 0) / ms.length) : 0;
  ms.forEach(x => arr(x.fehler).slice(0, 3).forEach(f => f && f.original && S.errors.unshift({ d: today(), you: f.original, fix: "**" + f.korrektur + "** – " + (f.erklaerung || "") })));
  S.errors = S.errors.slice(0, 200); save(); addXP(Math.round(pct / 5));
  view("Valutazione orale", `<div class="card result"><div class="big-num">${pct}%</div><p class="muted">${single ? "Monologo" : "Modulo III"} · stima dell'IA (la pronuncia non è valutata)</p></div>
    ${ms.map((x, i) => `<div class="sec"><h3>Monologo ${i + 1}: ${esc(topics[i].t)} · ${x.prozent}%</h3></div>
      ${out[i]?.url ? `<div class="card"><span class="tag">LA TUA REGISTRAZIONE</span><audio controls src="${out[i].url}" style="width:100%;margin-top:8px"></audio></div>` : ""}
      ${critCard(x.punkte)}
      <div class="cols"><div class="card c6"><h3>Punti di forza</h3><ul class="theory">${arr(x.staerken).map(s => `<li>${esc(s)}</li>`).join("")}</ul></div><div class="card c6"><h3>Da migliorare</h3><ul class="theory">${arr(x.verbessern).map(s => `<li>${esc(s)}</li>`).join("")}</ul></div></div>
      ${arr(x.fehler).length ? `<div class="card"><h3>Errori principali</h3>${arr(x.fehler).map(f => `<div class="vocab"><div><s class="muted">${esc(f.original)}</s> → <b>${esc(f.korrektur)}</b><br><small class="muted">${esc(f.erklaerung || "")}</small></div></div>`).join("")}</div>` : ""}
      <details class="card"><summary class="tag" style="cursor:pointer">La tua trascrizione</summary><p class="reading">${esc(out[i]?.text || "")}</p></details>
      <div class="card"><div class="row"><h3 style="margin:0">Monologo modello</h3><span class="spacer"></span>${sayBtn(x.musterloesung || "")}</div><p class="reading">${esc(x.musterloesung || "")}</p></div>`).join("")}
    <button class="btn lg" id="cont">Continua ${ic("right")}</button>`, uzCrumb);
  $("cont").onclick = () => onDone(pct);
}
