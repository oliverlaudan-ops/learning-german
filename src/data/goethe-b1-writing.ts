export type WritingTask = {
  title: string
  situation: string
  quote?: string
  points: readonly string[]
  words: number
  minutes: number
  example: string
  compare: string
}

export const writingTasks: readonly WritingTask[] = [
  {
    title: 'Persönliche E-Mail',
    situation: 'Du warst am Wochenende in einem Reparaturcafé. Dein Freund Alex wollte mitkommen, hatte aber keine Zeit. Schreibe ihm eine E-Mail.',
    points: [
      'Erzähle, was du mitgebracht hast und was dort passiert ist.',
      'Erkläre, was dir am Reparaturcafé besonders gefallen hat und warum.',
      'Schlage einen gemeinsamen Besuch vor.',
    ],
    words: 80, minutes: 20,
    example: `Hallo Alex,

am Samstag war ich im Reparaturcafé. Ich hatte meine alte Tischlampe dabei, weil sie nicht mehr anging. Eine Frau zeigte mir, wie ich den kaputten Schalter austauschen kann. Nach einer halben Stunde funktionierte die Lampe wieder!

Besonders gut fand ich, dass ich selbst mithelfen durfte. So habe ich etwas gelernt und muss keine neue Lampe kaufen.

Hast du nächsten Samstag um zehn Uhr Zeit? Dann können wir zusammen hingehen. Bring doch deinen kaputten Wasserkocher mit!

Liebe Grüße
Sam`,
    compare: 'Markiere in deinem Text: Was wurde repariert? Warum hat dir der Besuch gefallen? Ist dein Vorschlag konkret genug, damit Alex antworten kann?',
  },
  {
    title: 'Beitrag im Online-Forum',
    situation: 'Im Stadtforum geht es um die Frage: Soll die Innenstadt sonntags autofrei sein? Du liest diesen Beitrag:',
    quote: 'Ohne Autos wäre es in der Innenstadt am Sonntag viel ruhiger. Aber nicht alle können zu Fuß gehen oder mit dem Rad fahren. Für manche Menschen würde der Besuch schwieriger.',
    points: ['Schreibe deine Meinung. Begründe sie und mach sie mit einem Beispiel verständlich.'],
    words: 80, minutes: 25,
    example: `Ich finde einen autofreien Sonntag in der Innenstadt sinnvoll. Wenn weniger Autos unterwegs sind, können Kinder sicherer unterwegs sein und man kann draußen sitzen, ohne ständig Verkehr zu hören.

Allerdings braucht man gute Alternativen. Meine Nachbarin kann zum Beispiel nicht weit laufen. Wenn die Busse auch sonntags häufig fahren und an zentralen Plätzen halten, kann sie trotzdem in die Stadt kommen.

Deshalb würde ich erst einen autofreien Sonntag im Monat ausprobieren. Danach kann die Stadt die Besucher fragen, was gut funktioniert hat.`,
    compare: 'Unterstreiche deine Meinung und eine Begründung. Zeigt dein Beispiel, warum du so denkst? Eine andere Meinung ist natürlich genauso möglich.',
  },
  {
    title: 'Formelle E-Mail',
    situation: 'Herr Yilmaz von der Stadtbibliothek hat dir am Donnerstag einen Termin für eine Einführung in die Bibliothek angeboten. Du kannst nicht kommen. Schreibe ihm eine kurze E-Mail.',
    points: ['Entschuldige dich höflich und erkläre, warum du nicht kommen kannst.', 'Denk an eine passende Anrede und einen Gruß.'],
    words: 40, minutes: 15,
    example: `Sehr geehrter Herr Yilmaz,

vielen Dank für Ihre Einladung zur Einführung. Leider kann ich am Donnerstag nicht kommen, weil ich an diesem Nachmittag arbeiten muss. Bitte entschuldigen Sie das. Wäre ein Termin in der nächsten Woche möglich?

Mit freundlichen Grüßen
Sam Berger`,
    compare: 'Prüfe, ob die Entschuldigung und der Grund klar sind. Passen Anrede, „Sie/Ihre“ und Gruß zu einer formellen E-Mail?',
  },
]

