/* Rechtstexte · Deutsch. Die {Daten} kommen aus data.js. Maßgeblich ist die spanische Fassung (es.js). */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'noch offen',
    draft: 'Text in Vorbereitung. Die Website nimmt noch keine echten Buchungen an, und die mit „noch offen“ markierten Angaben fehlen noch.',
    updated: 'Zuletzt aktualisiert: {date}',
    owner: ['Inhaber', 'Steuernummer (NIF)', 'Anschrift', 'Handelsregister', 'E-Mail', 'Telefon und WhatsApp'],
    lic: ['Haus', 'Apartments', 'Registernummer'],
    storeHead: ['Name', 'Wofür', 'Wie lange'],
    store: [
      ['ph_lang', 'Merkt sich die gewählte Sprache', 'Bis Sie es löschen'],
      ['ph_theme', 'Merkt sich, ob Sie den hellen oder dunklen Modus wählen', 'Bis Sie es löschen'],
      ['ph_seen', 'Merkt sich, dass Sie die Startanimation schon gesehen haben', 'Bis Sie den Tab schließen'],
      ['ph_wing', 'Steuert den Übergang von einer Seite zur nächsten', 'Bis zur nächsten Seite'],
      ['ph_pay', 'Behält Ihre Buchung, während Sie zur Zahlungsseite gehen und zurückkommen', 'Bis zur Rückkehr von der Zahlung oder bis Sie den Tab schließen'],
    ],
  },
  aviso: {
    lead: 'Wer hinter dieser Website steht und welche Regeln gelten.',
    s: [
      ['Inhaber der Website', `{owner}`],
      ['Touristische Lizenzen', `<p>Nummern der Apartments im Tourismusregister von Katalonien (Generalitat de Catalunya):</p>{licences}<p>Madagascar wird nur für Aufenthalte ab 32 Nächten vermietet.</p>`],
      ['Nutzung der Website', `<p>Sie können die Website frei ansehen. Nutzen Sie sie nicht für Rechtswidriges, versuchen Sie nicht, sie zu beschädigen, und geben Sie uns nur richtige Daten.</p>`],
      ['Marke und Inhalte', `<p>„Parrot's House“ und das Logo sind beim Spanischen Patent- und Markenamt eingetragene Marken (<a href="{tm}" target="_blank" rel="noopener">Nr. 4.027.731 und 4.028.023</a>). Texte, Fotos und Gestaltung dürfen ohne Erlaubnis nicht kopiert oder gewerblich genutzt werden.</p><p>Die Google-Bewertungen gehören ihren Verfassern. Die Kartendaten stammen von den Mitwirkenden von OpenStreetMap.</p>`],
      ['Angaben und Links', `<p>Wir prüfen Preise, Fotos und Beschreibungen, damit sie stimmen. Entfernungen und Zeiten sind ungefähre Angaben. Wenn Sie einen Fehler sehen, schreiben Sie uns, und wir korrigieren ihn.</p><p>Die Website verlinkt auf Dienste wie Google Maps oder WhatsApp, für die eigene Bedingungen gelten.</p>`],
      ['Anwendbares Recht', `<p>Es gilt spanisches Recht. Als Verbraucher können Sie die Gerichte an Ihrem Wohnsitz anrufen.</p>`],
    ],
  },
  privacidad: {
    lead: 'Welche Daten wir verwenden, wofür und wie lange.',
    s: [
      ['Verantwortlicher', `<p>{company}, NIF {nif}, {address}. Bei allen Fragen zu Ihren Daten schreiben Sie an {email}.</p>`],
      ['Welche Daten und wofür', `<ul>
        <li><b>Buchung:</b> Name, E-Mail, Telefon, Reisedaten, Zahl der Gäste, Ankunftszeit und Ihre Wünsche. Wir brauchen sie, um Ihren Aufenthalt zu organisieren. Rechtsgrundlage: der Vertrag mit Ihnen.</li>
        <li><b>Zahlung:</b> Betrag, Datum und Status der Zahlung. Ihre Karte geben Sie auf der Seite von Stripe ein, wir sehen die Nummer nicht. Rechtsgrundlage: der Vertrag mit Ihnen.</li>
        <li><b>Gästemeldung:</b> Identitäts- und Kontaktdaten jedes Gastes, etwa Ausweis, Staatsangehörigkeit, Geburtsdatum und Wohnort, sowie Daten zu Aufenthalt und Zahlung. Das Gesetz verpflichtet uns, sie zu erheben und der Polizei zu melden. Rechtsgrundlage: gesetzliche Pflicht (Königliches Dekret 933/2021).</li>
        <li><b>Rechnungen und Steuern:</b> die gesetzlich verlangten Daten. Rechtsgrundlage: gesetzliche Pflicht.</li>
        <li><b>Nachrichten:</b> was Sie uns per E-Mail, Telefon oder WhatsApp mitteilen, damit wir antworten können. Rechtsgrundlage: Ihre Anfrage und unser berechtigtes Interesse, Ihnen zu helfen.</li>
        <li><b>Besuch der Website:</b> Ihre IP-Adresse und technische Browserdaten. Sie gehen an den Hoster der Website und an die externen Dienste, die in der <a href="cookies.html">Cookie-Richtlinie</a> stehen. Rechtsgrundlage: unser berechtigtes Interesse an einer funktionierenden und sicheren Website.</li>
      </ul><p>Wir nutzen Ihre Daten nicht für Werbung, erstellen keine Profile und treffen keine automatisierten Entscheidungen.</p>`],
      ['Müssen Sie die Daten angeben?', `<p>Ohne die Buchungsdaten können wir Ihre Buchung nicht vorbereiten. Ohne die Daten für die Gästemeldung dürfen wir Sie gesetzlich nicht beherbergen.</p>`],
      ['Wie lange wir sie aufbewahren', `<ul><li>Gästemeldung: 3 Jahre ab Ende des Aufenthalts.</li><li>Buchungen und Rechnungen: 6 Jahre, wie es das spanische Handelsrecht verlangt.</li><li>Nachrichten ohne Buchung: höchstens 1 Jahr.</li></ul>`],
      ['Wer sie noch erhält', `<ul>
        <li>Beds24 GmbH (Deutschland), die in unserem Auftrag die Buchungen verwaltet.</li>
        <li>Stripe, das die Zahlungen abwickelt.</li>
        <li>Google, das unseren E-Mail-Dienst bereitstellt.</li>
        <li>WhatsApp Ireland Limited, wenn Sie uns über WhatsApp schreiben.</li>
        <li>Das Unternehmen, das die Website hostet.</li>
        <li>Die katalanische Polizei (Mossos d'Esquadra) und die Steuerbehörden, wenn das Gesetz es verlangt.</li>
      </ul><p>Wir verkaufen Ihre Daten nicht. Wenn Sie über Booking.com oder Airbnb buchen, verarbeiten auch diese Websites Ihre Daten nach ihren eigenen Regeln.</p>`],
      ['Daten außerhalb der Europäischen Union', `<p>Stripe, Google, WhatsApp und einige technische Dienste der Website können Daten außerhalb der Europäischen Union verarbeiten, zum Beispiel in den USA. Dann müssen sie die Garantien der Datenschutz-Grundverordnung einhalten, etwa Standardvertragsklauseln oder das EU-US Data Privacy Framework.</p>`],
      ['Ihre Rechte', `<p>Sie können Auskunft über Ihre Daten verlangen, sie berichtigen oder löschen lassen, ihre Nutzung einschränken, ihr widersprechen oder die Daten in einem übertragbaren Format erhalten. Schreiben Sie an {email}, wir antworten innerhalb eines Monats.</p><p>Wenn Sie mit der Antwort nicht einverstanden sind, können Sie sich bei der spanischen Datenschutzbehörde beschweren ({aepd}).</p>`],
      ['Minderjährige', `<p>Buchen können nur Personen ab 18 Jahren. Die Daten von Gästen unter 14 Jahren gibt der mitreisende Erwachsene an.</p>`],
      ['Änderungen', `<p>Wenn wir diese Erklärung ändern, veröffentlichen wir hier die neue Fassung mit Datum.</p>`],
    ],
  },
  cookies: {
    lead: 'Diese Website verwendet keine Werbe- oder Analyse-Cookies.',
    s: [
      ['Was das ist', `<p>Cookies und ähnliche Techniken wie der Browserspeicher legen kleine Daten auf Ihrem Gerät ab, wenn Sie eine Website besuchen. Sie können sich zum Beispiel Ihre Sprache merken, Besuche zählen oder Werbung anzeigen.</p>`],
      ['Was diese Website speichert', `<p>Wir nutzen nur den Speicher Ihres Browsers, immer in eigener Regie und nur hierfür:</p>{store}`],
      ['Warum wir nicht um Erlaubnis fragen', `<p>Das Gesetz verlangt das nicht für unbedingt Notwendiges und auch nicht für Einstellungen, die Sie selbst wählen, wie die Sprache (Artikel 22.2 des spanischen Gesetzes LSSI und Cookie-Leitfaden der AEPD). Sollten wir einmal Analyse- oder Werbe-Cookies einsetzen, fragen wir Sie vorher, und Sie können ablehnen.</p>`],
      ['Externe Dienste', `<p>Um einige Teile der Website anzuzeigen, verbindet sich Ihr Browser mit diesen Diensten, die Ihre IP-Adresse erhalten. Bei unserer letzten Prüfung hat keiner von ihnen über diese Website Cookies gespeichert.</p><ul><li>Google Fonts: die Schriftarten.</li><li>Cloudflare (cdnjs) und OpenStreetMap: die Karte auf der Startseite.</li><li>GitHub: das Hosting der Website und die Bewertungen.</li></ul><p>Zum Bezahlen wechseln Sie auf die Seite von Stripe, die eigene Cookies verwendet. Das gilt auch für Google Maps und WhatsApp, wenn Sie deren Links öffnen.</p>`],
      ['So löschen Sie es', `<p>Sie können diese Daten in den Einstellungen Ihres Browsers unter Cookies oder Websitedaten löschen. Die Website funktioniert weiter, vergisst aber Ihre Sprache und den Farbmodus.</p>`],
    ],
  },
  condiciones: {
    lead: 'Was Sie akzeptieren, wenn Sie auf dieser Website ein Apartment buchen.',
    brief: ['Bei der Buchung zahlen Sie {dep}.', 'Kostenlose Stornierung bis 7 Tage vor der Anreise.', 'Anreise ab {in} Uhr, Abreise bis {out} Uhr.', 'Sie sehen den Gesamtpreis vor dem Bezahlen.'],
    s: [
      ['Wofür sie gelten', `<p>Für Buchungen auf dieser Website in Breeze, Pare Claret und Fenals. Anbieter der Unterkunft ist {company}, NIF {nif}.</p><p>Madagascar wird nur ab 32 Nächten vermietet, direkt mit uns über WhatsApp.</p>`],
      ['So buchen Sie', `<ol><li>Sie wählen Reisedaten und Apartment.</li><li>Sie geben Ihre Daten ein und prüfen die Übersicht. Vor dem Bezahlen können Sie zurückgehen und alles korrigieren.</li><li>Sie bezahlen. Die Buchung steht, sobald die Zahlung bestätigt ist.</li><li>Sie erhalten die Bestätigung innerhalb von 24 Stunden per E-Mail.</li></ol><p>Wir bewahren eine Kopie der Buchung auf, die Sie bei uns anfordern können. Sie können in allen Sprachen der Website buchen. Wer bucht, muss mindestens 18 Jahre alt sein.</p>`],
      ['Preis', `<p>Vor dem Bezahlen sehen Sie den Gesamtpreis einschließlich Steuern. Er setzt sich aus den Nächten, der Endreinigung, die vom Apartment abhängt, und der Kurtaxe zusammen.</p><p>Die Kurtaxe legt das katalanische Gesetz pro Person und Nacht fest. Sie wird ab 17 Jahren und für höchstens 7 Nächte erhoben.</p>`],
      ['Zahlung', `<p>Bei der Buchung zahlen Sie {dep} des Gesamtpreises per Karte oder Bizum. Wann der Rest gezahlt wird: {rest}.</p>`],
      ['Stornierung', `<ul><li>Bis 7 Tage vor der Anreise: Wir erstatten alles, was Sie gezahlt haben.</li><li>Weniger als 7 Tage vorher: {late}.</li></ul><p>Zum Stornieren schreiben Sie mit Ihrem Buchungscode an {email} oder über WhatsApp. Die Erstattung erfolgt über dasselbe Zahlungsmittel.</p><p>Da es sich um eine Unterkunft für bestimmte Termine handelt, gibt es kein 14-tägiges Widerrufsrecht (Artikel 103.l des spanischen Verbraucherschutzgesetzes).</p><p>Sollten wir Ihnen das gebuchte Apartment nicht geben können, informieren wir Sie so früh wie möglich und erstatten alles, was Sie gezahlt haben. Ihre übrigen gesetzlichen Rechte bleiben bestehen.</p>`],
      ['Anreise und Abreise', `<p>Anreise ab {in} Uhr, Abreise bis {out} Uhr. Jeder Gast muss uns seine Identitätsdaten für die Gästemeldung geben, und Gäste über 14 Jahre müssen sie unterschreiben. Das ist gesetzlich vorgeschrieben.</p>`],
      ['Während des Aufenthalts', `<ul><li>Die Höchstzahl der Gäste im Apartment darf nicht überschritten werden.</li><li>Achten Sie auf die Ruhe der Nachbarn und die Hausregeln. Wenn jemand gegen die Grundregeln des Zusammenlebens verstößt, verpflichtet uns das katalanische Tourismusrecht, ihn zum sofortigen Verlassen aufzufordern.</li><li>Wer bucht, haftet für Schäden, die über die normale Nutzung hinausgehen.</li><li>Wenn Sie mit einem Haustier reisen, fragen Sie uns vor der Buchung.</li></ul>`],
      ['Hilfe und Beschwerden', `<p>Wenn etwas nicht stimmt, rufen Sie uns an oder schreiben Sie uns: {phone}, {email}. Beschwerden können Sie auch per Post an {address} senden. Wir antworten innerhalb von 15 Tagen.</p><p>Sie können bei uns ein offizielles Beschwerdeformular verlangen und sich an die katalanische Verbraucheragentur wenden ({acc}). Wenn Sie in einem anderen EU-Land wohnen, hilft Ihnen auch das Europäische Verbraucherzentrum Ihres Landes.</p>`],
      ['Recht und Sprache', `<p>Es gilt spanisches Recht. Als Verbraucher behalten Sie den Schutz des Rechts Ihres Landes. Weicht eine Übersetzung von der spanischen Fassung ab, gilt die spanische, außer wenn Sie dadurch als Verbraucher benachteiligt werden.</p>`],
    ],
  },
};
