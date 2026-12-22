/* Legal texts · English. {data} is filled in by legal.js from data.js. The Spanish version (es.js) is the reference. */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'pending',
    draft: 'Text in preparation. The website does not take real bookings yet, and the details marked “pending” are still missing.',
    updated: 'Last updated: {date}',
    owner: ['Owner', 'Tax number (NIF)', 'Registered address', 'Commercial Registry', 'Email', 'Phone and WhatsApp'],
    lic: ['Building', 'Apartments', 'Registration no.'],
    storeHead: ['Name', 'What it does', 'How long it lasts'],
    store: [
      ['ph_lang', 'Remembers the language you choose', 'Until you delete it'],
      ['ph_theme', 'Remembers whether you choose light or dark mode', 'Until you delete it'],
      ['ph_seen', 'Remembers that you have already seen the opening animation', 'Until you close the tab'],
      ['ph_wing', 'Runs the transition from one page to another', 'Until the next page'],
      ['ph_pay', 'Keeps your booking while you go to the payment page and come back', 'Until you return from paying or close the tab'],
    ],
  },
  aviso: {
    lead: 'Who is behind this website and the rules for using it.',
    s: [
      ['Website owner', `{owner}`],
      ['Tourist licences', `<p>Numbers of the apartments in the Tourism Registry of Catalonia (Generalitat de Catalunya):</p>{licences}<p>Madagascar is only rented for stays of 32 nights or more.</p>`],
      ['Using the website', `<p>You can browse the website freely. Do not use it for anything illegal or try to damage it, and only give us correct details.</p>`],
      ['Trademark and content', `<p>“Parrot's House” and its logo are trademarks registered with the Spanish Patent and Trademark Office (<a href="{tm}" target="_blank" rel="noopener">nos. 4.027.731 and 4.028.023</a>). The texts, photos and design may not be copied or used commercially without permission.</p><p>Google reviews belong to their authors. Map data is from OpenStreetMap contributors.</p>`],
      ['Information and links', `<p>We check prices, photos and descriptions so that they are correct. Distances and times are approximate. If you spot a mistake, write to us and we will fix it.</p><p>The website links to services such as Google Maps and WhatsApp, which have their own terms.</p>`],
      ['Applicable law', `<p>Spanish law applies. If you are a consumer, you can go to the courts where you live.</p>`],
    ],
  },
  privacidad: {
    lead: 'Which of your details we use, what for and for how long.',
    s: [
      ['Who is responsible for your data', `<p>{company}, NIF {nif}, {address}. For anything about your data, write to {email}.</p>`],
      ['What data we use and why', `<ul>
        <li><b>Booking:</b> name, email, phone, dates, number of guests, arrival time and any requests. We use them to manage your stay. Legal basis: our contract with you.</li>
        <li><b>Payment:</b> amount, date and status of the payment. You enter your card on Stripe's page and we never see the number. Legal basis: our contract with you.</li>
        <li><b>Guest register:</b> identity and contact details of each guest, such as ID document, nationality, date of birth and home address, plus details of the stay and the payment. The law requires us to collect them and send them to the police. Legal basis: legal obligation (Royal Decree 933/2021).</li>
        <li><b>Invoices and taxes:</b> the details required by law. Legal basis: legal obligation.</li>
        <li><b>Messages:</b> what you tell us by email, phone or WhatsApp, so that we can reply. Legal basis: your request and our legitimate interest in helping you.</li>
        <li><b>Visiting the website:</b> your IP address and technical browser data, received by the website host and the external services listed in the <a href="cookies.html">cookie policy</a>. Legal basis: our legitimate interest in keeping the website working and secure.</li>
      </ul><p>We do not use your data for advertising, build profiles or make automated decisions.</p>`],
      ['Do you have to give them?', `<p>Without the booking details we cannot prepare your booking. Without the guest register details, the law does not allow us to host you.</p>`],
      ['How long we keep them', `<ul><li>Guest register: 3 years from the end of the stay.</li><li>Bookings and invoices: 6 years, as commercial law requires.</li><li>Messages that do not lead to a booking: 1 year at most.</li></ul>`],
      ['Who else receives them', `<ul>
        <li>Beds24 GmbH (Germany), which manages bookings on our behalf.</li>
        <li>Stripe, which processes payments.</li>
        <li>Google, which provides our email service.</li>
        <li>WhatsApp Ireland Limited, if you write to us on WhatsApp.</li>
        <li>The company that hosts the website.</li>
        <li>The Catalan police (Mossos d'Esquadra) and the tax authorities, when the law requires it.</li>
      </ul><p>We do not sell your data. If you book through Booking.com or Airbnb, those websites also process your data under their own policies.</p>`],
      ['Data outside the European Union', `<p>Stripe, Google, WhatsApp and some of the website's technical services may process data outside the European Union, for example in the United States. In that case they must apply the safeguards of the General Data Protection Regulation, such as standard contractual clauses or the EU-US Data Privacy Framework.</p>`],
      ['Your rights', `<p>You can ask us to see your data, correct it, delete it, restrict its use, object to its use, or receive it in a format you can take elsewhere. Write to {email} and we will reply within one month.</p><p>If you are not satisfied, you can complain to the Spanish Data Protection Agency ({aepd}).</p>`],
      ['Minors', `<p>Only people aged 18 or over can book. The details of guests under 14 are given by the adult travelling with them.</p>`],
      ['Changes', `<p>If we change this policy, we will publish the new version here with its date.</p>`],
    ],
  },
  cookies: {
    lead: 'This website does not use advertising or analytics cookies.',
    s: [
      ['What they are', `<p>Cookies and similar technologies, such as browser storage, save small pieces of data on your device when you visit a website. They can be used to remember your language, count visits or show advertising.</p>`],
      ['What this website stores', `<p>We only use your browser's storage. It is always our own and only for this:</p>{store}`],
      ['Why we do not ask for permission', `<p>The law does not require it for what is strictly necessary or for preferences you choose yourself, such as the language (article 22.2 of the Spanish LSSI act and the AEPD cookie guide). If we ever use analytics or advertising cookies, we will ask you first and you will be able to say no.</p>`],
      ['External services', `<p>To show some parts of the website, your browser connects to these services, which receive your IP address. In our last check, none of them stored cookies from this website.</p><ul><li>Google Fonts: the typefaces.</li><li>Cloudflare (cdnjs) and OpenStreetMap: the map on the home page.</li><li>GitHub: website hosting and the reviews.</li></ul><p>When you pay, you go to Stripe's page, which uses its own cookies. So do Google Maps and WhatsApp if you open their links.</p>`],
      ['How to delete it', `<p>You can delete this data in your browser settings, under cookies or website data. The website will keep working, but it will forget your language and colour mode.</p>`],
    ],
  },
  condiciones: {
    lead: 'What you accept when you book an apartment on this website.',
    brief: ['You pay {dep} when you book.', 'Free cancellation up to 7 days before arrival.', 'Check-in from {in}, check-out by {out}.', 'You see the total price before paying.'],
    s: [
      ['What they apply to', `<p>Bookings made on this website at Breeze, Pare Claret and Fenals. The accommodation is provided by {company}, NIF {nif}.</p><p>Madagascar is only rented for 32 nights or more, arranged directly with us on WhatsApp.</p>`],
      ['How to book', `<ol><li>Choose your dates and apartment.</li><li>Enter your details and check the summary. You can go back and correct them before paying.</li><li>Pay. The booking is made once the payment is confirmed.</li><li>You receive the confirmation by email within 24 hours.</li></ol><p>We keep a copy of the booking and you can ask us for it. You can book in any of the website's languages. The person booking must be 18 or over.</p>`],
      ['Price', `<p>Before paying you see the total price with taxes included. It adds up the nights, the final cleaning, which depends on the apartment, and the tourist tax.</p><p>The tourist tax is set by Catalan law per person and night. It is paid from the age of 17 and for a maximum of 7 nights.</p>`],
      ['Payment', `<p>When you book you pay {dep} of the total, by card or Bizum. When the rest is paid: {rest}.</p>`],
      ['Cancellations', `<ul><li>Up to 7 days before arrival: we refund everything you have paid.</li><li>Less than 7 days before: {late}.</li></ul><p>To cancel, write to {email} or on WhatsApp with your booking code. We refund to the same payment method.</p><p>As this is accommodation for specific dates, there is no 14-day right of withdrawal (article 103.l of the Spanish consumer protection act).</p><p>If we could not give you the apartment you booked, we would tell you as soon as possible and refund everything you have paid, without affecting your other legal rights.</p>`],
      ['Arrival and departure', `<p>Check-in from {in} and check-out by {out}. Every guest must give us their identity details for the guest register, and guests over 14 must sign it. This is a legal obligation.</p>`],
      ['During your stay', `<ul><li>The apartment's maximum number of guests may not be exceeded.</li><li>Respect the neighbours' rest and the building's rules. If someone breaks the basic rules of coexistence, Catalan tourism rules require us to ask them to leave immediately.</li><li>The person who books is responsible for damage beyond normal use.</li><li>If you are travelling with a pet, ask us before booking.</li></ul>`],
      ['Help and complaints', `<p>If something goes wrong, call or write to us: {phone}, {email}. You can also send a complaint by post to {address}. We reply within 15 days.</p><p>You can ask us for an official complaint form and contact the Catalan Consumer Agency ({acc}). If you live in another European Union country, the European Consumer Centre in your country can also help you.</p>`],
      ['Law and language', `<p>Spanish law applies. If you are a consumer, you keep the protection given by the law of your country. If a translation does not match the Spanish version, the Spanish one applies, unless that puts you at a disadvantage as a consumer.</p>`],
    ],
  },
};
