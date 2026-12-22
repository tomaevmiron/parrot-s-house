/* Textos legais · português. Os {dados} vêm de data.js. A versão espanhola (es.js) é a de referência. */
PH.LEGAL_TEXT = {
  ui: {
    gap: 'por preencher',
    draft: 'Texto em preparação. O site ainda não aceita reservas reais e faltam os dados marcados como «por preencher».',
    updated: 'Última atualização: {date}',
    owner: ['Titular', 'N.º fiscal (NIF)', 'Sede', 'Registo comercial', 'E-mail', 'Telefone e WhatsApp'],
    lic: ['Edifício', 'Apartamentos', 'N.º de registo'],
    storeHead: ['Nome', 'Para que serve', 'Quanto dura'],
    store: [
      ['ph_lang', 'Lembra o idioma que escolhe', 'Até o apagar'],
      ['ph_theme', 'Lembra se escolhe o modo claro ou escuro', 'Até o apagar'],
      ['ph_seen', 'Lembra que já viu a animação de entrada', 'Até fechar o separador'],
      ['ph_wing', 'Faz a transição de uma página para outra', 'Até à página seguinte'],
      ['ph_pay', 'Guarda a sua reserva enquanto vai à página de pagamento e volta', 'Até voltar do pagamento ou fechar o separador'],
    ],
  },
  aviso: {
    lead: 'Quem está por trás deste site e com que regras se usa.',
    s: [
      ['Titular do site', `{owner}`],
      ['Licenças turísticas', `<p>Números dos apartamentos no Registo de Turismo da Catalunha (Generalitat de Catalunya):</p>{licences}<p>Madagascar só se aluga para estadias de 32 noites ou mais.</p>`],
      ['Uso do site', `<p>Pode consultar o site livremente. Não o use para nada ilegal, não tente danificá-lo e dê-nos apenas dados corretos.</p>`],
      ['Marca e conteúdos', `<p>«Parrot's House» e o seu logótipo são marcas registadas no Instituto Espanhol de Patentes e Marcas (<a href="{tm}" target="_blank" rel="noopener">n.º 4.027.731 e 4.028.023</a>). Os textos, as fotos e o design não podem ser copiados nem usados para fins comerciais sem autorização.</p><p>As avaliações do Google pertencem aos seus autores. Os dados do mapa são dos colaboradores do OpenStreetMap.</p>`],
      ['Informação e ligações', `<p>Verificamos os preços, as fotos e as descrições para que estejam corretos. As distâncias e os tempos são aproximados. Se vir um erro, escreva-nos e corrigimos.</p><p>O site tem ligações para serviços como o Google Maps ou o WhatsApp, que têm as suas próprias condições.</p>`],
      ['Lei aplicável', `<p>Aplica-se a lei espanhola. Se for consumidor, pode recorrer aos tribunais do local onde vive.</p>`],
    ],
  },
  privacidad: {
    lead: 'Que dados seus usamos, para quê e durante quanto tempo.',
    s: [
      ['Responsável pelos seus dados', `<p>{company}, NIF {nif}, {address}. Para qualquer assunto sobre os seus dados, escreva para {email}.</p>`],
      ['Que dados usamos e para quê', `<ul>
        <li><b>Reserva:</b> nome, e-mail, telefone, datas, número de hóspedes, hora de chegada e os seus pedidos. Servem para gerir a sua estadia. Base legal: o contrato consigo.</li>
        <li><b>Pagamento:</b> valor, data e estado do pagamento. Introduz o cartão na página da Stripe e nós não vemos o número. Base legal: o contrato consigo.</li>
        <li><b>Registo de viajantes:</b> dados de identidade e de contacto de cada hóspede, como o documento, a nacionalidade, a data de nascimento e a morada, e dados da estadia e do pagamento. A lei obriga-nos a recolhê-los e a comunicá-los à polícia. Base legal: obrigação legal (Real Decreto 933/2021).</li>
        <li><b>Faturas e impostos:</b> os dados exigidos por lei. Base legal: obrigação legal.</li>
        <li><b>Mensagens:</b> o que nos disser por e-mail, telefone ou WhatsApp, para lhe responder. Base legal: o seu pedido e o nosso interesse legítimo em ajudá-lo.</li>
        <li><b>Visita ao site:</b> o seu endereço IP e dados técnicos do navegador, recebidos pelo alojamento do site e pelos serviços externos indicados na <a href="cookies.html">política de cookies</a>. Base legal: o nosso interesse legítimo em que o site funcione e seja seguro.</li>
      </ul><p>Não usamos os seus dados para publicidade, não criamos perfis nem tomamos decisões automáticas.</p>`],
      ['É obrigatório dá-los?', `<p>Sem os dados da reserva não a podemos preparar. Sem os do registo de viajantes, a lei não nos permite alojá-lo.</p>`],
      ['Quanto tempo os guardamos', `<ul><li>Registo de viajantes: 3 anos desde o fim da estadia.</li><li>Reservas e faturas: 6 anos, como exige a lei comercial espanhola.</li><li>Mensagens que não acabam em reserva: 1 ano, no máximo.</li></ul>`],
      ['Quem mais os recebe', `<ul>
        <li>Beds24 GmbH (Alemanha), que gere as reservas por nossa conta.</li>
        <li>Stripe, que processa os pagamentos.</li>
        <li>Google, que nos fornece o serviço de e-mail.</li>
        <li>WhatsApp Ireland Limited, se nos escrever pelo WhatsApp.</li>
        <li>A empresa que aloja o site.</li>
        <li>A polícia catalã (Mossos d'Esquadra) e a administração fiscal, quando a lei o exige.</li>
      </ul><p>Não vendemos os seus dados. Se reservar no Booking.com ou no Airbnb, esses sites também os tratam segundo a sua própria política.</p>`],
      ['Dados fora da União Europeia', `<p>A Stripe, a Google, o WhatsApp e alguns serviços técnicos do site podem tratar dados fora da União Europeia, por exemplo nos Estados Unidos. Nesse caso, têm de aplicar as garantias do Regulamento Geral sobre a Proteção de Dados, como as cláusulas contratuais-tipo ou o Quadro de Privacidade de Dados UE-EUA.</p>`],
      ['Os seus direitos', `<p>Pode pedir-nos para ver os seus dados, corrigi-los, apagá-los, limitar o seu uso, opor-se a ele ou recebê-los num formato que possa levar consigo. Escreva para {email} e responderemos no prazo de um mês.</p><p>Se não ficar satisfeito, pode reclamar junto da Agência Espanhola de Proteção de Dados ({aepd}).</p>`],
      ['Menores', `<p>Só podem reservar pessoas com 18 anos ou mais. Os dados dos hóspedes com menos de 14 anos são dados pelo adulto que viaja com eles.</p>`],
      ['Alterações', `<p>Se alterarmos esta política, publicaremos aqui a nova versão com a data.</p>`],
    ],
  },
  cookies: {
    lead: 'Este site não usa cookies de publicidade nem de análise.',
    s: [
      ['O que são', `<p>Os cookies e tecnologias semelhantes, como o armazenamento do navegador, guardam pequenos dados no seu dispositivo quando visita um site. Podem servir para lembrar o idioma, contar visitas ou mostrar publicidade.</p>`],
      ['O que este site guarda', `<p>Usamos apenas o armazenamento do seu navegador, sempre próprio e só para isto:</p>{store}`],
      ['Porque não pedimos autorização', `<p>A lei não o exige para o que é indispensável nem para as preferências que escolhe, como o idioma (artigo 22.2 da lei espanhola LSSI e guia de cookies da AEPD). Se um dia usarmos cookies de análise ou de publicidade, pediremos primeiro a sua autorização e poderá recusar.</p>`],
      ['Serviços externos', `<p>Para mostrar algumas partes do site, o seu navegador liga-se a estes serviços, que recebem o seu endereço IP. Na nossa última verificação, nenhum guardava cookies a partir deste site.</p><ul><li>Google Fonts: os tipos de letra.</li><li>Cloudflare (cdnjs) e OpenStreetMap: o mapa da página inicial.</li><li>GitHub: o alojamento do site e as avaliações.</li></ul><p>Para pagar, passa para a página da Stripe, que usa os seus próprios cookies. O Google Maps e o WhatsApp também, se abrir as suas ligações.</p>`],
      ['Como apagar', `<p>Pode apagar estes dados nas definições do navegador, em cookies ou dados de sites. O site continuará a funcionar, mas esquecerá o idioma e o modo de cor.</p>`],
    ],
  },
  condiciones: {
    lead: 'O que aceita ao reservar um apartamento neste site.',
    brief: ['Paga {dep} ao reservar.', 'Cancelamento gratuito até 7 dias antes da chegada.', 'Entrada a partir das {in} e saída até às {out}.', 'Vê o preço total antes de pagar.'],
    s: [
      ['A que se aplicam', `<p>Às reservas feitas neste site em Breeze, Pare Claret e Fenals. O alojamento é oferecido por {company}, NIF {nif}.</p><p>Madagascar só se aluga por 32 noites ou mais, diretamente connosco pelo WhatsApp.</p>`],
      ['Como se reserva', `<ol><li>Escolhe as datas e o apartamento.</li><li>Introduz os seus dados e verifica o resumo. Pode voltar atrás e corrigi-los antes de pagar.</li><li>Paga. A reserva fica feita quando o pagamento é confirmado.</li><li>Recebe a confirmação por e-mail no prazo de 24 horas.</li></ol><p>Guardamos uma cópia da reserva e pode pedir-nos. Pode reservar em qualquer idioma do site. Quem reserva tem de ter 18 anos ou mais.</p>`],
      ['Preço', `<p>Antes de pagar vê o preço total com impostos incluídos. Soma as noites, a limpeza final, que depende do apartamento, e a taxa turística.</p><p>A taxa turística é fixada pela lei da Catalunha por pessoa e por noite. Paga-se a partir dos 17 anos e por um máximo de 7 noites.</p>`],
      ['Pagamento', `<p>Ao reservar paga {dep} do total, com cartão ou Bizum. Quando se paga o resto: {rest}.</p>`],
      ['Cancelamentos', `<ul><li>Até 7 dias antes da chegada: devolvemos tudo o que pagou.</li><li>Com menos de 7 dias: {late}.</li></ul><p>Para cancelar, escreva para {email} ou pelo WhatsApp com o seu código de reserva. Devolvemos o dinheiro pelo mesmo meio de pagamento.</p><p>Como é um alojamento para datas concretas, não existe o direito de livre resolução de 14 dias (artigo 103.l da lei espanhola de defesa do consumidor).</p><p>Se não pudéssemos dar-lhe o apartamento reservado, avisaríamos o mais cedo possível e devolveríamos tudo o que pagou, sem perder os outros direitos que a lei lhe dá.</p>`],
      ['Chegada e saída', `<p>Entrada a partir das {in} e saída até às {out}. Cada hóspede tem de nos dar os seus dados de identidade para o registo de viajantes, e os maiores de 14 anos têm de o assinar. É uma obrigação legal.</p>`],
      ['Durante a estadia', `<ul><li>Não se pode ultrapassar a capacidade máxima do apartamento.</li><li>Respeite o descanso dos vizinhos e as regras do edifício. Se alguém violar as regras básicas de convivência, as normas de turismo da Catalunha obrigam-nos a pedir que saia de imediato.</li><li>Quem reserva responde pelos danos que vão além do uso normal.</li><li>Se viajar com um animal de estimação, pergunte-nos antes de reservar.</li></ul>`],
      ['Ajuda e reclamações', `<p>Se algo falhar, ligue-nos ou escreva-nos: {phone}, {email}. Também pode reclamar por carta para {address}. Respondemos no prazo de 15 dias.</p><p>Pode pedir-nos um formulário oficial de reclamação e contactar a Agência Catalã do Consumo ({acc}). Se viver noutro país da União Europeia, o Centro Europeu do Consumidor do seu país também o pode ajudar.</p>`],
      ['Lei e idioma', `<p>Aplica-se a lei espanhola. Se for consumidor, mantém a proteção que a lei do seu país lhe dá. Se uma tradução não coincidir com a versão espanhola, vale a espanhola, salvo se isso o prejudicar como consumidor.</p>`],
    ],
  },
};
