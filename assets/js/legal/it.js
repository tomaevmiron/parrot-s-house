/* Testi legali · italiano. I {dati} arrivano da data.js. Fa fede la versione spagnola (es.js). */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'da completare',
    draft: 'Testo in preparazione. Il sito non accetta ancora prenotazioni reali e mancano i dati indicati come «da completare».',
    updated: 'Ultimo aggiornamento: {date}',
    owner: ['Titolare', 'Codice fiscale (NIF)', 'Sede', 'Registro delle imprese', 'E-mail', 'Telefono e WhatsApp'],
    lic: ['Struttura', 'Appartamenti', 'N. di registrazione'],
    storeHead: ['Nome', 'A cosa serve', 'Quanto dura'],
    store: [
      ['ph_lang', 'Ricorda la lingua che scegli', 'Finché non lo cancelli'],
      ['ph_theme', 'Ricorda se scegli la modalità chiara o scura', 'Finché non lo cancelli'],
      ['ph_seen', "Ricorda che hai già visto l'animazione iniziale", 'Finché non chiudi la scheda'],
      ['ph_wing', "Gestisce la transizione da una pagina all'altra", 'Fino alla pagina successiva'],
      ['ph_pay', 'Conserva la tua prenotazione mentre vai alla pagina di pagamento e torni', 'Finché non torni dal pagamento o chiudi la scheda'],
    ],
  },
  aviso: {
    lead: "Chi c'è dietro questo sito e con quali regole si usa.",
    s: [
      ['Titolare del sito', `{owner}`],
      ['Licenze turistiche', `<p>Numeri degli appartamenti nel Registro del Turismo della Catalogna (Generalitat de Catalunya):</p>{licences}<p>Madagascar si affitta solo per soggiorni di 32 notti o più.</p>`],
      ['Uso del sito', `<p>Puoi consultare il sito liberamente. Non usarlo per scopi illegali, non cercare di danneggiarlo e fornisci solo dati corretti.</p>`],
      ['Marchio e contenuti', `<p>«Parrot's House» e il suo logo sono marchi registrati presso l'Ufficio spagnolo dei brevetti e dei marchi (<a href="{tm}" target="_blank" rel="noopener">n. 4.027.731 e 4.028.023</a>). Testi, foto e grafica non si possono copiare né usare a fini commerciali senza permesso.</p><p>Le recensioni di Google appartengono ai loro autori. I dati della mappa sono dei collaboratori di OpenStreetMap.</p>`],
      ['Informazioni e link', `<p>Controlliamo prezzi, foto e descrizioni perché siano corretti. Distanze e tempi sono approssimativi. Se noti un errore, scrivici e lo correggiamo.</p><p>Il sito rimanda a servizi come Google Maps o WhatsApp, che hanno le proprie condizioni.</p>`],
      ['Legge applicabile', `<p>Si applica la legge spagnola. Se sei un consumatore, puoi rivolgerti ai tribunali del luogo in cui vivi.</p>`],
    ],
  },
  privacidad: {
    lead: 'Quali tuoi dati usiamo, per cosa e per quanto tempo.',
    s: [
      ['Titolare del trattamento', `<p>{company}, NIF {nif}, {address}. Per qualsiasi questione sui tuoi dati, scrivi a {email}.</p>`],
      ['Quali dati usiamo e perché', `<ul>
        <li><b>Prenotazione:</b> nome, e-mail, telefono, date, numero di ospiti, orario di arrivo e le tue richieste. Li usiamo per gestire il tuo soggiorno. Base giuridica: il contratto con te.</li>
        <li><b>Pagamento:</b> importo, data e stato del pagamento. Inserisci la carta nella pagina di Stripe e noi non vediamo il numero. Base giuridica: il contratto con te.</li>
        <li><b>Registro dei viaggiatori:</b> dati di identità e di contatto di ogni ospite, come documento, nazionalità, data di nascita e residenza, e dati del soggiorno e del pagamento. La legge ci obbliga a raccoglierli e a comunicarli alla polizia. Base giuridica: obbligo di legge (Regio Decreto 933/2021).</li>
        <li><b>Fatture e imposte:</b> i dati richiesti dalla legge. Base giuridica: obbligo di legge.</li>
        <li><b>Messaggi:</b> ciò che ci dici per e-mail, telefono o WhatsApp, per risponderti. Base giuridica: la tua richiesta e il nostro legittimo interesse ad assisterti.</li>
        <li><b>Visita al sito:</b> il tuo indirizzo IP e i dati tecnici del browser, che ricevono l'hosting del sito e i servizi esterni indicati nella <a href="cookies.html">politica sui cookie</a>. Base giuridica: il nostro legittimo interesse a un sito funzionante e sicuro.</li>
      </ul><p>Non usiamo i tuoi dati per la pubblicità, non creiamo profili e non prendiamo decisioni automatizzate.</p>`],
      ['È obbligatorio fornirli?', `<p>Senza i dati della prenotazione non possiamo prepararla. Senza quelli del registro dei viaggiatori, la legge non ci permette di ospitarti.</p>`],
      ['Per quanto tempo li conserviamo', `<ul><li>Registro dei viaggiatori: 3 anni dalla fine del soggiorno.</li><li>Prenotazioni e fatture: 6 anni, come richiede la legge commerciale spagnola.</li><li>Messaggi che non portano a una prenotazione: 1 anno al massimo.</li></ul>`],
      ['Chi altro li riceve', `<ul>
        <li>Beds24 GmbH (Germania), che gestisce le prenotazioni per nostro conto.</li>
        <li>Stripe, che elabora i pagamenti.</li>
        <li>Google, che ci fornisce il servizio di posta.</li>
        <li>WhatsApp Ireland Limited, se ci scrivi su WhatsApp.</li>
        <li>L'azienda che ospita il sito.</li>
        <li>La polizia catalana (Mossos d'Esquadra) e l'amministrazione fiscale, quando la legge lo richiede.</li>
      </ul><p>Non vendiamo i tuoi dati. Se prenoti su Booking.com o Airbnb, anche quei siti li trattano secondo la propria politica.</p>`],
      ["Dati fuori dall'Unione Europea", `<p>Stripe, Google, WhatsApp e alcuni servizi tecnici del sito possono trattare dati fuori dall'Unione Europea, per esempio negli Stati Uniti. In tal caso devono applicare le garanzie del Regolamento generale sulla protezione dei dati, come le clausole contrattuali tipo o il quadro UE-USA per la protezione dei dati.</p>`],
      ['I tuoi diritti', `<p>Puoi chiederci di vedere i tuoi dati, correggerli, cancellarli, limitarne l'uso, opporti al loro uso o riceverli in un formato trasferibile. Scrivi a {email} e ti risponderemo entro un mese.</p><p>Se la risposta non ti soddisfa, puoi presentare reclamo all'Agenzia spagnola per la protezione dei dati ({aepd}).</p>`],
      ['Minori', `<p>Possono prenotare solo le persone di almeno 18 anni. I dati degli ospiti con meno di 14 anni li fornisce l'adulto che viaggia con loro.</p>`],
      ['Modifiche', `<p>Se modifichiamo questa politica, pubblicheremo qui la nuova versione con la data.</p>`],
    ],
  },
  cookies: {
    lead: 'Questo sito non usa cookie pubblicitari né di analisi.',
    s: [
      ['Cosa sono', `<p>I cookie e le tecnologie simili, come la memoria del browser, salvano piccoli dati sul tuo dispositivo quando visiti un sito. Possono servire a ricordare la lingua, contare le visite o mostrare pubblicità.</p>`],
      ['Cosa salva questo sito', `<p>Usiamo solo la memoria del tuo browser, sempre nostra e solo per questo:</p>{store}`],
      ['Perché non ti chiediamo il permesso', `<p>La legge non lo richiede per ciò che è indispensabile né per le preferenze che scegli tu, come la lingua (articolo 22.2 della legge spagnola LSSI e guida sui cookie dell'AEPD). Se un giorno useremo cookie di analisi o di pubblicità, prima ti chiederemo il permesso e potrai dire di no.</p>`],
      ['Servizi esterni', `<p>Per mostrare alcune parti del sito, il tuo browser si collega a questi servizi, che ricevono il tuo indirizzo IP. Nel nostro ultimo controllo, nessuno salvava cookie da questo sito.</p><ul><li>Google Fonts: i caratteri.</li><li>Cloudflare (cdnjs) e OpenStreetMap: la mappa della pagina iniziale.</li><li>GitHub: l'hosting del sito e le recensioni.</li></ul><p>Per pagare passi alla pagina di Stripe, che usa i propri cookie. Lo fanno anche Google Maps e WhatsApp, se apri i loro link.</p>`],
      ['Come cancellarli', `<p>Puoi cancellare questi dati nelle impostazioni del browser, alla voce cookie o dati dei siti web. Il sito continuerà a funzionare, ma dimenticherà la lingua e la modalità di colore.</p>`],
    ],
  },
  condiciones: {
    lead: 'Cosa accetti quando prenoti un appartamento su questo sito.',
    brief: ['Paghi il {dep} alla prenotazione.', "Cancellazione gratuita fino a 7 giorni prima dell'arrivo.", 'Arrivo dalle {in}, partenza entro le {out}.', 'Vedi il prezzo totale prima di pagare.'],
    s: [
      ['A cosa si applicano', `<p>Alle prenotazioni fatte su questo sito a Breeze, Pare Claret e Fenals. L'alloggio è offerto da {company}, NIF {nif}.</p><p>Madagascar si affitta solo per 32 notti o più, direttamente con noi su WhatsApp.</p>`],
      ['Come si prenota', `<ol><li>Scegli le date e l'appartamento.</li><li>Inserisci i tuoi dati e controlli il riepilogo. Puoi tornare indietro e correggerli prima di pagare.</li><li>Paghi. La prenotazione è conclusa quando il pagamento è confermato.</li><li>Ricevi la conferma per e-mail entro 24 ore.</li></ol><p>Conserviamo una copia della prenotazione e puoi chiedercela. Si può prenotare in tutte le lingue del sito. Chi prenota deve avere almeno 18 anni.</p>`],
      ['Prezzo', `<p>Prima di pagare vedi il prezzo totale, tasse incluse. Comprende le notti, la pulizia finale, che dipende dall'appartamento, e la tassa di soggiorno.</p><p>La tassa di soggiorno è fissata dalla legge catalana per persona e per notte. Si paga dai 17 anni e per un massimo di 7 notti.</p>`],
      ['Pagamento', `<p>Alla prenotazione paghi il {dep} del totale, con carta o Bizum. Quando si paga il resto: {rest}.</p>`],
      ['Cancellazioni', `<ul><li>Fino a 7 giorni prima dell'arrivo: ti restituiamo tutto quello che hai pagato.</li><li>Meno di 7 giorni prima: {late}.</li></ul><p>Per cancellare, scrivi a {email} o su WhatsApp con il tuo codice di prenotazione. Il rimborso avviene con lo stesso mezzo di pagamento.</p><p>Trattandosi di un alloggio per date precise, non esiste il diritto di recesso di 14 giorni (articolo 103.l della legge spagnola sulla tutela dei consumatori).</p><p>Se non potessimo darti l'appartamento prenotato, ti avviseremmo il prima possibile e ti restituiremmo tutto, senza che tu perda gli altri diritti previsti dalla legge.</p>`],
      ['Arrivo e partenza', `<p>Arrivo dalle {in} e partenza entro le {out}. Ogni ospite deve fornirci i propri dati di identità per il registro dei viaggiatori, e chi ha più di 14 anni deve firmarlo. È un obbligo di legge.</p>`],
      ['Durante il soggiorno', `<ul><li>Non si può superare la capienza massima dell'appartamento.</li><li>Rispetta il riposo dei vicini e le regole dell'edificio. Se qualcuno viola le regole di base della convivenza, la normativa turistica catalana ci obbliga a chiedergli di andarsene subito.</li><li>Chi prenota risponde dei danni che vanno oltre il normale uso.</li><li>Se viaggi con un animale, chiedici prima di prenotare.</li></ul>`],
      ['Assistenza e reclami', `<p>Se qualcosa non va, chiamaci o scrivici: {phone}, {email}. Puoi anche inviare un reclamo per posta a {address}. Rispondiamo entro 15 giorni.</p><p>Puoi chiederci un modulo ufficiale di reclamo e rivolgerti all'Agenzia catalana dei consumatori ({acc}). Se vivi in un altro paese dell'Unione Europea, può aiutarti anche il Centro europeo consumatori del tuo paese.</p>`],
      ['Legge e lingua', `<p>Si applica la legge spagnola. Se sei un consumatore, mantieni la protezione prevista dalla legge del tuo paese. Se una traduzione non coincide con la versione spagnola, vale quella spagnola, salvo che ciò ti svantaggi come consumatore.</p>`],
    ],
  },
};
