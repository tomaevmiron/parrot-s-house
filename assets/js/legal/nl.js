/* Juridische teksten · Nederlands. De {gegevens} komen uit data.js. De Spaanse versie (es.js) is leidend. */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'nog in te vullen',
    draft: 'Tekst in voorbereiding. De website neemt nog geen echte boekingen aan en de gegevens met “nog in te vullen” ontbreken nog.',
    updated: 'Laatst bijgewerkt: {date}',
    owner: ['Eigenaar', 'Fiscaal nummer (NIF)', 'Adres', 'Handelsregister', 'E-mail', 'Telefoon en WhatsApp'],
    lic: ['Gebouw', 'Appartementen', 'Registratienummer'],
    storeHead: ['Naam', 'Waarvoor', 'Hoe lang'],
    store: [
      ['ph_lang', 'Onthoudt de taal die je kiest', 'Tot je het wist'],
      ['ph_theme', 'Onthoudt of je de lichte of donkere modus kiest', 'Tot je het wist'],
      ['ph_seen', 'Onthoudt dat je de openingsanimatie al hebt gezien', 'Tot je het tabblad sluit'],
      ['ph_wing', 'Verzorgt de overgang van de ene pagina naar de andere', 'Tot de volgende pagina'],
      ['ph_pay', 'Bewaart je boeking terwijl je naar de betaalpagina gaat en terugkomt', 'Tot je terug bent van het betalen of het tabblad sluit'],
    ],
  },
  aviso: {
    lead: 'Wie er achter deze website zit en welke regels gelden.',
    s: [
      ['Eigenaar van de website', `{owner}`],
      ['Toeristische vergunningen', `<p>Nummers van de appartementen in het Toerismeregister van Catalonië (Generalitat de Catalunya):</p>{licences}<p>Madagascar wordt alleen verhuurd voor verblijven van 32 nachten of langer.</p>`],
      ['Gebruik van de website', `<p>Je kunt de website vrij bekijken. Gebruik haar niet voor iets illegaals, probeer haar niet te beschadigen en geef ons alleen juiste gegevens.</p>`],
      ['Merk en inhoud', `<p>“Parrot's House” en het logo zijn merken die zijn ingeschreven bij het Spaanse octrooi- en merkenbureau (<a href="{tm}" target="_blank" rel="noopener">nrs. 4.027.731 en 4.028.023</a>). Teksten, foto's en vormgeving mogen zonder toestemming niet worden gekopieerd of commercieel gebruikt.</p><p>De Google-beoordelingen zijn van hun auteurs. De kaartgegevens zijn van de bijdragers van OpenStreetMap.</p>`],
      ['Informatie en links', `<p>We controleren prijzen, foto's en beschrijvingen zodat ze kloppen. Afstanden en tijden zijn bij benadering. Zie je een fout, schrijf ons dan en we passen het aan.</p><p>De website linkt naar diensten zoals Google Maps en WhatsApp, die hun eigen voorwaarden hebben.</p>`],
      ['Toepasselijk recht', `<p>Het Spaanse recht is van toepassing. Ben je consument, dan kun je naar de rechter in je woonplaats.</p>`],
    ],
  },
  privacidad: {
    lead: 'Welke gegevens we gebruiken, waarvoor en hoe lang.',
    s: [
      ['Verantwoordelijk voor je gegevens', `<p>{company}, NIF {nif}, {address}. Voor alles over je gegevens kun je schrijven naar {email}.</p>`],
      ['Welke gegevens en waarvoor', `<ul>
        <li><b>Boeking:</b> naam, e-mail, telefoon, data, aantal gasten, aankomsttijd en je wensen. We gebruiken ze om je verblijf te regelen. Rechtsgrond: de overeenkomst met jou.</li>
        <li><b>Betaling:</b> bedrag, datum en status van de betaling. Je vult je kaart in op de pagina van Stripe en wij zien het nummer niet. Rechtsgrond: de overeenkomst met jou.</li>
        <li><b>Gastenregister:</b> identiteits- en contactgegevens van elke gast, zoals identiteitsbewijs, nationaliteit, geboortedatum en woonadres, plus gegevens over het verblijf en de betaling. De wet verplicht ons ze te verzamelen en aan de politie door te geven. Rechtsgrond: wettelijke verplichting (Koninklijk Besluit 933/2021).</li>
        <li><b>Facturen en belastingen:</b> de gegevens die de wet vraagt. Rechtsgrond: wettelijke verplichting.</li>
        <li><b>Berichten:</b> wat je ons per e-mail, telefoon of WhatsApp vertelt, om je te antwoorden. Rechtsgrond: je verzoek en ons gerechtvaardigd belang om je te helpen.</li>
        <li><b>Bezoek aan de website:</b> je IP-adres en technische browsergegevens, die terechtkomen bij de hosting van de website en bij de externe diensten in het <a href="cookies.html">cookiebeleid</a>. Rechtsgrond: ons gerechtvaardigd belang bij een werkende en veilige website.</li>
      </ul><p>We gebruiken je gegevens niet voor reclame, maken geen profielen en nemen geen automatische beslissingen.</p>`],
      ['Moet je ze geven?', `<p>Zonder de boekingsgegevens kunnen we je boeking niet voorbereiden. Zonder de gegevens voor het gastenregister mogen we je volgens de wet niet ontvangen.</p>`],
      ['Hoe lang we ze bewaren', `<ul><li>Gastenregister: 3 jaar vanaf het einde van het verblijf.</li><li>Boekingen en facturen: 6 jaar, zoals het Spaanse handelsrecht vraagt.</li><li>Berichten die niet tot een boeking leiden: hoogstens 1 jaar.</li></ul>`],
      ['Wie ze nog meer ontvangt', `<ul>
        <li>Beds24 GmbH (Duitsland), dat namens ons de boekingen beheert.</li>
        <li>Stripe, dat de betalingen verwerkt.</li>
        <li>Google, dat onze e-maildienst levert.</li>
        <li>WhatsApp Ireland Limited, als je ons via WhatsApp schrijft.</li>
        <li>Het bedrijf dat de website host.</li>
        <li>De Catalaanse politie (Mossos d'Esquadra) en de belastingdienst, als de wet dat vraagt.</li>
      </ul><p>We verkopen je gegevens niet. Boek je via Booking.com of Airbnb, dan verwerken die websites je gegevens ook volgens hun eigen beleid.</p>`],
      ['Gegevens buiten de Europese Unie', `<p>Stripe, Google, WhatsApp en enkele technische diensten van de website kunnen gegevens buiten de Europese Unie verwerken, bijvoorbeeld in de Verenigde Staten. Dan moeten ze de waarborgen van de Algemene verordening gegevensbescherming toepassen, zoals modelcontractbepalingen of het EU-VS-gegevensbeschermingskader.</p>`],
      ['Je rechten', `<p>Je kunt ons vragen om je gegevens in te zien, te corrigeren of te wissen, het gebruik te beperken, er bezwaar tegen te maken of ze in een overdraagbaar formaat te krijgen. Schrijf naar {email} en we antwoorden binnen een maand.</p><p>Ben je niet tevreden, dan kun je een klacht indienen bij de Spaanse gegevensbeschermingsautoriteit ({aepd}).</p>`],
      ['Minderjarigen', `<p>Alleen personen van 18 jaar of ouder kunnen boeken. De gegevens van gasten jonger dan 14 jaar geeft de volwassene die met hen reist.</p>`],
      ['Wijzigingen', `<p>Als we dit beleid wijzigen, publiceren we hier de nieuwe versie met de datum.</p>`],
    ],
  },
  cookies: {
    lead: 'Deze website gebruikt geen advertentie- of analysecookies.',
    s: [
      ['Wat het zijn', `<p>Cookies en vergelijkbare technieken, zoals browseropslag, bewaren kleine gegevens op je apparaat als je een website bezoekt. Ze kunnen je taal onthouden, bezoeken tellen of reclame tonen.</p>`],
      ['Wat deze website bewaart', `<p>We gebruiken alleen de opslag van je browser, altijd van onszelf en alleen hiervoor:</p>{store}`],
      ['Waarom we geen toestemming vragen', `<p>De wet vraagt dat niet voor wat strikt nodig is en ook niet voor voorkeuren die je zelf kiest, zoals de taal (artikel 22.2 van de Spaanse wet LSSI en de cookiegids van de AEPD). Als we ooit analyse- of advertentiecookies gebruiken, vragen we het je eerst en kun je weigeren.</p>`],
      ['Externe diensten', `<p>Om sommige delen van de website te tonen, maakt je browser verbinding met deze diensten, die je IP-adres ontvangen. Bij onze laatste controle bewaarde geen van hen cookies via deze website.</p><ul><li>Google Fonts: de lettertypen.</li><li>Cloudflare (cdnjs) en OpenStreetMap: de kaart op de startpagina.</li><li>GitHub: de hosting van de website en de beoordelingen.</li></ul><p>Om te betalen ga je naar de pagina van Stripe, die eigen cookies gebruikt. Dat geldt ook voor Google Maps en WhatsApp als je hun links opent.</p>`],
      ['Hoe je het wist', `<p>Je kunt deze gegevens wissen in de instellingen van je browser, bij cookies of websitegegevens. De website blijft werken, maar vergeet je taal en de kleurmodus.</p>`],
    ],
  },
  condiciones: {
    lead: 'Wat je accepteert als je op deze website een appartement boekt.',
    brief: ['Je betaalt {dep} bij het boeken.', 'Gratis annuleren tot 7 dagen voor aankomst.', 'Inchecken vanaf {in}, uitchecken tot {out}.', 'Je ziet de totaalprijs voordat je betaalt.'],
    s: [
      ['Waarvoor ze gelden', `<p>Voor boekingen op deze website in Breeze, Pare Claret en Fenals. De accommodatie wordt aangeboden door {company}, NIF {nif}.</p><p>Madagascar wordt alleen verhuurd voor 32 nachten of langer, rechtstreeks met ons via WhatsApp.</p>`],
      ['Hoe je boekt', `<ol><li>Je kiest de data en het appartement.</li><li>Je vult je gegevens in en controleert het overzicht. Voor het betalen kun je teruggaan en alles aanpassen.</li><li>Je betaalt. De boeking is rond zodra de betaling is bevestigd.</li><li>Je krijgt de bevestiging binnen 24 uur per e-mail.</li></ol><p>We bewaren een kopie van de boeking en je kunt erom vragen. Je kunt boeken in alle talen van de website. Wie boekt, moet 18 jaar of ouder zijn.</p>`],
      ['Prijs', `<p>Voor het betalen zie je de totaalprijs inclusief belastingen. Die bestaat uit de nachten, de eindschoonmaak, die per appartement verschilt, en de toeristenbelasting.</p><p>De Catalaanse wet bepaalt de toeristenbelasting per persoon en nacht. Je betaalt die vanaf 17 jaar en voor hoogstens 7 nachten.</p>`],
      ['Betaling', `<p>Bij het boeken betaal je {dep} van het totaal, met kaart of Bizum. Wanneer je de rest betaalt: {rest}.</p>`],
      ['Annuleren', `<ul><li>Tot 7 dagen voor aankomst: we betalen alles terug wat je hebt betaald.</li><li>Minder dan 7 dagen ervoor: {late}.</li></ul><p>Om te annuleren schrijf je naar {email} of via WhatsApp met je boekingscode. We betalen terug via dezelfde betaalmethode.</p><p>Omdat het om een verblijf op vaste data gaat, is er geen herroepingsrecht van 14 dagen (artikel 103.l van de Spaanse wet op de consumentenbescherming).</p><p>Als we je het geboekte appartement niet kunnen geven, laten we dat zo snel mogelijk weten en betalen we alles terug. Je overige wettelijke rechten blijven bestaan.</p>`],
      ['Aankomst en vertrek', `<p>Inchecken vanaf {in} en uitchecken tot {out}. Elke gast moet ons identiteitsgegevens geven voor het gastenregister, en gasten ouder dan 14 jaar moeten het ondertekenen. Dat is wettelijk verplicht.</p>`],
      ['Tijdens het verblijf', `<ul><li>Het maximumaantal gasten van het appartement mag niet worden overschreden.</li><li>Houd rekening met de rust van de buren en de regels van het gebouw. Als iemand de basisregels van het samenleven overtreedt, verplichten de Catalaanse toerismeregels ons om die persoon te vragen direct te vertrekken.</li><li>Wie boekt, is aansprakelijk voor schade die verder gaat dan normaal gebruik.</li><li>Reis je met een huisdier, vraag het ons dan voordat je boekt.</li></ul>`],
      ['Hulp en klachten', `<p>Gaat er iets mis, bel of schrijf ons: {phone}, {email}. Je kunt een klacht ook per post sturen naar {address}. We antwoorden binnen 15 dagen.</p><p>Je kunt ons om een officieel klachtenformulier vragen en contact opnemen met het Catalaanse consumentenagentschap ({acc}). Woon je in een ander land van de Europese Unie, dan kan ook het Europees Consumentencentrum van je land je helpen.</p>`],
      ['Recht en taal', `<p>Het Spaanse recht is van toepassing. Ben je consument, dan houd je de bescherming van de wet van je land. Wijkt een vertaling af van de Spaanse versie, dan geldt de Spaanse, behalve als dat jou als consument benadeelt.</p>`],
    ],
  },
};