const writingTasksSet2: readonly WritingTask[] = [
  {
    title: 'Persönliche E-Mail',
    situation: 'Du hast bei einem Kleidertausch im Jugendzentrum mitgemacht. Deine Freundin Mina kennt die Veranstaltung noch nicht. Schreibe ihr eine E-Mail.',
    points: [
      'Erzähle, wie der Tausch organisiert war.',
      'Beschreibe, was du dort gefunden hast und warum es dir gefällt.',
      'Schlage vor, wann ihr gemeinsam zum nächsten Tausch gehen könnt.',
    ],
    words: 80, minutes: 20,
    example: `Hallo Mina,

gestern war ich beim Kleidertausch im Jugendzentrum. Am Eingang hat eine Frau meine mitgebrachten Sachen gezählt. Für jedes Kleidungsstück bekam ich eine Karte. Mit diesen Karten konnte ich an den Tischen andere Sachen aussuchen.

Ich habe eine blaue Regenjacke gefunden. Sie ist leicht und passt in meinen Rucksack. Das ist praktisch, weil ich jeden Tag mit dem Fahrrad fahre.

Der nächste Tausch findet am ersten Samstag im Mai statt. Wollen wir uns um elf Uhr vor dem Jugendzentrum treffen?

Liebe Grüße
Nora`,
    compare: 'Prüfe, ob Mina nach deiner E-Mail versteht, wie der Tausch abläuft. Findet sie einen konkreten Treffpunkt oder eine Uhrzeit?',
  },
  {
    title: 'Beitrag im Online-Forum',
    situation: 'Im Forum deines Deutschkurses wird diskutiert: Sollen Erwachsene im Kurs Hausaufgaben bekommen? Du liest diesen Beitrag:',
    quote: 'Hausaufgaben helfen mir, den Stoff zu wiederholen. Aber abends habe ich nach der Arbeit oft keine Zeit mehr. Im Kurs selbst lerne ich besser, weil ich Fragen stellen kann.',
    points: ['Schreibe deine Meinung. Begründe sie und mach sie mit einem Beispiel verständlich.'],
    words: 80, minutes: 25,
    example: `Meiner Meinung nach sind kurze Hausaufgaben sinnvoll, aber sie sollten freiwillig sein. Viele Erwachsene haben nach der Arbeit oder mit kleinen Kindern wenig Zeit. Wer mehr üben möchte, sollte trotzdem eine Aufgabe bekommen.

In meinem letzten Kurs konnten wir zum Beispiel zu Hause eine kurze Nachricht schreiben. Die Lehrerin hat in der nächsten Stunde zwei typische Fehler erklärt. Davon hatten auch alle etwas, die keine Nachricht geschrieben hatten.

Deshalb würde ich nach jeder Stunde eine kleine Aufgabe anbieten. Länger als zehn Minuten sollte sie nicht dauern.`,
    compare: 'Kann man deine Meinung sofort erkennen? Prüfe, ob dein Beispiel deine Begründung erklärt, statt sie nur zu wiederholen.',
  },
  {
    title: 'Formelle E-Mail',
    situation: 'Frau Scholz vom Bürgerzentrum erwartet dich am Dienstag zum Einführungsgespräch für einen Fotokurs. Du kannst erst am nächsten Tag kommen. Schreibe Frau Scholz eine kurze E-Mail.',
    points: ['Entschuldige dich höflich und nenne den Grund für die Änderung.', 'Frage, ob ein Termin am Mittwoch möglich ist. Denk an Anrede und Gruß.'],
    words: 40, minutes: 15,
    example: `Sehr geehrte Frau Scholz,

bitte entschuldigen Sie, dass ich am Dienstag nicht zum Einführungsgespräch kommen kann. Ich muss an diesem Tag länger arbeiten. Wäre am Mittwoch nach 16 Uhr ein Termin möglich? Vielen Dank für Ihre Rückmeldung.

Mit freundlichen Grüßen
Nora Klein`,
    compare: 'Prüfe, ob Frau Scholz aus deiner Nachricht den neuen Tag und deinen Grund versteht. Sind Anrede und Schluss höflich und formell?',
  },
]

