/** Second independently authored Goethe-B1-oriented reading set, not official material. */
import { ads, e, q, tf, yesNo, type ExamPart } from './goethe-b1-reading-exam'

export const readingExamParts2: readonly ExamPart[] = [
  {
    title: 'Ein Blogbeitrag', minutes: 10,
    instructions: 'Lies den Blogbeitrag. Entscheide, ob die Aussagen richtig oder falsch sind.',
    texts: [{ id: 'blog', title: 'Meine erste Woche mit dem Fahrrad zur Arbeit', body:
      'Seit Anfang März fahre ich mit dem Fahrrad zur Arbeit. Eigentlich wollte ich schon im Januar damit anfangen, aber damals war es mir zu kalt und zu dunkel. Mein Büro liegt acht Kilometer entfernt. Mit dem Bus brauche ich vierzig Minuten, weil ich einmal umsteigen muss.\n\n' +
      'Am ersten Tag bin ich viel zu früh losgefahren, denn ich hatte Angst, zu spät zu kommen. Nach nur dreißig Minuten stand ich vor der Tür. Der Eingang war noch abgeschlossen, und ich musste auf den Hausmeister warten. Am Mittwoch hat es stark geregnet. Deshalb habe ich ausnahmsweise wieder den Bus genommen. Am Donnerstag bin ich trotz Wind mit dem Rad gefahren.\n\n' +
      'Meine Kollegin Ines hat mir angeboten, mir am Freitag einen ruhigeren Weg durch den Park zu zeigen. Der Weg ist etwas länger, aber es fahren dort keine Autos. Ich fand ihn so angenehm, dass ich ihn jetzt jeden Tag nehme. Ein neues Fahrrad habe ich nicht gekauft. Mein altes reicht völlig, ich habe nur das Licht reparieren lassen.' }],
    questions: [
      q('Die Autorin hat im Januar begonnen, mit dem Rad zur Arbeit zu fahren.', tf, 1, '„Eigentlich wollte ich“ beschreibt nur den Plan. Begonnen hat sie erst im März.', e('blog', 'Seit Anfang März fahre ich mit dem Fahrrad zur Arbeit.')),
      q('Bei der Busfahrt muss die Autorin den Bus wechseln.', tf, 0, '„Umsteigen“ bedeutet, von einem Bus in einen anderen zu wechseln.', e('blog', 'weil ich einmal umsteigen muss')),
      q('Am ersten Tag war die Autorin vor der Zeit im Büro.', tf, 0, 'Sie hatte Angst, zu spät zu kommen, war aber so früh, dass die Tür noch zu war.', e('blog', 'Der Eingang war noch abgeschlossen')),
      q('Am Mittwoch ist die Autorin nicht mit dem Rad gefahren.', tf, 0, 'Wegen des Regens nahm sie den Bus.', e('blog', 'Deshalb habe ich ausnahmsweise wieder den Bus genommen.')),
      q('Der Weg durch den Park ist kürzer als der alte Weg.', tf, 1, 'Er ist länger, aber ruhiger.', e('blog', 'Der Weg ist etwas länger')),
      q('Die Autorin benutzt weiterhin ihr altes Fahrrad.', tf, 0, 'Sie hat kein neues gekauft, sondern nur das Licht reparieren lassen.', e('blog', 'Mein altes reicht völlig')),
    ],
  },
  {
    title: 'Zwei Zeitungsartikel', minutes: 20,
    instructions: 'Lies beide Zeitungsartikel. Wähle für jede Frage die passende Antwort.',
    texts: [
      { id: 'canteen', title: 'Weniger Essen im Müll', body:
        'An der Gesamtschule in Weidenfeld landet seit dem Herbst deutlich weniger Essen im Müll. Früher mussten die Familien das Mittagessen für einen ganzen Monat im Voraus bestellen. War ein Kind krank, wurde trotzdem für das Kind gekocht. Jetzt kann man eine Mahlzeit noch bis acht Uhr am selben Morgen abbestellen.\n\n' +
        'Außerdem wählen die Schülerinnen und Schüler nun selbst, ob sie eine kleine oder eine große Portion möchten. Wer noch Hunger hat, darf kostenlos nachholen. Das Küchenteam war zuerst skeptisch, weil es längere Schlangen befürchtete. Diese Sorge hat sich nicht bestätigt. Teurer oder billiger ist das Essen durch die Änderungen nicht geworden.' },
      { id: 'repair', title: 'Ein Laden auf Zeit', body:
        'In der Weidenfelder Bahnhofstraße stand ein Geschäft fast zwei Jahre lang leer. Seit Mai dürfen dort junge Unternehmen ihre Produkte für jeweils drei Monate verkaufen. Die Stadt bezahlt in dieser Zeit den größten Teil der Miete. Die Mieter zahlen nur Strom und einen kleinen Beitrag.\n\n' +
        'Als Erste ist Lea Brandt mit selbst genähten Taschen eingezogen. Bisher hatte sie ausschließlich im Internet verkauft. Im Laden habe sie gemerkt, dass viele Kunden die Taschen vor dem Kauf anfassen wollen. Nach den drei Monaten möchte sie einen eigenen kleinen Raum suchen. Für den nächsten Zeitraum kann man sich noch bis Ende Juni bewerben.' },
    ],
    questions: [
      q('Wie war die Bestellung früher geregelt?', ['Man bestellte jeden Morgen neu.', 'Man bestellte für einen Monat im Voraus.', 'Man konnte ohne Bestellung essen.'], 1, '„Im Voraus“ heißt: vorher, hier für den ganzen Monat.', e('canteen', 'das Mittagessen für einen ganzen Monat im Voraus bestellen')),
      q('Bis wann kann man jetzt ein Essen abbestellen?', ['Bis zum Abend davor.', 'Bis zum Ende der Woche.', 'Bis acht Uhr am selben Tag.'], 2, '„Noch bis acht Uhr“ nennt die letzte Möglichkeit.', e('canteen', 'noch bis acht Uhr am selben Morgen abbestellen')),
      q('Was befürchtete das Küchenteam?', ['Dass man länger warten muss.', 'Dass das Essen teurer wird.', 'Dass mehr Essen übrig bleibt.'], 0, 'Lange Schlangen bedeuten lange Wartezeiten.', e('canteen', 'weil es längere Schlangen befürchtete')),
      q('Was übernimmt die Stadt?', ['Die Kosten für den Strom.', 'Den Verkauf der Produkte.', 'Den größten Teil der Miete.'], 2, 'Strom zahlen die Mieter selbst.', e('repair', 'Die Stadt bezahlt in dieser Zeit den größten Teil der Miete.')),
      q('Was hat Lea Brandt im Laden gemerkt?', ['Viele möchten die Ware vorher berühren.', 'Im Internet verdient sie mehr.', 'Drei Monate sind ihr zu lang.'], 0, '„Anfassen“ und „berühren“ haben hier dieselbe Bedeutung.', e('repair', 'viele Kunden die Taschen vor dem Kauf anfassen wollen')),
      q('Was ist bis Ende Juni möglich?', ['Taschen günstiger kaufen.', 'Sich für den Laden bewerben.', 'Den Laden für zwei Jahre mieten.'], 1, 'Die Frist gilt für Bewerbungen für den nächsten Zeitraum.', e('repair', 'noch bis Ende Juni bewerben')),
    ],
  },
  {
    title: 'Passende Anzeigen finden', minutes: 10,
    instructions: 'Ordne jeder Situation die passende Anzeige zu. Jede Anzeige passt höchstens einmal. Für genau eine Situation gibt es kein passendes Angebot: Wähle dort 0.',
    matching: true,
    texts: [
      { id: 'ad-a', title: 'A · Deutsch im Gespräch', body: 'Offene Runde für alle, die frei sprechen üben möchten. Jeden Montag ab 19 Uhr im Café Linde. Kostenlos, ohne Anmeldung.' },
      { id: 'ad-b', title: 'B · Grammatik kompakt', body: 'Prüfungsvorbereitung B1 mit Schwerpunkt Grammatik und Schreiben. Samstags von 9 bis 12 Uhr, sechs Termine, 90 Euro.' },
      { id: 'ad-c', title: 'C · Umzugshilfe mit Transporter', body: 'Zwei Studenten helfen beim Tragen und fahren deine Möbel. Termine nur am Wochenende. Preis pro Stunde.' },
      { id: 'ad-d', title: 'D · Transporter mieten', body: 'Kleintransporter ohne Fahrer, stundenweise oder für den ganzen Tag, auch unter der Woche. Führerschein Klasse B genügt.' },
      { id: 'ad-e', title: 'E · Nähen für Einsteiger', body: 'Du hast noch nie genäht? Dienstagabends lernst du bei uns den Umgang mit der Nähmaschine. Maschinen sind vorhanden.' },
      { id: 'ad-f', title: 'F · Änderungsschneiderei Demir', body: 'Wir kürzen Hosen und wechseln Reißverschlüsse. Was du bis 10 Uhr bringst, ist am selben Abend fertig.' },
      { id: 'ad-g', title: 'G · Babysitterin hat Zeit', body: 'Erzieherin in Ausbildung betreut Kinder ab drei Jahren an Freitag- und Samstagabenden.' },
      { id: 'ad-h', title: 'H · Ferienbetreuung im Sportverein', body: 'In den ersten zwei Wochen der Sommerferien, täglich von 8 bis 16 Uhr, für Kinder von sechs bis zehn Jahren. Mittagessen inklusive.' },
      { id: 'ad-i', title: 'I · Yoga am Morgen', body: 'Dienstags und donnerstags von 7 bis 8 Uhr, für alle, die vor der Arbeit etwas für den Rücken tun wollen.' },
      { id: 'ad-j', title: 'J · Tanzabend', body: 'Freitags ab 20 Uhr Tanzen für Paare mit Vorkenntnissen. Anfängerkurse bieten wir zurzeit nicht an.' },
    ],
    questions: [
      q('Daniel möchte vor der Arbeit etwas gegen seine Rückenschmerzen tun.', ads, 8, 'I findet früh am Morgen statt und nennt den Rücken.', e('ad-i', 'vor der Arbeit etwas für den Rücken tun')),
      q('Olga hat keine Näherfahrung und möchte abends lernen, mit einer Maschine zu nähen.', ads, 4, 'E richtet sich an Menschen, die noch nie genäht haben.', e('ad-e', 'Du hast noch nie genäht?')),
      q('Familie Yildiz sucht in den Sommerferien eine ganztägige Betreuung für ihren achtjährigen Sohn.', ads, 7, 'H passt zu Alter und Zeit. G kommt nur an zwei Abenden.', e('ad-h', 'täglich von 8 bis 16 Uhr, für Kinder von sechs bis zehn Jahren')),
      q('Amir möchte kostenlos und ohne feste Anmeldung sein gesprochenes Deutsch verbessern.', ads, 0, 'A ist kostenlos, ohne Anmeldung und zum Sprechen. B kostet Geld und übt Grammatik und Schreiben.', e('ad-a', 'Kostenlos, ohne Anmeldung.')),
      q('Julia und ihr Freund haben noch nie getanzt und suchen einen Kurs für den Anfang.', ads, 10, 'J setzt Vorkenntnisse voraus, und keine andere Anzeige bietet Tanzen an.', e('ad-j', 'Anfängerkurse bieten wir zurzeit nicht an.')),
      q('Herr Klein braucht seine Hose noch heute Abend kürzer. Es ist 9 Uhr morgens.', ads, 5, 'Bei F ist alles, was bis 10 Uhr ankommt, abends fertig.', e('ad-f', 'Was du bis 10 Uhr bringst, ist am selben Abend fertig.')),
      q('Frau Weber muss an einem Mittwoch selbst ein Sofa transportieren und kann Auto fahren.', ads, 3, 'C fährt nur am Wochenende. D vermietet auch unter der Woche.', e('ad-d', 'auch unter der Woche')),
    ],
  },
  {
    title: 'Meinungen unterscheiden', minutes: 15,
    instructions: 'In einem Stadtforum geht es darum, ob die Innenstadt abends für Autos gesperrt werden soll. Entscheide für jede Person: Ist sie dafür?',
    texts: [
      { id: 'op1', title: '20 · Lena', body: 'Ich wohne direkt am Markt und kann abends kaum das Fenster öffnen. Endlich Ruhe nach 19 Uhr wäre wunderbar. Ich hoffe sehr, dass die Stadt das beschließt.' },
      { id: 'op2', title: '21 · Sofia', body: 'Am Anfang fand ich die Idee übertrieben. Dann habe ich es in einer anderen Stadt erlebt: Die Leute saßen draußen, und die Geschäfte waren voll. Seitdem meine ich, wir sollten es auch so machen.' },
      { id: 'op3', title: '22 · Karim', body: 'Ruhige Straßen mag ich auch. Aber meine Gäste kommen oft aus den Dörfern, und abends fährt dorthin kein Bus. Solange sich daran nichts ändert, bin ich gegen die Sperrung.' },
      { id: 'op4', title: '23 · Peter', body: 'Weniger Lärm klingt gut. Ich pflege jedoch abends meinen Vater, der mitten im Zentrum wohnt, und ich muss mit dem Auto zu ihm. Für mich wäre die Sperrung ein großes Problem, deshalb lehne ich sie ab.' },
      { id: 'op5', title: '24 · Hanna', body: 'Ich fahre selbst gern Auto. Trotzdem glaube ich, dass man die paar Meter vom Parkhaus gut laufen kann. Von mir aus kann die Sperrung im Sommer starten.' },
      { id: 'op6', title: '25 · Milan', body: 'Man redet immer nur über Autos. Viel lauter sind die Gruppen vor den Kneipen. Eine Sperrung löst das eigentliche Problem nicht, und darum halte ich nichts davon.' },
      { id: 'op7', title: '26 · Greta', body: 'Für Lieferdienste und Menschen mit Behinderung braucht es Ausnahmen. Wenn die Stadt das gut regelt, stimme ich der Sperrung zu.' },
    ],
    questions: [
      q('Lena', yesNo, 0, 'Sie wünscht sich den Beschluss.', e('op1', 'Ich hoffe sehr, dass die Stadt das beschließt.')),
      q('Sofia', yesNo, 0, 'Sie hat ihre Meinung geändert und ist jetzt dafür.', e('op2', 'wir sollten es auch so machen')),
      q('Karim', yesNo, 1, 'Unter den jetzigen Bedingungen ist er dagegen.', e('op3', 'bin ich gegen die Sperrung')),
      q('Peter', yesNo, 1, 'Nach dem Lob für weniger Lärm kommt mit „jedoch“ die Ablehnung.', e('op4', 'deshalb lehne ich sie ab')),
      q('Hanna', yesNo, 0, '„Von mir aus“ drückt hier Zustimmung aus.', e('op5', 'Von mir aus kann die Sperrung im Sommer starten.')),
      q('Milan', yesNo, 1, '„Ich halte nichts davon“ bedeutet: Ich finde es nicht gut.', e('op6', 'darum halte ich nichts davon')),
      q('Greta', yesNo, 0, 'Sie ist dafür, wenn es Ausnahmen gibt.', e('op7', 'stimme ich der Sperrung zu')),
    ],
  },
  {
    title: 'Regeln verstehen', minutes: 10,
    instructions: 'Lies die Hausordnung und wähle für jede Frage die passende Antwort.',
    texts: [{ id: 'rules', title: 'Hausordnung für das Wohnheim am Weidenfelder Ring', body:
      'Ruhezeiten: Von 22 Uhr bis 6 Uhr und sonntags ganztägig darf kein störender Lärm entstehen. Feiern im Gemeinschaftsraum müssen der Verwaltung mindestens eine Woche vorher gemeldet werden.\n\n' +
      'Waschraum: Die Maschinen können täglich außer sonntags benutzt werden. Bezahlt wird nur mit der Wohnheimkarte, Bargeld wird nicht angenommen.\n\n' +
      'Fahrräder: Räder gehören in den Fahrradkeller. Im Treppenhaus dürfen sie auch nicht für kurze Zeit stehen.\n\n' +
      'Schäden: Wer einen Schaden bemerkt, meldet ihn online. Nur bei Wasser oder Gasgeruch ruft man sofort die Notfallnummer an.' }],
    questions: [
      q('Was muss man vor einer Feier im Gemeinschaftsraum tun?', ['Alle Nachbarn einladen.', 'Die Verwaltung eine Woche vorher informieren.', 'Eine Gebühr mit der Karte bezahlen.'], 1, '„Mindestens eine Woche vorher“ heißt: nicht später.', e('rules', 'mindestens eine Woche vorher gemeldet werden')),
      q('Wann darf man nicht waschen?', ['Am Sonntag.', 'Am Samstag.', 'Werktags nach 18 Uhr.'], 0, '„Täglich außer sonntags“ schließt nur den Sonntag aus.', e('rules', 'täglich außer sonntags benutzt werden')),
      q('Wo darf ein Fahrrad kurz stehen, während man etwas holt?', ['Im Treppenhaus.', 'Im Waschraum.', 'Im Fahrradkeller.'], 2, 'Das Treppenhaus ist auch für kurze Zeit verboten.', e('rules', 'Räder gehören in den Fahrradkeller.'), e('rules', 'auch nicht für kurze Zeit')),
      q('Eine Lampe im Flur ist kaputt. Was macht man?', ['Die Notfallnummer anrufen.', 'Den Schaden online melden.', 'Bis zum Sonntag warten.'], 1, 'Die Notfallnummer gilt nur bei Wasser oder Gasgeruch.', e('rules', 'Wer einen Schaden bemerkt, meldet ihn online.')),
    ],
  },
]
