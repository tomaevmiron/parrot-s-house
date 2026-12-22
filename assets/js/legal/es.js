/* Textos legales · español (versión de referencia). Los {datos} los rellena legal.js desde data.js */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'pendiente',
    draft: 'Texto en preparación. La web todavía no admite reservas reales y faltan los datos marcados como «pendiente».',
    updated: 'Última actualización: {date}',
    owner: ['Titular', 'NIF', 'Domicilio', 'Registro Mercantil', 'Correo', 'Teléfono y WhatsApp'],
    lic: ['Edificio', 'Apartamentos', 'N.º de registro'],
    storeHead: ['Nombre', 'Para qué sirve', 'Cuánto dura'],
    store: [
      ['ph_lang', 'Recuerda el idioma que eliges', 'Hasta que lo borres'],
      ['ph_theme', 'Recuerda si eliges el modo claro u oscuro', 'Hasta que lo borres'],
      ['ph_seen', 'Recuerda que ya has visto la animación de entrada', 'Hasta cerrar la pestaña'],
      ['ph_wing', 'Hace la transición de una página a otra', 'Hasta la página siguiente'],
      ['ph_pay', 'Conserva tu reserva mientras vas a la página de pago y vuelves', 'Hasta volver del pago o cerrar la pestaña'],
    ],
  },
  aviso: {
    lead: 'Quién está detrás de esta web y con qué reglas se usa.',
    s: [
      ['Titular de la web', `{owner}`],
      ['Licencias turísticas', `<p>Números de los apartamentos en el Registro de Turismo de Cataluña (Generalitat de Catalunya):</p>{licences}<p>Madagascar solo se alquila para estancias de 32 noches o más.</p>`],
      ['Uso de la web', `<p>Puedes consultar la web libremente. No la uses para nada ilegal ni intentes dañarla, y danos solo datos correctos.</p>`],
      ['Marca y contenidos', `<p>«Parrot's House» y su logotipo son marcas registradas en la Oficina Española de Patentes y Marcas (<a href="{tm}" target="_blank" rel="noopener">n.º 4.027.731 y 4.028.023</a>). Los textos, las fotos y el diseño no se pueden copiar ni usar con fines comerciales sin permiso.</p><p>Las reseñas de Google pertenecen a sus autores. Los datos del mapa son de los colaboradores de OpenStreetMap.</p>`],
      ['Información y enlaces', `<p>Revisamos los precios, las fotos y las descripciones para que sean correctos. Las distancias y los tiempos son aproximados. Si ves un error, escríbenos y lo corregimos.</p><p>La web enlaza a servicios como Google Maps o WhatsApp, que tienen sus propias condiciones.</p>`],
      ['Ley aplicable', `<p>Se aplica la ley española. Si eres consumidor, puedes acudir a los tribunales de tu domicilio.</p>`],
    ],
  },
  privacidad: {
    lead: 'Qué datos tuyos usamos, para qué y durante cuánto tiempo.',
    s: [
      ['Responsable de tus datos', `<p>{company}, NIF {nif}, {address}. Para cualquier asunto sobre tus datos, escribe a {email}.</p>`],
      ['Qué datos usamos y para qué', `<ul>
        <li><b>Reserva:</b> nombre, correo, teléfono, fechas, número de huéspedes, hora de llegada y lo que nos pidas. Los usamos para gestionar tu estancia. Base legal: el contrato contigo.</li>
        <li><b>Pago:</b> importe, fecha y estado del pago. Escribes la tarjeta en la página de Stripe y nosotros no vemos el número. Base legal: el contrato contigo.</li>
        <li><b>Registro de viajeros:</b> datos de identidad y de contacto de cada huésped, como el documento, la nacionalidad, la fecha de nacimiento y el domicilio, y datos de la estancia y del pago. La ley nos obliga a recogerlos y a comunicarlos a la policía. Base legal: obligación legal (Real Decreto 933/2021).</li>
        <li><b>Facturas e impuestos:</b> los datos que exige la ley. Base legal: obligación legal.</li>
        <li><b>Mensajes:</b> lo que nos cuentes por correo, teléfono o WhatsApp, para responderte. Base legal: tu petición y nuestro interés legítimo en atenderte.</li>
        <li><b>Visita a la web:</b> tu dirección IP y datos técnicos del navegador, que reciben el alojamiento de la web y los servicios externos que aparecen en la <a href="cookies.html">política de cookies</a>. Base legal: nuestro interés legítimo en que la web funcione y sea segura.</li>
      </ul><p>No usamos tus datos para publicidad, no creamos perfiles y no tomamos decisiones automáticas.</p>`],
      ['¿Es obligatorio darlos?', `<p>Sin los datos de la reserva no podemos prepararla. Sin los del registro de viajeros, la ley no nos permite alojarte.</p>`],
      ['Cuánto tiempo los guardamos', `<ul><li>Registro de viajeros: 3 años desde el final de la estancia.</li><li>Reservas y facturas: 6 años, como pide la ley mercantil.</li><li>Mensajes que no acaban en reserva: 1 año como máximo.</li></ul>`],
      ['Quién más los recibe', `<ul>
        <li>Beds24 GmbH (Alemania), que gestiona las reservas por encargo nuestro.</li>
        <li>Stripe, que procesa los pagos.</li>
        <li>Google, que nos da el servicio de correo.</li>
        <li>WhatsApp Ireland Limited, si nos escribes por WhatsApp.</li>
        <li>La empresa que aloja la web.</li>
        <li>Los Mossos d'Esquadra y la administración tributaria, cuando la ley lo exige.</li>
      </ul><p>No vendemos tus datos. Si reservas en Booking.com o Airbnb, esas webs también los tratan con su propia política.</p>`],
      ['Datos fuera de la Unión Europea', `<p>Stripe, Google, WhatsApp y algunos servicios técnicos de la web pueden tratar datos fuera de la Unión Europea, por ejemplo en Estados Unidos. En ese caso deben aplicar las garantías del Reglamento General de Protección de Datos, como las cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.</p>`],
      ['Tus derechos', `<p>Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o recibirlos en un formato que puedas llevarte. Escribe a {email} y te contestaremos en un mes como máximo.</p><p>Si no quedas conforme, puedes reclamar ante la Agencia Española de Protección de Datos ({aepd}).</p>`],
      ['Menores', `<p>Solo pueden reservar mayores de 18 años. Los datos de los menores de 14 años que se alojan los da el adulto que viaja con ellos.</p>`],
      ['Cambios', `<p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha.</p>`],
    ],
  },
  cookies: {
    lead: 'Esta web no usa cookies de publicidad ni de análisis.',
    s: [
      ['Qué son', `<p>Las cookies y otras tecnologías parecidas, como el almacenamiento del navegador, guardan pequeños datos en tu dispositivo cuando visitas una web. Pueden servir para recordar tu idioma, contar visitas o mostrar publicidad.</p>`],
      ['Qué guarda esta web', `<p>Solo usamos el almacenamiento de tu navegador, siempre propio y para esto:</p>{store}`],
      ['Por qué no te pedimos permiso', `<p>La ley no lo exige para lo imprescindible ni para las preferencias que eliges tú, como el idioma (artículo 22.2 de la LSSI y guía de cookies de la AEPD). Si algún día usamos cookies de análisis o de publicidad, antes te pediremos permiso y podrás decir que no.</p>`],
      ['Servicios externos', `<p>Para mostrar algunas partes de la web, tu navegador se conecta a estos servicios, que reciben tu dirección IP. En nuestra última revisión, ninguno guardaba cookies desde esta web.</p><ul><li>Google Fonts: los tipos de letra.</li><li>Cloudflare (cdnjs) y OpenStreetMap: el mapa de la portada.</li><li>GitHub: el alojamiento de la web y las reseñas.</li></ul><p>Al pagar pasas a la página de Stripe, que usa sus propias cookies. Google Maps y WhatsApp también lo hacen si abres sus enlaces.</p>`],
      ['Cómo borrarlo', `<p>Puedes borrar estos datos en los ajustes de tu navegador, en el apartado de cookies o datos de sitios web. La web seguirá funcionando, pero olvidará tu idioma y el modo de color.</p>`],
    ],
  },
  condiciones: {
    lead: 'Lo que aceptas al reservar un apartamento en esta web.',
    brief: ['Pagas el {dep} al reservar.', 'Cancelas gratis hasta 7 días antes de la llegada.', 'Entrada desde las {in} y salida hasta las {out}.', 'Ves el precio total antes de pagar.'],
    s: [
      ['A qué se aplican', `<p>A las reservas hechas en esta web en Breeze, Pare Claret y Fenals. El alojamiento lo ofrece {company}, NIF {nif}.</p><p>Madagascar solo se alquila para 32 noches o más, y se acuerda directamente con nosotros por WhatsApp.</p>`],
      ['Cómo se reserva', `<ol><li>Eliges las fechas y el apartamento.</li><li>Escribes tus datos y revisas el resumen. Puedes volver atrás y corregirlos antes de pagar.</li><li>Pagas. La reserva queda hecha cuando se confirma el pago.</li><li>Recibes la confirmación por correo en un máximo de 24 horas.</li></ol><p>Guardamos una copia de la reserva y puedes pedírnosla. Se puede reservar en cualquiera de los idiomas de la web. Quien reserva debe tener 18 años o más.</p>`],
      ['Precio', `<p>Antes de pagar ves el precio total con los impuestos incluidos. Suma las noches, la limpieza final, que depende del apartamento, y la tasa turística.</p><p>La tasa turística la fija la ley de Cataluña por persona y noche. Se paga a partir de los 17 años y por un máximo de 7 noches.</p>`],
      ['Pago', `<p>Al reservar pagas el {dep} del total, con tarjeta o Bizum. Cuándo se paga el resto: {rest}.</p>`],
      ['Cancelaciones', `<ul><li>Hasta 7 días antes de la llegada: te devolvemos todo lo que hayas pagado.</li><li>Con menos de 7 días: {late}.</li></ul><p>Para cancelar, escríbenos a {email} o por WhatsApp con tu código de reserva. Devolvemos el dinero por el mismo medio de pago.</p><p>Como es un alojamiento para unas fechas concretas, no existe el derecho de desistimiento de 14 días (artículo 103.l de la Ley General para la Defensa de los Consumidores y Usuarios).</p><p>Si no pudiéramos darte el apartamento reservado, te avisaríamos cuanto antes y te devolveríamos todo lo pagado, sin que pierdas los demás derechos que te da la ley.</p>`],
      ['Llegada y salida', `<p>Entrada desde las {in} y salida hasta las {out}. Cada huésped debe darnos sus datos de identidad para el registro de viajeros, y los mayores de 14 años deben firmarlo. Es una obligación legal.</p>`],
      ['Durante la estancia', `<ul><li>No se puede superar la capacidad máxima del apartamento.</li><li>Respeta el descanso de los vecinos y las normas del edificio. Si alguien incumple las normas básicas de convivencia, la normativa turística de Cataluña nos obliga a pedirle que se marche de inmediato.</li><li>Quien reserva responde de los daños que vayan más allá del uso normal.</li><li>Si viajas con mascota, pregúntanos antes de reservar.</li></ul>`],
      ['Ayuda y reclamaciones', `<p>Si algo falla, llámanos o escríbenos: {phone}, {email}. También puedes reclamar por carta a {address}. Contestamos en 15 días como máximo.</p><p>Puedes pedirnos una hoja oficial de reclamación y acudir a la Agència Catalana del Consum ({acc}). Si vives en otro país de la Unión Europea, también te ayuda el Centro Europeo del Consumidor de tu país.</p>`],
      ['Ley e idioma', `<p>Se aplica la ley española. Si eres consumidor, conservas la protección que te da la ley de tu país. Si una traducción no coincide con la versión en español, vale la española, salvo que eso te perjudique como consumidor.</p>`],
    ],
  },
};
