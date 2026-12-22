/* Textes légaux · français. Les {données} viennent de data.js. La version espagnole (es.js) sert de référence. */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'à compléter',
    draft: 'Texte en préparation. Le site n’accepte pas encore de vraies réservations et il manque les données marquées « à compléter ».',
    updated: 'Dernière mise à jour : {date}',
    owner: ['Titulaire', 'N° fiscal (NIF)', 'Siège social', 'Registre du commerce', 'E-mail', 'Téléphone et WhatsApp'],
    lic: ['Résidence', 'Appartements', 'N° d’enregistrement'],
    storeHead: ['Nom', 'À quoi ça sert', 'Durée'],
    store: [
      ['ph_lang', 'Retient la langue que vous choisissez', 'Jusqu’à ce que vous l’effaciez'],
      ['ph_theme', 'Retient si vous choisissez le mode clair ou sombre', 'Jusqu’à ce que vous l’effaciez'],
      ['ph_seen', 'Retient que vous avez déjà vu l’animation d’ouverture', 'Jusqu’à la fermeture de l’onglet'],
      ['ph_wing', 'Assure la transition d’une page à l’autre', 'Jusqu’à la page suivante'],
      ['ph_pay', 'Conserve votre réservation pendant que vous allez payer et revenez', 'Jusqu’au retour du paiement ou à la fermeture de l’onglet'],
    ],
  },
  aviso: {
    lead: 'Qui gère ce site et selon quelles règles il s’utilise.',
    s: [
      ['Titulaire du site', `{owner}`],
      ['Licences touristiques', `<p>Numéros des appartements au Registre du tourisme de Catalogne (Generalitat de Catalunya) :</p>{licences}<p>Madagascar se loue uniquement pour des séjours de 32 nuits ou plus.</p>`],
      ['Utilisation du site', `<p>Vous pouvez consulter le site librement. Ne l’utilisez pas à des fins illégales, n’essayez pas de l’endommager et donnez-nous uniquement des données exactes.</p>`],
      ['Marque et contenus', `<p>« Parrot's House » et son logo sont des marques déposées auprès de l’Office espagnol des brevets et des marques (<a href="{tm}" target="_blank" rel="noopener">n° 4.027.731 et 4.028.023</a>). Les textes, les photos et le design ne peuvent pas être copiés ni utilisés à des fins commerciales sans autorisation.</p><p>Les avis Google appartiennent à leurs auteurs. Les données de la carte viennent des contributeurs d’OpenStreetMap.</p>`],
      ['Informations et liens', `<p>Nous vérifions les prix, les photos et les descriptions pour qu’ils soient exacts. Les distances et les temps sont approximatifs. Si vous voyez une erreur, écrivez-nous et nous la corrigerons.</p><p>Le site renvoie vers des services comme Google Maps ou WhatsApp, qui ont leurs propres conditions.</p>`],
      ['Loi applicable', `<p>La loi espagnole s’applique. Si vous êtes consommateur, vous pouvez saisir les tribunaux de votre domicile.</p>`],
    ],
  },
  privacidad: {
    lead: 'Quelles données nous utilisons, pourquoi et pendant combien de temps.',
    s: [
      ['Responsable de vos données', `<p>{company}, NIF {nif}, {address}. Pour toute question sur vos données, écrivez à {email}.</p>`],
      ['Quelles données et pourquoi', `<ul>
        <li><b>Réservation :</b> nom, e-mail, téléphone, dates, nombre de personnes, heure d’arrivée et vos demandes. Elles servent à gérer votre séjour. Base légale : le contrat avec vous.</li>
        <li><b>Paiement :</b> montant, date et état du paiement. Vous saisissez votre carte sur la page de Stripe et nous ne voyons pas le numéro. Base légale : le contrat avec vous.</li>
        <li><b>Registre des voyageurs :</b> identité et coordonnées de chaque voyageur, comme la pièce d’identité, la nationalité, la date de naissance et l’adresse, ainsi que des données du séjour et du paiement. La loi nous oblige à les recueillir et à les transmettre à la police. Base légale : obligation légale (décret royal 933/2021).</li>
        <li><b>Factures et impôts :</b> les données exigées par la loi. Base légale : obligation légale.</li>
        <li><b>Messages :</b> ce que vous nous dites par e-mail, téléphone ou WhatsApp, pour vous répondre. Base légale : votre demande et notre intérêt légitime à vous répondre.</li>
        <li><b>Visite du site :</b> votre adresse IP et des données techniques du navigateur, reçues par l’hébergeur du site et par les services externes indiqués dans la <a href="cookies.html">politique de cookies</a>. Base légale : notre intérêt légitime à ce que le site fonctionne et soit sûr.</li>
      </ul><p>Nous n’utilisons pas vos données pour la publicité, nous ne créons pas de profils et ne prenons pas de décisions automatisées.</p>`],
      ['Est-ce obligatoire ?', `<p>Sans les données de réservation, nous ne pouvons pas la préparer. Sans celles du registre des voyageurs, la loi ne nous permet pas de vous héberger.</p>`],
      ['Durée de conservation', `<ul><li>Registre des voyageurs : 3 ans à compter de la fin du séjour.</li><li>Réservations et factures : 6 ans, comme l’exige le droit commercial.</li><li>Messages sans réservation : 1 an au maximum.</li></ul>`],
      ['Qui d’autre les reçoit', `<ul>
        <li>Beds24 GmbH (Allemagne), qui gère les réservations pour notre compte.</li>
        <li>Stripe, qui traite les paiements.</li>
        <li>Google, qui fournit notre messagerie.</li>
        <li>WhatsApp Ireland Limited, si vous nous écrivez sur WhatsApp.</li>
        <li>L’entreprise qui héberge le site.</li>
        <li>La police catalane (Mossos d'Esquadra) et l’administration fiscale, lorsque la loi l’exige.</li>
      </ul><p>Nous ne vendons pas vos données. Si vous réservez sur Booking.com ou Airbnb, ces sites les traitent aussi selon leur propre politique.</p>`],
      ['Données hors de l’Union européenne', `<p>Stripe, Google, WhatsApp et certains services techniques du site peuvent traiter des données hors de l’Union européenne, par exemple aux États-Unis. Dans ce cas, ils doivent appliquer les garanties du Règlement général sur la protection des données, comme les clauses contractuelles types ou le cadre de protection des données UE-États-Unis.</p>`],
      ['Vos droits', `<p>Vous pouvez nous demander d’accéder à vos données, de les corriger, de les effacer, d’en limiter l’usage, de vous y opposer ou de les recevoir dans un format réutilisable. Écrivez à {email} et nous vous répondrons dans un délai d’un mois.</p><p>Si la réponse ne vous convient pas, vous pouvez saisir l’Agence espagnole de protection des données ({aepd}).</p>`],
      ['Mineurs', `<p>Seules les personnes de 18 ans ou plus peuvent réserver. Les données des voyageurs de moins de 14 ans sont fournies par l’adulte qui les accompagne.</p>`],
      ['Modifications', `<p>Si nous modifions cette politique, nous publierons ici la nouvelle version avec sa date.</p>`],
    ],
  },
  cookies: {
    lead: 'Ce site n’utilise pas de cookies publicitaires ni de mesure d’audience.',
    s: [
      ['De quoi s’agit-il ?', `<p>Les cookies et les technologies similaires, comme le stockage du navigateur, enregistrent de petites données sur votre appareil quand vous visitez un site. Ils peuvent servir à retenir votre langue, à compter les visites ou à afficher de la publicité.</p>`],
      ['Ce que ce site enregistre', `<p>Nous utilisons seulement le stockage de votre navigateur, toujours en propre et pour ceci :</p>{store}`],
      ['Pourquoi nous ne demandons pas votre accord', `<p>La loi ne l’exige pas pour ce qui est indispensable ni pour les préférences que vous choisissez vous-même, comme la langue (article 22.2 de la loi espagnole LSSI et guide des cookies de l’AEPD). Si un jour nous utilisons des cookies de mesure ou de publicité, nous vous demanderons d’abord votre accord et vous pourrez refuser.</p>`],
      ['Services externes', `<p>Pour afficher certaines parties du site, votre navigateur se connecte à ces services, qui reçoivent votre adresse IP. Lors de notre dernière vérification, aucun n’enregistrait de cookies depuis ce site.</p><ul><li>Google Fonts : les polices de caractères.</li><li>Cloudflare (cdnjs) et OpenStreetMap : la carte de la page d’accueil.</li><li>GitHub : l’hébergement du site et les avis.</li></ul><p>Pour payer, vous passez sur la page de Stripe, qui utilise ses propres cookies. Google Maps et WhatsApp aussi, si vous ouvrez leurs liens.</p>`],
      ['Comment l’effacer', `<p>Vous pouvez effacer ces données dans les réglages de votre navigateur, à la rubrique cookies ou données de sites. Le site continuera de fonctionner, mais il oubliera votre langue et le mode de couleur.</p>`],
    ],
  },
  condiciones: {
    lead: 'Ce que vous acceptez en réservant un appartement sur ce site.',
    brief: ['Vous payez {dep} à la réservation.', 'Annulation gratuite jusqu’à 7 jours avant l’arrivée.', 'Arrivée à partir de {in}, départ avant {out}.', 'Vous voyez le prix total avant de payer.'],
    s: [
      ['À quoi elles s’appliquent', `<p>Aux réservations faites sur ce site à Breeze, Pare Claret et Fenals. L’hébergement est proposé par {company}, NIF {nif}.</p><p>Madagascar se loue uniquement pour 32 nuits ou plus, directement avec nous sur WhatsApp.</p>`],
      ['Comment réserver', `<ol><li>Vous choisissez les dates et l’appartement.</li><li>Vous saisissez vos données et vérifiez le récapitulatif. Vous pouvez revenir en arrière et les corriger avant de payer.</li><li>Vous payez. La réservation est faite une fois le paiement confirmé.</li><li>Vous recevez la confirmation par e-mail sous 24 heures.</li></ol><p>Nous gardons une copie de la réservation et vous pouvez nous la demander. Vous pouvez réserver dans toutes les langues du site. La personne qui réserve doit avoir 18 ans ou plus.</p>`],
      ['Prix', `<p>Avant de payer, vous voyez le prix total, taxes comprises. Il additionne les nuits, le ménage final, qui dépend de l’appartement, et la taxe de séjour.</p><p>La taxe de séjour est fixée par la loi catalane par personne et par nuit. Elle est due à partir de 17 ans et pour 7 nuits au maximum.</p>`],
      ['Paiement', `<p>À la réservation, vous payez {dep} du total, par carte ou Bizum. Quand payer le reste : {rest}.</p>`],
      ['Annulations', `<ul><li>Jusqu’à 7 jours avant l’arrivée : nous vous remboursons tout ce que vous avez payé.</li><li>Moins de 7 jours avant : {late}.</li></ul><p>Pour annuler, écrivez à {email} ou sur WhatsApp avec votre code de réservation. Le remboursement se fait par le même moyen de paiement.</p><p>Comme il s’agit d’un hébergement à des dates précises, il n’y a pas de droit de rétractation de 14 jours (article 103.l de la loi espagnole de protection des consommateurs).</p><p>Si nous ne pouvions pas vous donner l’appartement réservé, nous vous préviendrions au plus vite et vous rembourserions tout, sans que vous perdiez vos autres droits.</p>`],
      ['Arrivée et départ', `<p>Arrivée à partir de {in} et départ avant {out}. Chaque voyageur doit nous donner ses données d’identité pour le registre des voyageurs, et les plus de 14 ans doivent le signer. C’est une obligation légale.</p>`],
      ['Pendant le séjour', `<ul><li>La capacité maximale de l’appartement ne peut pas être dépassée.</li><li>Respectez le repos des voisins et les règles de l’immeuble. Si quelqu’un enfreint les règles de base de la vie en commun, la réglementation touristique catalane nous oblige à lui demander de partir immédiatement.</li><li>La personne qui réserve répond des dégâts qui dépassent l’usage normal.</li><li>Si vous voyagez avec un animal, demandez-nous avant de réserver.</li></ul>`],
      ['Aide et réclamations', `<p>En cas de problème, appelez-nous ou écrivez-nous : {phone}, {email}. Vous pouvez aussi envoyer une réclamation par courrier à {address}. Nous répondons sous 15 jours.</p><p>Vous pouvez nous demander un formulaire officiel de réclamation et vous adresser à l’Agence catalane de la consommation ({acc}). Si vous vivez dans un autre pays de l’Union européenne, le Centre européen des consommateurs de votre pays peut aussi vous aider.</p>`],
      ['Loi et langue', `<p>La loi espagnole s’applique. Si vous êtes consommateur, vous gardez la protection de la loi de votre pays. Si une traduction diffère de la version espagnole, c’est l’espagnole qui vaut, sauf si cela vous désavantage en tant que consommateur.</p>`],
    ],
  },
};
