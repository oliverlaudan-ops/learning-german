/** Independently authored B1-oriented practice, not official examination material. */
export const speakingSets = [
  { title: 'Freizeit und Sport', plan: 'Ihr möchtet mit eurem Deutschkurs einen Ausflug organisieren.',
    points: ['Wohin und wann?', 'Anreise und Kosten?', 'Essen und Getränke?', 'Wer übernimmt welche Aufgabe?'],
    topic: 'Sollten alle Menschen regelmäßig Sport treiben?', experience: 'Welchen Sport machst du? Was hast du schon ausprobiert?',
    country: 'Welche Rolle spielt Sport in deinem Herkunftsland?',
    question: 'Wie kann man Menschen motivieren, die wenig Zeit für Sport haben?' },
  { title: 'Lernen und Alltag', plan: 'Ihr möchtet gemeinsam eine Lerngruppe für die Deutschprüfung organisieren.',
    points: ['Wann und wo treffen?', 'Welche Prüfungsteile üben?', 'Welche Materialien mitbringen?', 'Wie verteilt ihr die Aufgaben?'],
    topic: 'Ist es besser, allein oder in einer Gruppe zu lernen?', experience: 'Wie lernst du am liebsten? Erzähle von einer konkreten Situation.',
    country: 'Wie lernen Menschen in deinem Herkunftsland für Prüfungen?',
    question: 'Was kann man tun, wenn die Gruppe unterschiedlich schnell lernt?' },
  { title: 'Nachbarschaft und Umwelt', plan: 'Ihr möchtet mit euren Nachbarn einen Flohmarkt im Hof organisieren.',
    points: ['Termin und Ort?', 'Wer darf mitmachen?', 'Wie informiert ihr die Nachbarn?', 'Was passiert bei Regen?'],
    topic: 'Sollte man häufiger gebrauchte Dinge kaufen?', experience: 'Hast du schon etwas gebraucht gekauft oder verkauft?',
    country: 'Wo kaufen Menschen in deinem Herkunftsland gebrauchte Dinge?',
    question: 'Bei welchen Dingen würdest du lieber ein neues Produkt kaufen und warum?' },
] as const

export const speakingParts = [
  { title: 'Teil 1 · Gemeinsam etwas planen', guidance: 'Übe mit einer Partnerperson. Allein kannst du beide Rollen abwechselnd sprechen. Macht Vorschläge, reagiert aufeinander und vereinbart am Ende einen konkreten Plan.',
    phrases: ['Wie wäre es, wenn wir …?', 'Das finde ich gut, weil …', 'Ich würde lieber …, denn …', 'Dann einigen wir uns auf …'],
    checks: ['Ich habe Vorschläge gemacht und begründet.', 'Ich habe auf meine Partnerperson reagiert.', 'Wir haben konkrete Absprachen getroffen.'] },
  { title: 'Teil 2 · Ein Thema präsentieren', guidance: 'Halte eine kurze, zusammenhängende Präsentation: Einleitung, persönliche Erfahrung, Situation im Herkunftsland, Vor- und Nachteile mit Beispielen, eigene Meinung und Abschluss. Orientiere dich beim Üben an etwa drei Minuten.',
    phrases: ['Ich möchte über das Thema … sprechen.', 'Aus eigener Erfahrung kann ich sagen, dass …', 'Ein Vorteil ist … Andererseits …', 'Meiner Meinung nach … Vielen Dank fürs Zuhören.'],
    checks: ['Ich habe das Thema und meine Erfahrung vorgestellt.', 'Ich habe über mein Herkunftsland gesprochen.', 'Ich habe Vor- und Nachteile, Beispiele und meine Meinung genannt.'] },
  { title: 'Teil 3 · Feedback geben und Fragen stellen', guidance: 'Nach der Präsentation: Gib deiner Partnerperson eine kurze Rückmeldung und stelle eine passende Frage. Beantworte anschließend eine Rückfrage zu deinem eigenen Vortrag. Allein kannst du eine mögliche Partnerpräsentation zu diesem Thema annehmen.',
    phrases: ['Deine Präsentation fand ich interessant, besonders …', 'Ich habe noch eine Frage: …?', 'Danke für die Frage. Ich denke, dass …', 'Könntest du die Frage bitte wiederholen?'],
    checks: ['Ich habe konkretes Feedback gegeben.', 'Ich habe eine passende Frage gestellt.', 'Ich habe eine Rückfrage verständlich beantwortet.'] },
] as const


/** New topics and cues used only in the partner rehearsal. */
export const speakingPartnerSets = [
  {
    planCue: 'Sag nach dem ersten Vorschlag: „Die Fahrt darf für mich höchstens 10 Euro kosten. Finden wir eine günstigere Möglichkeit?“',
    alternative: {
      topic: 'Sind Freizeitangebote am Wochenende besser als unter der Woche?',
      experience: 'Wann hast du zuletzt etwas in deiner Freizeit unternommen?',
      country: 'Wann treffen sich Menschen in deinem Herkunftsland für gemeinsame Freizeitaktivitäten?',
      question: 'Was würdest du jemandem empfehlen, der am Wochenende arbeiten muss?',
    },
  },
  {
    planCue: 'Sag nach dem ersten Vorschlag: „Samstag geht bei mir doch nicht. Können wir einen anderen Termin finden?“',
    alternative: {
      topic: 'Sollte man Fremdsprachen auch mit Lern-Apps üben?',
      experience: 'Hast du schon einmal mit einer App oder einer Website gelernt?',
      country: 'Welche Möglichkeiten zum Sprachenlernen nutzen Menschen in deinem Herkunftsland?',
      question: 'Was kann eine Lerngruppe besser als eine App?',
    },
  },
  {
    planCue: 'Sag nach dem ersten Vorschlag: „Für Sonntag ist Regen angekündigt. Wo könnten wir den Flohmarkt dann machen?“',
    alternative: {
      topic: 'Sollten Nachbarn häufiger Dinge miteinander teilen?',
      experience: 'Hast du schon einmal etwas ausgeliehen oder an jemanden verliehen?',
      country: 'Wie helfen sich Nachbarn in deinem Herkunftsland?',
      question: 'Welche Regeln würdest du vereinbaren, wenn Nachbarn Werkzeuge teilen?',
    },
  },
] as const