const writingTasksSet3: readonly WritingTask[] = [
  {
    title: 'Persönliche E-Mail',
    situation: 'Du bist vor Kurzem umgezogen. Dein Freund Tom konnte dir nicht helfen. Schreibe ihm eine E-Mail.',
    points: [
      'Berichte, wie der Umzug war.',
      'Beschreibe, was dir an der neuen Wohnung gefällt und warum.',
      'Lade Tom ein und schlage einen Termin vor.',
    ],
    words: 80, minutes: 20,
    example: `Hallo Tom,

am Samstag bin ich endlich umgezogen. Meine Schwester und zwei Kollegen haben mir geholfen. Es war anstrengend, weil der Aufzug kaputt war und wir alles tragen mussten.

Die neue Wohnung gefällt mir sehr. Besonders schön ist der kleine Balkon, denn dort kann ich morgens in der Sonne frühstücken. Außerdem ist der Supermarkt gleich um die Ecke.

Möchtest du mich nächsten Freitag um 19 Uhr besuchen? Ich koche uns etwas.

Viele Grüße
Alex`,
    compare: 'Hast du zu allen drei Punkten etwas geschrieben? Stehen Sätze über die Vergangenheit im Perfekt oder Präteritum?',
  },
  {
    title: 'Beitrag im Online-Forum',
    situation: 'Im Forum geht es um die Frage: Sollen Kinder unter zwölf Jahren ein eigenes Smartphone haben? Du liest diesen Beitrag:',
    quote: 'Meine Tochter ist zehn und geht allein zur Schule. Mit einem Smartphone kann ich sie erreichen. Ich habe aber Angst, dass sie dann den ganzen Tag darauf schaut.',
    points: [
      'Schreibe deine Meinung. Begründe sie und mach sie mit einem Beispiel verständlich.',
    ],
    words: 80, minutes: 25,
    example: `Ich denke, Kinder unter zwölf brauchen noch kein eigenes Smartphone. Viele können nicht selbst aufhören und schlafen dann zu wenig. Außerdem sehen sie vielleicht Dinge, die nicht für sie geeignet sind.

Natürlich wollen Eltern ihr Kind erreichen. Dafür reicht aber ein einfaches Handy. Mein Neffe hat zum Beispiel eines, mit dem er nur telefonieren kann. Am Nachmittag spielt er deshalb oft draußen.

Meiner Meinung nach sollte man lieber warten und den Umgang mit dem Internet gemeinsam üben.`,
    compare: 'Ist deine Meinung schon im ersten Satz klar? Verwendest du „weil“, „denn“ oder „deshalb“ für die Begründung?',
  },
  {
    title: 'Formelle E-Mail',
    situation: 'Du besuchst einen Deutschkurs bei Frau Wagner. Nächste Woche kannst du einmal nicht teilnehmen. Schreibe Frau Wagner eine kurze E-Mail.',
    points: [
      'Entschuldige dich höflich und nenne den Grund.',
      'Frage nach dem Material und den Hausaufgaben. Denk an Anrede und Gruß.',
    ],
    words: 40, minutes: 15,
    example: `Sehr geehrte Frau Wagner,

leider kann ich nächsten Dienstag nicht zum Kurs kommen, weil ich einen Termin beim Amt habe. Bitte entschuldigen Sie das. Könnten Sie mir das Material und die Hausaufgaben per E-Mail schicken?

Mit freundlichen Grüßen
Sam Berger`,
    compare: 'Sind Grund und Bitte klar? Bleibst du durchgehend beim „Sie“?',
  },
]

