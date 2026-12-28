/** Independently authored Goethe-B1-oriented reading practice, not official material. */
export type ExamText = { id: string; title: string; body: string }
export type Evidence = { textId: string; quote: string }
export type ExamQuestion = {
  prompt: string
  options: readonly string[]
  correct: number
  explanation: string
  evidence: readonly Evidence[]
}
export type ExamPart = {
  title: string
  minutes: number
  instructions: string
  texts: readonly ExamText[]
  questions: readonly ExamQuestion[]
  matching?: true
}

export const tf = ['Richtig', 'Falsch'] as const
export const yesNo = ['Ja', 'Nein'] as const
export const ads = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', '0 – keine Anzeige'] as const
export function q(prompt: string, options: readonly string[], correct: number, explanation: string, ...evidence: Evidence[]): ExamQuestion {
  return { prompt, options, correct, explanation, evidence }
}
export const e = (textId: string, quote: string): Evidence => ({ textId, quote })

export const readingExamParts: readonly ExamPart[] = [
  {
    title: 'Ein Blogbeitrag', minutes: 10,
    instructions: 'Lies den Blogbeitrag. Entscheide, ob die Aussagen richtig oder falsch sind.',
    texts: [{ id: 'blog', title: 'Mein erster Abend in der Reparaturwerkstatt', body:
      'Seit Monaten stand mein kaputter Küchenmixer im Schrank. Ich wollte ihn eigentlich wegwerfen, aber meine Nachbarin erzählte mir von der offenen Reparaturwerkstatt im Viertel. Normalerweise trifft sich die Gruppe mittwochs. Weil diese Woche die Heizung im alten Raum ausgefallen war, fand das Treffen erst am Donnerstag statt. Der Treffpunkt blieb derselbe: das Bürgerhaus. Nur der Raum war diesmal im Erdgeschoss.\n\n' +
      'Als ich um halb sieben ankam, warteten schon fünf andere Leute. Ich dachte, ich müsste den Mixer einfach abgeben und später wieder abholen. Aber in der Werkstatt arbeitet man selbst mit: Eine Helferin erklärte mir, wie ich den Stecker prüfen und eine lose Stelle am Gehäuse finden konnte. Werkzeuge waren kostenlos, und ausgerechnet ein passendes Ersatzteil hatte die Werkstatt noch im Schrank. Kaufen musste ich nichts.\n\n' +
      'Zum Schluss durfte ich ausprobieren, ob der Mixer wieder lief. Er funktionierte, und ich nahm ihn noch am selben Abend mit. Nächstes Mal will ich meiner Schwester beim Reparieren ihrer Lampe helfen. Dafür muss ich bis spätestens Dienstag einen Platz reservieren, auch wenn das nächste Treffen erst am Mittwoch ist.' }],
    questions: [
      q('Die Gruppe traf sich in dieser Woche am gewohnten Wochentag.', tf, 1, 'Mittwoch ist der Normalfall; diesmal wurde das Treffen auf Donnerstag verschoben.', e('blog', 'fand das Treffen erst am Donnerstag statt')),
      q('Das Treffen war weiterhin im Bürgerhaus.', tf, 0, 'Nur der Raum im Gebäude änderte sich, nicht der Treffpunkt.', e('blog', 'Der Treffpunkt blieb derselbe: das Bürgerhaus.')),
      q('Bei ihrer Ankunft war die Autorin die erste Besucherin.', tf, 1, '„Schon“ bedeutet hier, dass die fünf anderen vorher angekommen waren.', e('blog', 'warteten schon fünf andere Leute')),
      q('Die Autorin war an der Reparatur beteiligt.', tf, 0, 'Sie hat nicht nur das Gerät abgegeben, sondern unter Anleitung selbst gearbeitet.', e('blog', 'Aber in der Werkstatt arbeitet man selbst mit')),
      q('Die Autorin musste für ein Ersatzteil bezahlen.', tf, 1, '„Noch“ zeigt, dass das Teil auf Vorrat war; die Autorin musste es nicht kaufen.', e('blog', 'ein passendes Ersatzteil hatte die Werkstatt noch im Schrank'), e('blog', 'Kaufen musste ich nichts.')),
      q('Für das nächste Treffen ist eine Reservierung am Mittwoch zu spät.', tf, 0, '„Spätestens“ nennt die letzte Möglichkeit; der Prüfungstrick sind die zwei verschiedenen Tage.', e('blog', 'bis spätestens Dienstag einen Platz reservieren'), e('blog', 'das nächste Treffen erst am Mittwoch ist')),
    ],
  },
  {
    title: 'Zwei Zeitungsartikel', minutes: 20,
    instructions: 'Lies beide Zeitungsartikel. Wähle für jede Frage die passende Antwort.',
    texts: [
      { id: 'bus', title: 'Ein Bus, der Bücher aufs Land bringt', body:
        'In der Region Lindenau fährt seit dem Frühjahr ein Bücherbus. Das Angebot richtet sich vor allem an kleine Orte ohne eigene Bibliothek. Der Bus hält an jeder Station dreißig Minuten. Wer sich einmal kostenlos anmeldet, kann dann Medien ausleihen und bei jedem Halt des Busses zurückgeben, auch in einem anderen Dorf.\n\n' +
        'Das Team hatte ursprünglich vor, nur Kinderbücher mitzunehmen. Schon in den ersten Wochen fragten jedoch viele Erwachsene nach Romanen und Ratgebern. Deshalb hat das Team zusätzliche Regale eingebaut. Ein Internetzugang ist für die Ausleihe nicht nötig. Wer ein bestimmtes Buch sucht, kann den Wunsch beim nächsten Halt persönlich nennen; das Team bringt das Buch beim folgenden Besuch mit, wenn es verfügbar ist.' },
      { id: 'heat', title: 'Schatten für Haltestellen', body:
        'An vier Haltestellen in Neustadt testet die Stadt in diesem Sommer mobile Schattenwände. Die Wände sollen den Menschen helfen, die bei großer Hitze lange auf einen Bus warten. Zuerst hatte die Verwaltung vor, Bäume zu pflanzen. An den ausgewählten Stellen liegen aber Leitungen unter dem Gehweg. Deshalb entschied man sich für bewegliche Wände mit Pflanzenkübeln.\n\n' +
        'Bis Ende August misst ein Team, wie warm es unter und neben den Wänden ist. Die Stadt fragt auch Fahrgäste, wo sie sich beim Warten am liebsten aufhalten. Erst nach dieser Auswertung entscheidet der Stadtrat, ob weitere Haltestellen solche Wände bekommen. Einen neuen Fahrplan gibt es wegen des Projekts nicht.' },
    ],
    questions: [
      q('Das Angebot soll vor allem …', ['Dörfer mit einer Bibliothek entlasten.', 'kleine Orte ohne Bibliothek versorgen.', 'Bücher aus der Stadt verkaufen.'], 1, 'Das Wort „ohne“ unterscheidet den Zweck von der ersten Option.', e('bus', 'kleine Orte ohne eigene Bibliothek')),
      q('Ausgeliehene Medien darf man …', ['nur am ursprünglichen Ort zurückgeben.', 'nur über das Internet verlängern.', 'auch an einer anderen Station zurückgeben.'], 2, 'Eine Station im anderen Dorf ist genauso möglich.', e('bus', 'bei jedem Halt des Busses zurückgeben, auch in einem anderen Dorf')),
      q('Warum wurden zusätzliche Regale eingebaut?', ['Auch Erwachsene wollten passende Bücher finden.', 'Kinderbücher waren nicht gefragt.', 'Die Anmeldung sollte einfacher werden.'], 0, 'Kinderbücher blieben Teil des Angebots; dazu kamen Bücher für Erwachsene.', e('bus', 'viele Erwachsene nach Romanen und Ratgebern. Deshalb hat das Team zusätzliche Regale eingebaut.')),
      q('Was soll der Versuch in Neustadt verbessern?', ['Die Zahl der Fahrten pro Stunde.', 'Die Wartebedingungen bei großer Hitze.', 'Die Orientierung in der Innenstadt.'], 1, 'Es geht um Schatten beim Warten, nicht um häufigere Busse.', e('heat', 'die bei großer Hitze lange auf einen Bus warten')),
      q('Warum wurden an diesen Stellen keine Bäume gepflanzt?', ['Die Fahrgäste lehnten Bäume ab.', 'Bäume waren nur für den Winter geplant.', 'Unter dem Gehweg verlaufen Leitungen.'], 2, 'Der Text nennt einen praktischen Grund, keine Entscheidung der Fahrgäste.', e('heat', 'An den ausgewählten Stellen liegen aber Leitungen unter dem Gehweg.')),
      q('Wann wird über weitere Wände entschieden?', ['Erst wenn der Versuch ausgewertet ist.', 'Schon vor der Befragung der Fahrgäste.', 'Sobald sich der Fahrplan ändert.'], 0, '„Erst nach“ grenzt den Zeitpunkt ein; der Fahrplan hat damit nichts zu tun.', e('heat', 'Erst nach dieser Auswertung entscheidet der Stadtrat')),
    ],
  },
  {
    title: 'Passende Anzeigen finden', minutes: 10,
    instructions: 'Ordne jeder Situation die passende Anzeige zu. Jede Anzeige passt höchstens einmal. Für genau eine Situation gibt es kein passendes Angebot: Wähle dort 0.',
    matching: true,
    texts: [
      { id: 'ad-a', title: 'A · Fahrrad-Samstag', body: 'Wir zeigen dir, wie du einen platten Reifen wechselst. Teilnahme: 12 Euro. Leihräder stehen nur für die Dauer des Kurses bereit und dürfen nicht mitgenommen werden.' },
      { id: 'ad-b', title: 'B · Filmabend am Fluss', body: 'Familienfilm am Samstag um 20 Uhr. Bei Regen findet die Vorstellung unter dem Dach der alten Markthalle statt. Keine Reservierung nötig.' },
      { id: 'ad-c', title: 'C · Zeichnen am Wasser', body: 'Erster Zeichenkurs für Erwachsene ohne Vorkenntnisse, Dienstag ab 18:30 Uhr. Material ist im Preis enthalten.' },
      { id: 'ad-d', title: 'D · Kurzwanderung nach Feierabend', body: 'Jeden Donnerstag um 18 Uhr gehen wir etwa eine Stunde spazieren. Die Strecke ist eben; Hunde können an der Leine mitkommen.' },
      { id: 'ad-e', title: 'E · Foto-Tour durch die Altstadt', body: 'Lerne am Sonntagvormittag, mit deinem Smartphone bessere Stadtfotos zu machen. Eine extra Kamera brauchst du nicht.' },
      { id: 'ad-f', title: 'F · Freie Plätze im Gemeinschaftsgarten', body: 'Wer mitmachen will, meldet sich spätestens am Mittwoch an. Eigene Gartengeräte sind nicht nötig. Wir treffen uns alle zwei Wochen am Sonntag.' },
      { id: 'ad-g', title: 'G · Kinder backen Brot', body: 'Kurs am Samstag für Kinder von acht bis zwölf Jahren. Eltern können am Schluss beim Probieren dabei sein. Anmeldung vorab erforderlich.' },
      { id: 'ad-h', title: 'H · Kochen nach der Arbeit', body: 'Mittwochabend, vegetarisch kochen für Anfängerinnen und Anfänger. Das gemeinsame Essen und alle Zutaten sind im Preis enthalten.' },
      { id: 'ad-i', title: 'I · Schwimmen im Verein', body: 'Sonntagvormittags Anfängerkurs für Erwachsene. Die Gruppe startet erst im Juli; bis dahin nehmen wir keine neuen Mitglieder auf.' },
      { id: 'ad-j', title: 'J · Leihfahrrad fürs Wochenende', body: 'Abholung am Freitag bis 19 Uhr, Rückgabe am Montagmorgen. Wenn du am Samstag startest, reserviere schon am Donnerstag.' },
    ],
    questions: [
      q('Nadia möchte mit ihrem Hund nach der Arbeit eine kurze, einfache Strecke gehen.', ads, 3, 'Nur D bietet eine kurze, ebene Strecke ausdrücklich mit Hund.', e('ad-d', 'Die Strecke ist eben; Hunde können an der Leine mitkommen.')),
      q('Jonas sucht für seine zehnjährige Tochter einen Backkurs am Wochenende.', ads, 6, 'Der Kochkurs H richtet sich nicht an Kinder und findet unter der Woche statt.', e('ad-g', 'Kurs am Samstag für Kinder von acht bis zwölf Jahren.')),
      q('Elena braucht für einen Ausflug am Samstag und Sonntag ein Fahrrad.', ads, 9, 'A bietet Räder nur während des Kurses an; bei J kann sie das Rad übers Wochenende behalten.', e('ad-j', 'Abholung am Freitag bis 19 Uhr, Rückgabe am Montagmorgen.'), e('ad-a', 'dürfen nicht mitgenommen werden')),
      q('Mehmet ist berufstätig und sucht abends einen Zeichenkurs für Erwachsene, bei dem er nichts mitbringen muss.', ads, 2, 'C vereint Abendtermin, den passenden Kurs und Material vor Ort.', e('ad-c', 'Dienstag ab 18:30 Uhr. Material ist im Preis enthalten.')),
      q('Paula will schon im Mai am Sonntagvormittag als Erwachsene mit einem Schwimmkurs beginnen.', ads, 10, 'I passt zu Person und Wochentag, beginnt jedoch erst im Juli. Keine andere Anzeige bietet einen Schwimmkurs.', e('ad-i', 'Die Gruppe startet erst im Juli')),
      q('Leon möchte am Abend lernen, wie man ohne Fleisch kocht. Er hat darin keine Erfahrung.', ads, 7, 'H erfüllt beide Wünsche: abends und ausdrücklich für Menschen ohne Erfahrung.', e('ad-h', 'Mittwochabend, vegetarisch kochen für Anfängerinnen und Anfänger.')),
      q('Sara möchte mit dem Handy fotografieren lernen. Sie hat nur am Sonntag Zeit.', ads, 4, 'E nennt Sonntagvormittag, Smartphone und keine zusätzliche Kamera.', e('ad-e', 'Lerne am Sonntagvormittag, mit deinem Smartphone bessere Stadtfotos zu machen.')),
    ],
  },
  {
    title: 'Meinungen unterscheiden', minutes: 15,
    instructions: 'In einem Stadtforum geht es darum, ob die Stadtbibliothek auch sonntags öffnen soll. Entscheide für jede Person: Ist sie dafür?',
    texts: [
      { id: 'op1', title: '20 · Mina', body: 'Samstags habe ich selten Zeit, weil ich im Laden arbeite. Bisher kann ich Bücher meistens nur online bestellen. Ein paar Stunden am Sonntag würden mir schon reichen. Ich wäre froh, wenn die Bibliothek das ausprobieren würde.' },
      { id: 'op2', title: '21 · Niko', body: 'Es fehlt heute schon Personal für Gruppen, die während der Woche kommen. Erst wenn die Unterstützung für diese Gruppen wieder funktioniert, können wir über neue Zeiten nachdenken. Im Moment halte ich die Öffnung am Sonntag für falsch.' },
      { id: 'op3', title: '22 · Amara', body: 'Bei uns zu Hause ist es sonntags laut, und ich kann mich schlecht konzentrieren. Ich brauche keine Beratung und könnte mich allein zurechtfinden. Wenn auch nur ein ruhiger Raum offen wäre, würde ich sonntags hingehen.' },
      { id: 'op4', title: '23 · Jens', body: 'Mehr Möglichkeiten zum Lesen für Familien sind eine gute Idee. Jedoch gibt es im Park schon einen offenen Bücherschrank. Den sollten wir besser nutzen. Die Bibliothek zusätzlich am Sonntag zu öffnen, überzeugt mich nicht.' },
      { id: 'op5', title: '24 · Esra', body: 'Es muss nicht gleich jeder Standort am Sonntag öffnen. Ein Versuch in der Hauptbibliothek wäre sinnvoll. Wenn niemand kommt, kann die Stadt das Angebot nach einigen Monaten wieder beenden.' },
      { id: 'op6', title: '25 · Fatou', body: 'Als Mitarbeiterin sehe ich, wie viel Arbeit hinter jedem Öffnungstag steckt. Bislang hat niemand gesagt, wer sonntags einspringen würde. Statt eines neuen Öffnungstags wünsche ich mir einen längeren Abendtermin unter der Woche.' },
      { id: 'op7', title: '26 · Udo', body: 'Der Samstag ist mir zum Lernen oft zu voll. Ein ruhiger Sonntag in der Bibliothek wäre für mich sehr nützlich. Damit es bezahlbar bleibt, könnte die Stadt zunächst nur den Lesesaal öffnen. Das würde ich unterstützen.' },
    ],
    questions: [
      q('Mina', yesNo, 0, 'Ein kurzer Test am Sonntag genügt ihr. Sie unterstützt die Idee.', e('op1', 'Ich wäre froh, wenn die Bibliothek das ausprobieren würde.')),
      q('Niko', yesNo, 1, 'Er schließt eine spätere Änderung nicht aus, lehnt sie aber jetzt ab.', e('op2', 'Im Moment halte ich die Öffnung am Sonntag für falsch.')),
      q('Amara', yesNo, 0, 'Ein offener Raum am Sonntag reicht ihr; Beratung ist keine Bedingung.', e('op3', 'Wenn auch nur ein ruhiger Raum offen wäre, würde ich sonntags hingehen.')),
      q('Jens', yesNo, 1, 'Das Lob gilt besseren Lesemöglichkeiten, nicht der Öffnung der Bibliothek.', e('op4', 'Die Bibliothek zusätzlich am Sonntag zu öffnen, überzeugt mich nicht.')),
      q('Esra', yesNo, 0, 'Sie möchte nicht alle Standorte öffnen, ist aber für einen Versuch.', e('op5', 'Ein Versuch in der Hauptbibliothek wäre sinnvoll.')),
      q('Fatou', yesNo, 1, '„Statt“ nennt ihren Gegenvorschlag: einen längeren Werktag.', e('op6', 'Statt eines neuen Öffnungstags wünsche ich mir einen längeren Abendtermin unter der Woche.')),
      q('Udo', yesNo, 0, 'Seine Zustimmung gilt einem begrenzten Sonntagsangebot.', e('op7', 'könnte die Stadt zunächst nur den Lesesaal öffnen. Das würde ich unterstützen.')),
    ],
  },
  {
    title: 'Regeln verstehen', minutes: 10,
    instructions: 'Lies die Benutzungsordnung und wähle für jede Frage die passende Antwort.',
    texts: [{ id: 'rules', title: 'Benutzungsordnung für den Proberaum im Stadtteilhaus', body:
      'Reservierung: Gruppen reservieren einen Termin über das Büro. Eine Bestätigung per E-Mail ist nötig. Eine telefonische Anfrage allein gilt noch nicht als Reservierung. Änderungen sind bis spätestens zwei Tage vorher möglich.\n\n' +
      'Zutritt: Der Schlüssel kann am gebuchten Tag erst fünfzehn Minuten vor Beginn der Probe abgeholt werden. Eine Person aus der Gruppe zeigt bei der Abholung einen Ausweis. Die anderen müssen sich nicht ausweisen.\n\n' +
      'Nutzung: Wasser in verschließbaren Flaschen ist im Proberaum erlaubt. Speisen und andere Getränke bleiben im Aufenthaltsraum. Lautsprecher aus dem Haus dürfen nur benutzt werden, wenn das Team sie vorher erklärt hat.\n\n' +
      'Ende der Probe: Fünf Minuten vor dem gebuchten Ende beginnt das Aufräumen. Der Schlüssel kommt nach der Probe in den beschrifteten Kasten am Ausgang, auch wenn das Büro noch geöffnet ist.' }],
    questions: [
      q('Was macht einen Termin verbindlich?', ['Der Anruf beim Büro.', 'Die Bestätigung per E-Mail.', 'Eine Änderung zwei Tage vorher.'], 1, 'Die telefonische Anfrage ist noch keine Reservierung. Entscheidend ist die Bestätigung.', e('rules', 'Eine Bestätigung per E-Mail ist nötig.')),
      q('Wann darf die Gruppe den Schlüssel frühestens abholen?', ['Eine Stunde vor Beginn.', 'Erst bei Beginn der Probe.', 'Eine Viertelstunde vor Beginn.'], 2, '„Erst“ begrenzt, wie früh die Abholung möglich ist; „fünfzehn Minuten“ ist eine Viertelstunde.', e('rules', 'erst fünfzehn Minuten vor Beginn der Probe')),
      q('Was darf in den Proberaum mitgenommen werden?', ['Wasser in einer Flasche, die man schließen kann.', 'Jedes Getränk, wenn es in einer Flasche ist.', 'Speisen, solange die Probe noch nicht begonnen hat.'], 0, 'Die Ausnahme gilt für Wasser, nicht für andere Getränke oder Speisen.', e('rules', 'Wasser in verschließbaren Flaschen ist im Proberaum erlaubt.')),
      q('Wohin gehört der Schlüssel nach der Probe?', ['Ins Büro, wenn es offen ist.', 'In einen Kasten am Ausgang.', 'In den Proberaum bis zum nächsten Termin.'], 1, '„Auch wenn“ sagt: Die Regel ändert sich bei offenem Büro nicht.', e('rules', 'in den beschrifteten Kasten am Ausgang, auch wenn das Büro noch geöffnet ist.')),
    ],
  },
]