const writingTasksSet4: readonly WritingTask[] = [
  {
    title: 'Persönliche E-Mail',
    situation: 'Du hast eine neue Arbeit begonnen. Deine Freundin Lara möchte wissen, wie es läuft. Schreibe ihr eine E-Mail.',
    points: [
      'Beschreibe deinen ersten Arbeitstag.',
      'Erzähle, was dir gut oder nicht so gut gefällt, und warum.',
      'Schlage ein Treffen vor.',
    ],
    words: 80, minutes: 20,
    example: `Liebe Lara,

am Montag hatte ich meinen ersten Tag im Hotel. Zuerst hat mir eine Kollegin das ganze Haus gezeigt. Danach durfte ich schon an der Rezeption mithelfen.

Das Team ist sehr nett, und ich kann jeden Tag Deutsch sprechen. Nicht so gut finde ich die Arbeitszeiten, weil ich manchmal am Wochenende arbeiten muss.

Hast du am Mittwochabend Zeit? Wir könnten uns um 18 Uhr am Bahnhof treffen und etwas essen gehen.

Liebe Grüße
Maria`,
    compare: 'Erfährt Lara etwas über den ersten Tag, deine Meinung und das Treffen? Steht das Verb an der richtigen Stelle?',
  },
  {
    title: 'Beitrag im Online-Forum',
    situation: 'Im Forum wird gefragt: Ist es besser, in der Stadt oder auf dem Land zu leben? Du liest diesen Beitrag:',
    quote: 'Seit ich auf dem Land wohne, schlafe ich viel besser. Nur ohne Auto geht hier fast nichts.',
    points: [
      'Schreibe deine Meinung. Begründe sie und mach sie mit einem Beispiel verständlich.',
    ],
    words: 80, minutes: 25,
    example: `Für mich ist das Leben in der Stadt besser. Dort erreicht man vieles zu Fuß oder mit dem Bus, und man braucht kein Auto. Es gibt auch mehr Arbeit und mehr Kurse.

Ich verstehe, dass viele die Ruhe auf dem Land lieben. Meine Tante wohnt in einem Dorf und hat einen großen Garten. Aber für jeden Arztbesuch muss sie eine halbe Stunde fahren.

Deshalb möchte ich in der Stadt bleiben, am liebsten in der Nähe eines Parks.`,
    compare: 'Nennst du eine Meinung, einen Grund und ein Beispiel? Gehst du auf den Beitrag ein?',
  },
  {
    title: 'Formelle E-Mail',
    situation: 'Du hast bei Herrn Becker von der Hausverwaltung eine Wohnung. Seit gestern funktioniert deine Heizung nicht. Schreibe Herrn Becker eine kurze E-Mail.',
    points: [
      'Beschreibe höflich das Problem.',
      'Bitte um einen Termin und sage, wann du zu Hause bist. Denk an Anrede und Gruß.',
    ],
    words: 40, minutes: 15,
    example: `Sehr geehrter Herr Becker,

seit gestern funktioniert die Heizung in meiner Wohnung nicht, und es ist sehr kalt. Könnten Sie bitte schnell einen Handwerker schicken? Ich bin morgen ab 14 Uhr zu Hause.

Mit freundlichen Grüßen
Nora Klein`,
    compare: 'Versteht Herr Becker das Problem und wann jemand kommen kann? Ist der Ton höflich?',
  },
]

export type WritingSet = {
  id: string
  label: string
  tasks: readonly WritingTask[]
}

export const writingSets: readonly [WritingSet, ...WritingSet[]] = [
  { id: 'set-1', label: 'Übungssatz 1', tasks: writingTasks },
  { id: 'set-2', label: 'Übungssatz 2', tasks: writingTasksSet2 },
  { id: 'set-3', label: 'Übungssatz 3', tasks: writingTasksSet3 },
  { id: 'set-4', label: 'Übungssatz 4', tasks: writingTasksSet4 },
]

export const writingChecklist = [
  ['Aufgabe erfüllt', 'Ich habe zu allen geforderten Punkten etwas geschrieben und die richtige Textsorte gewählt.'],
  ['Zusammenhang', 'Meine Gedanken haben eine klare Reihenfolge. Wörter wie „weil“, „deshalb“ oder „trotzdem“ verbinden passende Sätze.'],
  ['Wortschatz', 'Meine Wörter passen zum Thema und zur Person. Wenn mir ein Wort fehlt, umschreibe ich es.'],
  ['Strukturen', 'Ich habe Satzstellung, Verbformen und Großschreibung geprüft. Der Text bleibt auch mit kleinen Fehlern verständlich.'],
] as const

export function countWritingWords(text: string): number {
  return (text.normalize('NFC').match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) ?? []).length
}
