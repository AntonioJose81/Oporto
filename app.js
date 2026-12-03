"use strict";

const places = {
  casa: {name:"Central Porto Haven", address:"Rua do Bonjardim 810, Porto", source:"https://www.booking.com/hotel/pt/b-haven-with-terrace-porto-velho-apt.es.html"},
  silo: {name:"Parking SiloAuto", address:"Rua Guedes de Azevedo 148, Porto", phone:"+351 220 966 555", source:"https://www.mobtporto.pt/estacionamento/parque-do-siloauto", note:"24 h · bono de 72 h por 50 €, sujeto a disponibilidad. Está a unos 5 minutos a pie del apartamento."},
  trindade: {name:"Parking Trindade", address:"Rua Fernandes Tomás 936, Porto", phone:"+351 918 089 608", source:"https://www.mobtporto.pt/estacionamento/parque-de-estacionamento-da-trindade", note:"Alternativa a SiloAuto, abierta 24 h."},
  froiz: {name:"Froiz Trindade Domus", address:"Av. dos Heróis e Mártires de Angola 49, Porto", source:"https://www.froiz.pt/localizador-de-lojas/", note:"Compra para las cenas. Sábado de 09:00 a 22:00."},
  bolhao: {name:"Mercado do Bolhão", address:"Rua Formosa 322, Porto", phone:"+351 223 326 024", source:"https://mercadobolhao.pt/noticias/2026/11/25/mercado-do-bolhao-com-programacao-especial-dedicada-ao-natal/"},
  batalha: {name:"Mercado de Navidad de Batalha", address:"Praça da Batalha, Porto", source:"https://www.timeout.pt/porto/pt/compras/mercado-de-natal-na-praca-da-batalha"},
  aliados: {name:"Árbol de Navidad de Aliados", address:"Praça do General Humberto Delgado, Porto", source:"https://www.agenda-porto.pt/page/natal-no-porto-2026/"},
  cordoaria: {name:"Largo do Amor de Perdição", address:"Largo Amor de Perdição, Porto", source:"https://www.agenda-porto.pt/evento/0612-natal-em-movimento/"},
  sensorial: {name:"Sala de regulación sensorial", address:"Largo Amor de Perdição, Porto", source:"https://www.agoraporto.pt/noticias/natal-do-porto-estreia-espaco-de-regulacao-sensorial-para-criancas-neurodivergentes", note:"Sala municipal gratuita y espacio de juego. Horario concreto pendiente de confirmar."},
  fantasia: {name:"Praça da Fantasia", address:"Praça de Mouzinho de Albuquerque, Porto", source:"https://www.agenda-porto.pt/evento/praca-da-fantasia/"},
  acuario: {name:"SEA LIFE Porto", address:"1ª Rua Particular do Castelo do Queijo, Porto", phone:"+351 226 190 400", reserve:"https://www.visitsealife.com/porto/visitar/bilhetes-e-passes/bilhetes/", source:"https://www.visitsealife.com/porto/descobrir/agenda-eventos/pai-natal-dos-oceanos/", note:"Acceso con carrito y aparcamiento subterráneo en la rotonda del Castelo do Queijo."},
  brasao: {name:"Brasão Aliados", address:"Rua de Ramalho Ortigão 28, Porto", phone:"+351 934 158 672", reserve:"https://www.brasao.pt/pt/reserva", note:"Francesinha, petiscos y menú infantil."},
  musica: {name:"Restaurante Casa da Música", address:"Avenida da Boavista 604–610, Porto", gps:"Casa da Música, Avenida da Boavista 604, Porto", phone:"+351 961 201 559", source:"https://casadamusica.com/restaurante-casa-da-musica/", note:"Reserva por teléfono. Abre el lunes al mediodía."},
  bom: {name:"Mercado Bom Sucesso", address:"Praça do Bom Sucesso 74–90, Porto", gps:"Mercado Bom Sucesso, Porto", source:"https://www.mercadobomsucesso.pt/", note:"Alternativa al restaurante del lunes, con varias propuestas de comida."},
  abadia: {name:"Abadia do Porto", address:"Rua do Ateneu Comercial do Porto 22–24, Porto", gps:"Abadia do Porto, Rua do Ateneu Comercial do Porto 22, Porto", phone:"+351 22 200 8757", source:"https://www.abadiadoporto.com/", note:"Cocina portuguesa. El sábado sirven comidas desde las 12:00."},
  gallo: {name:"Gallo Grigio Forneria", address:"Travessa Bonjardim 24, Porto", phone:"+351 925 791 006", reserve:"https://gallogrigio.pt/forneria/", note:"Pizza napolitana. Confirmar horario del martes festivo."},
  lello: {name:"Livraria Lello", address:"Rua das Carmelitas 144, Porto", phone:"+351 22 200 2037", reserve:"https://livrarialello.pt/pt/como-visitar-a-livraria-lello", note:"A unos 16–18 minutos andando desde el apartamento. El interior no admite carritos."},
  bento: {name:"Estación de São Bento", address:"Praça de Almeida Garrett, Porto"},
  se: {name:"Catedral de Oporto (Sé)", address:"Terreiro da Sé, Porto", source:"https://www.diocese-porto.pt/pt/catedral-do-porto/"},
  ribeira: {name:"Praça da Ribeira", address:"Praça da Ribeira, Porto", note:"La vuelta al apartamento es cuesta arriba. Calcula unos 30 minutos con carrito."},
  carlos: {name:"Praça de Carlos Alberto", address:"Praça de Carlos Alberto, Porto", source:"https://www.agenda-porto.pt/evento/0612-teleduendes-praca-carlos-alberto/"},
  cardosas: {name:"Praça das Cardosas", address:"Praça das Cardosas, Porto", source:"https://www.agenda-porto.pt/evento/0712-coros-pela-cidade/"},
  barcoRibeira: {name:"Embarque de los Seis Puentes · Ribeira", address:"Cais da Ribeira, Porto", gps:"Cais da Ribeira, Porto", reserve:"https://www.cruzeiros-douro.pt/en/departures-from-porto/6-bridges-cruise", note:"El muelle tiene varios operadores. Revisa el puesto indicado en tu bono."},
  barcoGaia: {name:"Embarque de los Seis Puentes · Gaia", address:"Cais de Gaia, Avenida de Diogo Leite, Vila Nova de Gaia", reserve:"https://www.cruzeiros-douro.pt/en/departures-from-porto/6-bridges-cruise", note:"Revisa el puesto de embarque indicado en tu bono."},
  clerigos: {name:"Torre dos Clérigos", address:"Rua de São Filipe de Nery, Porto", phone:"+351 222 001 729", source:"https://www.visitportugal.com/en/content/torre-dos-clerigos", reserve:"https://loja.torredosclerigos.pt/products/bilhete-clerigos-2025-out-dez"},
  morro: {name:"Jardim do Morro", address:"Jardim do Morro, Vila Nova de Gaia", source:"https://www.gaiacultura.pt/sitios/jardim-do-morro/"},
  teleferico: {name:"Teleférico de Gaia · estación superior", address:"Teleférico de Gaia, Jardim do Morro, Vila Nova de Gaia", source:"https://gaiacablecar.com/es/precios-y-horarios/"},
  cristal: {name:"Jardines del Palácio de Cristal", address:"Jardins do Palácio de Cristal, Rua de Dom Manuel II, Porto", source:"https://visitporto.travel/pt-PT/poi/5cd04b48f979e000016c560f"},
  descobrimentos: {name:"World of Discoveries", address:"Rua de Miragaia 106, Porto", phone:"+351 220 439 770", source:"https://www.worldofdiscoveries.com/contacto/?lang=es"},
  tranvia: {name:"Tranvía histórico · parada Infante", address:"Elétrico 1 Infante, Rua do Infante Dom Henrique, Porto", source:"https://stcp.pt/uploads/alteracoes-de-servico/1_Horarios_sentido_PasseioAlegre.pdf"},
  guedes: {name:"Casa Guedes Rooftop", address:"Praça dos Poveiros 76, Porto", source:"https://casaguedes.pt/espacos/"},
  tourLiberdade: {name:"Estatua de Pedro IV", address:"Monumento a Dom Pedro IV, Praça da Liberdade, Porto", reserve:"https://www.portowalkers.pt/free-tour-oporto", note:"Porto Walkers · paraguas rojo. Llega 10 minutos antes."},
  tourVandoma: {name:"Calçada de Vandoma · muralla primitiva", address:"Muralha Primitiva, Calçada de Vandoma, Porto", reserve:"https://www.oporto.es/actividades/free-tour-oporto/", note:"Nómadas · el bono indica cómo reconocer al guía."},
  tourBatalha: {name:"Praça da Batalha · punto de encuentro", address:"Praça da Batalha, Rua de Augusto Rosa, Porto", reserve:"https://www.viabam.com/es/oporto/tours/free-tour-ribeira-oporto-OPO00477", note:"Paseando por Europa · bandera verde azulada."},
  puente: {name:"Puente de Don Luis I · acceso superior", address:"Avenida Vimara Peres, Porto", gps:"Ponte Luís I, Avenida Vimara Peres, Porto"}
};

const days = [
  {day:"Sábado", date:"5 dic", title:"Llegada, compra y primeras luces", items:[
    {time:"11:00–13:00", type:"Si llegáis temprano", title:"Papá Noel y taller de juguetes", place:"bolhao", desc:"Taller de madera a partir de 3 años, 15 plazas por orden de llegada. Si llegáis después, podéis dejar la carta y hacer una foto en el trineo.", source:"https://www.agenda-porto.pt/evento/0412-aprender-a-brincar-constroi-e-pinta-o-teu-brinquedo/"},
    {time:"12:30", type:"Comida opcional", title:"Cocina portuguesa en Abadia", place:"abadia", desc:"Solo si llegáis para comer. Conviene llamar antes."},
    {time:"Desde 16:00", type:"Alojamiento", title:"Llegada al apartamento", place:"casa", desc:"Usad SiloAuto si necesitáis dejar el coche. Consultad el número de portal en las instrucciones de entrada."},
    {time:"Por la tarde", type:"Compra", title:"Compra para cenar en casa", place:"froiz", desc:"El sábado abre de 09:00 a 22:00."},
    {time:"Al anochecer", type:"Paseo", title:"Árbol de Navidad y luces de Aliados", place:"aliados", desc:"Paseo corto desde el apartamento. Si os queda energía, podéis seguir hasta el mercado de la Praça da Batalha."}
  ]},
  {day:"Domingo", date:"6 dic", title:"Teatro infantil y cabalgata", items:[
    {time:"11:00", type:"Gratis", title:"Teatro infantil · Um Lugar Desconhecido", place:"cordoaria", desc:"En Largo do Amor de Perdição, cerca de Clérigos. Podéis cambiarlo por Lello o por el barco de las 10:30, sujeto a plazas. Consultad los detalles en Visitas.", source:"https://www.agenda-porto.pt/en/evento/0612-um-lugar-desconhecido/"},
    {time:"12:30", type:"Mesa propuesta", title:"Comer en Brasão Aliados", place:"brasao", desc:"Pedid mesa para cinco, trona y sitio para el carrito."},
    {time:"17:00", type:"Gratis", title:"Cabalgata · Natal em Movimento", place:"cordoaria", desc:"Sale del largo y termina en el árbol de Aliados. Lleva música en directo. En el punto de salida también hay una sala gratuita de regulación sensorial.", source:"https://www.agenda-porto.pt/evento/0612-natal-em-movimento/"}
  ]},
  {day:"Lunes", date:"7 dic", title:"Tren navideño y Papá Noel bajo el agua", items:[
    {time:"11:00", type:"Entrada libre al recinto", title:"Praça da Fantasia", place:"fantasia", desc:"Tren de Navidad, carruseles y casita de Papá Noel en la Rotunda da Boavista. Las atracciones tienen sus propias condiciones."},
    {time:"12:30", type:"Mesa propuesta", title:"Comer en Casa da Música", place:"musica", desc:"Junto a la feria de Boavista. El Mercado Bom Sucesso es una alternativa flexible."},
    {time:"15:00", type:"Entrada de pago", title:"SEA LIFE y Papá Noel buceador", place:"acuario", desc:"Llegada sugerida a las 15:00. El buceo está anunciado para las 16:00. Se puede acceder con carrito."}
  ]},
  {day:"Martes", date:"8 dic", title:"Última mañana y regreso", items:[
    {time:"Hasta 11:00", type:"Salida", title:"Dejar el apartamento", place:"casa", desc:"Si os quedáis a comer, podéis dejar las maletas en el coche antes del último paseo."},
    {time:"11:00", type:"Gratis", title:"Estrellas de Navidad o Árvore Menina", place:"cordoaria", desc:"Dos propuestas infantiles gratuitas en el mismo largo. Elegid una según la hora de salida; el taller también tiene sesión de 15:00 a 18:00.", source:"https://www.agenda-porto.pt/evento/812-oficina-porto-ambiente/"},
    {time:"12:30", type:"Comida opcional", title:"Pizza en Gallo Grigio Forneria", place:"gallo", desc:"Si salís después de comer, confirmad la apertura del festivo al reservar."}
  ]}
];

const routes = [
  {name:"Luces del centro", desc:"Apartamento · Mercado do Bolhão · Praça da Batalha · Aliados", start:"casa", end:"aliados", stops:["bolhao","batalha"], mode:"walking"},
  {name:"Lello y paseo hasta el río", desc:"Apartamento · Lello · São Bento · Sé · Ribeira. La bajada tiene pendientes.", start:"casa", end:"ribeira", stops:["lello","bento","se"], mode:"walking"},
  {name:"De la feria al acuario", desc:"Praça da Fantasia · SEA LIFE. Para el lunes, después de comer.", start:"fantasia", end:"acuario", mode:"driving"},
  {name:"Miradores del Duero", desc:"São Bento · Sé · tablero superior del puente · Jardim do Morro.", start:"bento", end:"morro", stops:["se","puente"], mode:"walking"},
  {name:"Del apartamento al embarque", desc:"Central Porto Haven · Cais da Ribeira. Unos 22–26 min a pie.", start:"casa", end:"barcoRibeira", mode:"walking"},
  {name:"Del garaje al apartamento", desc:"SiloAuto · Central Porto Haven. Unos 5 minutos a pie.", start:"silo", end:"casa", mode:"walking"}
];

const types = {
  navidad: "Navidad",
  taller: "Talleres",
  espectaculo: "Espectáculos",
  visitar: "Visitas y paseos",
  barcos: "Paseos en barco",
  tours: "Free tours",
  comer: "Comer y comprar"
};

const discovery = [
  {title:"Papá Noel en Bolhão", kind:"navidad", when:{5:"11:00–13:00"}, place:"bolhao", free:true, desc:"Encuentro con Papá Noel, cartas y foto en el trineo.", source:"https://www.agenda-porto.pt/evento/0512-pai-natal-no-bolhao/"},
  {title:"Taller de juguetes de madera", kind:"taller", when:{5:"11:00–13:00"}, place:"bolhao", free:true, desc:"Montar y pintar un juguete. Desde 3 años, 15 plazas por orden de llegada.", source:"https://www.agenda-porto.pt/evento/0412-aprender-a-brincar-constroi-e-pinta-o-teu-brinquedo/"},
  {title:"Cabalgata · Natal em Movimento", kind:"espectaculo", when:{6:"17:00",8:"17:00"}, place:"cordoaria", free:true, desc:"Música en directo y personajes navideños. Sale del largo y termina en Aliados.", source:"https://www.agenda-porto.pt/evento/0612-natal-em-movimento/", byDay:{8:"https://www.agenda-porto.pt/evento/0812-natal-em-movimento/"}},
  {title:"Tren navideño y carruseles", kind:"navidad", when:{5:"Desde 11:00",6:"Desde 11:00",7:"Desde 11:00",8:"Desde 11:00"}, place:"fantasia", desc:"Feria de Boavista y casita de Papá Noel. Entrada libre al recinto, atracciones con sus propias condiciones.", aliases:"feria tiovivo columpios hielo"},
  {title:"Papá Noel buceador", kind:"navidad", when:{5:"16:00",6:"16:00",7:"16:00",8:"16:00"}, place:"acuario", desc:"Buceo navideño en el acuario. Entrada de pago. Accesible con carrito.", aliases:"lluvia interior aventura acuática"},
  {title:"Luces y árbol de Aliados", kind:"navidad", when:{5:"Al anochecer",6:"Al anochecer",7:"Al anochecer",8:"Al anochecer"}, place:"aliados", free:true, desc:"Paseo por el centro para ver el árbol de Navidad de Oporto."},
  {title:"Mercado de Navidad de Batalha", kind:"navidad", when:{5:"Desde 10:00",6:"Desde 10:00",7:"Desde 10:00",8:"Desde 10:00"}, place:"batalha", free:true, desc:"Puestos de artesanía, juguetes, dulces y comida. Entrada libre."},
  {title:"Teatro infantil · Um Lugar Desconhecido", kind:"espectaculo", when:{6:"11:00"}, place:"cordoaria", free:true, desc:"Una historia para familias en Largo do Amor de Perdição.", source:"https://www.agenda-porto.pt/en/evento/0612-um-lugar-desconhecido/"},
  {title:"Teleduendes", kind:"espectaculo", when:{6:"15:00"}, place:"carlos", free:true, desc:"Tres duendes de Papá Noel y un espectáculo de circo itinerante."},
  {title:"Adornos de Navidad en barro", kind:"taller", when:{6:"11:00–13:00 y 15:00–18:00"}, place:"cordoaria", free:true, desc:"Diseñar, modelar y pintar un adorno. A partir de 4 años, con un adulto.", source:"https://www.agenda-porto.pt/evento/0612-enfeites-de-natal-em-barro/"},
  {title:"Coros navideños", kind:"espectaculo", when:{7:"18:00"}, place:"cardosas", free:true, desc:"Música en directo en el Urban Market de la Praça das Cardosas."},
  {title:"Estrellas de Navidad", kind:"taller", when:{8:"11:00–13:00 y 15:00–18:00"}, place:"cordoaria", free:true, desc:"Taller infantil de decoración con materiales reutilizados.", source:"https://www.agenda-porto.pt/evento/812-oficina-porto-ambiente/"},
  {title:"Árvore Menina", kind:"espectaculo", when:{8:"11:00"}, place:"cordoaria", free:true, desc:"Espectáculo infantil con canciones, plantas y animales.", source:"https://www.agenda-porto.pt/en/evento/0812-arvore-menina/"},
  {kind:"visitar", place:"lello", aliases:"librería libros Harry Potter interior lluvia"},
  {kind:"visitar", place:"bento", free:true, desc:"Azulejos y vestíbulo histórico. A unos 13 minutos a pie desde el apartamento."},
  {kind:"visitar", place:"se", free:true, desc:"Mirador y exterior de la catedral. La visita interior puede tener entrada."},
  {kind:"visitar", place:"ribeira", free:true, aliases:"rio duero paseo"},
  {kind:"visitar", place:"puente", free:true, desc:"Vistas sobre el Duero desde el tablero superior."},
  {kind:"visitar", place:"sensorial", free:true, aliases:"pausa tranquila accesibilidad regulación ruido"},
  {kind:"comer", place:"brasao", aliases:"francesinha menú infantil comida niños"},
  {kind:"comer", place:"gallo", aliases:"pizza pizzería niño"},
  {kind:"comer", place:"musica"},
  {kind:"comer", place:"abadia"},
  {kind:"comer", place:"bom"},
  {kind:"comer", place:"froiz", aliases:"supermercado compras cena cenas"},
  {kind:"barcos", place:"barcoRibeira", aliases:"crucero barco duero seis puentes rabelo embarcadero"},
  {kind:"barcos", place:"barcoGaia", aliases:"crucero barco duero seis puentes rabelo embarcadero"},
  {kind:"visitar", place:"clerigos", aliases:"torre monumento"},
  {kind:"visitar", place:"morro", free:true, aliases:"mirador jardín gaia"},
  {kind:"visitar", place:"cristal", free:true, aliases:"parque infantil jardines"},
  {kind:"visitar", place:"teleferico", aliases:"funicular cabina gaia"},
  {kind:"visitar", place:"descobrimentos", aliases:"museo barco lluvia"},
  {kind:"visitar", place:"tranvia", aliases:"tranvía eléctrico histórico foz"},
  {kind:"comer", place:"guedes", aliases:"fritos petiscos croquetas rissóis bolinhos bacalao"}
];

function searchKey(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function renderDiscovery() {
  const tokens = searchKey(byId("discover-search").value).trim().split(/\s+/).filter(Boolean);
  const day = byId("discover-day").value;
  const kind = byId("discover-kind").value;
  const free = byId("discover-free").checked;
  const results = discovery.filter(item => {
    const place = places[item.place];
    const haystack = searchKey([item.title, item.desc, item.aliases, place.name, place.address, place.note, types[item.kind]].filter(Boolean).join(" "));
    return (!day || item.when?.[day]) && (!kind || item.kind === kind) && (!free || item.free)
      && tokens.every(token => haystack.includes(token));
  });
  byId("discover-count").textContent = results.length === 1 ? "1 resultado" : results.length + " resultados";
  byId("discover-reset").hidden = !tokens.length && !day && !kind && !free;
  byId("discover-results").innerHTML = results.length ? results.map(item => {
    const place = places[item.place];
    const schedule = [types[item.kind], item.free ? "Gratis" : ""];
    if (item.when) schedule.push(day ? day + " dic · " + item.when[day] : Object.keys(item.when).join(", ") + " dic · " + Object.values(item.when)[0]);
    const official = item.byDay?.[day] || item.source || place.source;
    return `<article class="compact discover-result">
      <p class="result-kicker">${schedule.filter(Boolean).join(" · ")}</p>
      <h3>${item.title || place.name}</h3>
      <p>${item.desc || place.note || place.address}</p>
      <div class="actions">${focusMap(item.place)}${gps(item.place)}${official ? external(official,"Información") : ""}
      ${place.reserve ? external(place.reserve, ["acuario","lello"].includes(item.place) ? "Entradas" : "Reservar") : ""}</div>
    </article>`;
  }).join("") : '<p>No hay resultados con esos filtros. Prueba otro término o día.</p>';
}

const tourPayment = "Reserva a 0 € · aportación libre al guía al terminar";
const freeTours = [
  {group:"tours", place:"tourLiberdade", title:"Oporto clásico · Porto Walkers", hours:"Horario publicado · 10:45 · unas 3 h · español", times:"10:45", cost:tourPayment, desc:"Encuentro en Praça da Liberdade, junto a la estatua de Pedro IV. Paraguas rojo. Pasa por São Bento, la Sé y Ribeira.", hint:"Es el más largo. Si vais con carrito, consultad el tramo de Barredo y si se puede completar sin escaleras.", bookingLabel:"Ver plazas y reservar"},
  {group:"tours", place:"tourVandoma", title:"Oporto esencial · Nómadas", hours:"Horarios publicados · 10:15, 11:15 y 16:15 · español", times:"10:15, 11:15 y 16:15", cost:tourPayment, desc:"Encuentro en Calçada de Vandoma, junto a la muralla. Pasa por São Bento y Bolhão y termina cerca de Clérigos.", hint:"La descripción anuncia unas 2 h 30 min, aunque la cabecera de la ficha indica otra duración. Confirma la duración y la hora en el bono. Las 10:15 del domingo encajan antes de la cabalgata, si hay plaza.", bookingLabel:"Ver plazas y reservar"},
  {group:"tours", place:"tourBatalha", title:"Ribeira y casco antiguo · Paseando por Europa", hours:"Horarios publicados · 11:00 y 16:30 · 2 h 30 min · español", times:"11:00 y 16:30", cost:tourPayment, desc:"Encuentro en Praça da Batalha. Busca la bandera verde azulada. Baja desde la ciudad alta hacia la Ribeira.", hint:"Hay bajadas y adoquines. Si queréis hacer el crucero después, elegid la mañana y confirmad el embarque de la tarde.", bookingLabel:"Ver plazas y reservar"}
];

const visitCategories = {
  todos: "Todo",
  barcos: "Barcos",
  tours: "Free tours",
  iconos: "Imprescindibles",
  familia: "Con niños",
  comer: "Petiscos"
};

const visits = [
  ...freeTours,
  {group:"barcos", place:"barcoRibeira", title:"Crucero de los Seis Puentes · Ribeira", hours:"Invierno · 10:00–12:00 y 14:00–16:00 · cada 30 min", cost:"50 min · 20 € adulto · 10 € de 4 a 12 · hasta 3 años gratis", desc:"La salida más directa desde el apartamento. El barco rabelo regresa al mismo muelle. Calcula 22–26 min a pie hasta la Ribeira.", hint:"Para el domingo 6, encaja la salida de las 10:30 en lugar del teatro, con margen para la comida y la cabalgata. Confirma la hora y si hay que plegar el carrito. El bono del operador que publica estos horarios se canjea en el muelle, sujeto a plazas.", bookingLabel:"Ver horarios y reservar", info:"https://www.cruzeiros-douro.pt/en/departures-from-porto/6-bridges-cruise"},
  {group:"barcos", place:"barcoGaia", title:"Crucero de los Seis Puentes · Gaia", hours:"Invierno · 10:00–12:00 y 14:00–16:00 · cada 30 min", cost:"50 min · 18 € adulto · 9 € de 4 a 12 · hasta 3 años gratis", desc:"El mismo tipo de paseo desde la otra orilla, útil si ya estáis en Gaia. El bono se canjea en el muelle y la hora queda sujeta a plazas.", hint:"Desde el tablero superior del puente, podéis bajar desde Jardim do Morro en el teleférico. Mirad en el bono el puesto de embarque exacto.", bookingLabel:"Ver horarios y reservar"},
  {group:"iconos", place:"bento", hours:"Vestíbulo de la estación · visita breve", cost:"Gratis · 13 min a pie", desc:"Los murales de azulejos están en el vestíbulo. Con niños, es una parada fácil para mirar los dibujos y seguir hacia la Sé."},
  {group:"iconos", place:"lello", hours:"Todos los días · 09:00–19:00", cost:"Entrada con hora · 16–18 min a pie", desc:"La librería y su escalera están muy cerca de Clérigos. Hasta los 3 años inclusive la entrada es gratuita con justificante de edad.", hint:"No admiten carrito. Si vais los cinco, contad con llevar al bebé en brazos o en portabebés.", info:"https://livrarialello.pt/faqs/"},
  {group:"iconos", place:"clerigos", hours:"Torre · 09:00–19:00 · museo hasta las 18:00", cost:"Billete Torre y Museo · 10 €", desc:"Una de las mejores vistas del centro. Para subir hay más de 200 escalones.", hint:"Con carrito, haría solo el exterior y la plaza, o subiría por turnos."},
  {group:"iconos", place:"se", hours:"Interior en invierno · 09:00–17:30", cost:"Mirador exterior gratis · 18–21 min a pie", desc:"El Terreiro da Sé tiene vistas sobre los tejados. Podéis hacer solo la plaza exterior si vais justos o seguir desde allí hacia el puente.", hint:"Hay pendiente y adoquines. La catedral anuncia misa a las 11:00."},
  {group:"iconos", place:"puente", title:"Puente de Don Luis I y Jardim do Morro", hours:"Paseo exterior · mejor con luz", cost:"Gratis · 20–23 min a pie hasta el acceso superior", desc:"Cruzad por el tablero superior y descansad en el jardín al llegar a Gaia, con vistas al Duero.", hint:"En el tablero superior circula el metro. Usad las zonas peatonales.", second:"morro", secondLabel:"Mapa del jardín"},
  {group:"iconos", place:"ribeira", hours:"Paseo libre junto al río", cost:"Gratis · 22–26 min a pie hasta la Ribeira", desc:"El paseo de la orilla enlaza con los muelles del crucero. La vuelta al apartamento va cuesta arriba. Con carrito, calcula unos 30 min."},
  {group:"familia", place:"teleferico", hours:"Horario de invierno · 10:00–18:00", cost:"Teleférico de pago · taquilla y tarifas oficiales", desc:"Une Jardim do Morro con Cais de Gaia. Puede servir para evitar la bajada a pie al muelle de Gaia.", hint:"El mapa abre la estación superior. Comprueba las condiciones del carrito en taquilla.", second:"barcoGaia", secondLabel:"Mapa del muelle de Gaia"},
  {group:"familia", place:"cristal", hours:"Horario de invierno · 08:00–19:00", cost:"Entrada libre · parque infantil", desc:"Jardines, miradores sobre el Duero y zona de juegos. Una buena pausa al aire libre cuando os apetezca salir del centro."},
  {group:"familia", place:"acuario", hours:"5–6 dic · 10:00–19:00 · 7–8 dic · 10:00–18:00", cost:"Papá Noel bucea a las 16:00 del 5 al 8 dic", desc:"Plan cubierto con carrito y cambiador. La entrada básica online publicada es de 19 € por adulto y 14 € por niño de 2 a 14 años.", hint:"Es el plan del lunes. Hay aparcamiento subterráneo junto a Castelo do Queijo.", info:"https://www.visitsealife.com/porto/encontrar/antes-de-visitar/horario-de-funcionamento/"},
  {group:"familia", place:"descobrimentos", hours:"Fin de semana y festivo · 10:00–19:00 · última entrada 18:30", cost:"Plan cubierto de pago · sin horario publicado para el lunes", desc:"Museo interactivo en Miragaia, con un paseo corto en barco dentro del museo. Puede encajar el sábado, el domingo o el martes festivo si llueve.", hint:"El recorrido en barco tiene tramos poco iluminados. Preguntad por el carrito al llamar."},
  {group:"familia", place:"tranvia", hours:"Desde Infante · a partir de las 10:00 · cada 20 min en horario diurno", cost:"Línea 1 · Infante a Passeio Alegre", desc:"Tranvía histórico por la ribera hasta Foz. Buen plan si les apetece montar en algo distinto y el río está movido.", hint:"Hay escalones para subir. Consulta el horario de invierno oficial y cuenta con plegar el carrito."},
  {group:"comer", place:"brasao", title:"Croquetas y rissóis en Brasão Aliados", hours:"Comidas · 12:00–16:30", cost:"Petiscos · admite reserva", desc:"En la carta hay croquetas de bacalao, de carne y de camarón, además de rissóis. El «rissol picante do diabo» pica.", info:"https://brasao.pt/qr/aliados/Carta-PT.pdf#page=3"},
  {group:"comer", place:"guedes", title:"Bolinhos de bacalao en Casa Guedes Rooftop", hours:"Desde las 12:00 · cocina hasta las 23:00", cost:"Por orden de llegada", desc:"Parada de mediodía para probar bolinhos de bacalao, rissóis de pernil o croquetas, en la Praça dos Poveiros.", hint:"Para una comida con mesa asegurada, mantened la reserva en Brasão."}
];

const discoverTours = freeTours.map(tour => ({
  kind:"tours",
  place:tour.place,
  title:tour.title,
  desc:tour.desc,
  aliases:"free tour freetour visita guiada español propina aportación libre guía a pie",
  when:{5:tour.times,6:tour.times,7:tour.times,8:tour.times}
}));
discovery.push(...discoverTours);

let selectedVisitCategory = "todos";

function renderVisits() {
  const section = byId("visit-results");
  byId("visit-categories").querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", button.dataset.visit === selectedVisitCategory);
  });
  const cards = visits.filter(item => selectedVisitCategory === "todos" || item.group === selectedVisitCategory);
  const tourNote = selectedVisitCategory === "tours"
    ? '<div class="card visit-card"><p>Horarios locales publicados, sujetos a disponibilidad del 5 al 8 de diciembre. Reservad para los cinco y confirmad si la ruta admite carrito.</p><p>Como referencia, podéis presupuestar <strong>20–30 € en total por los dos adultos</strong>, a razón de 10–15 € por adulto si os gusta el tour. Es orientativo y la aportación la decidís vosotros.</p><a class="text-link" href="https://support.guruwalk.com/portal/es/kb/articles/qu%C3%A9-es-un-free-tour-y-c%C3%B3mo-funciona-concepto-precio-y-aspecto-legal" target="_blank" rel="noopener">Cómo se paga un free tour</a></div>'
    : "";
  section.innerHTML = tourNote + cards.map(item => {
    const place = places[item.place];
    const info = item.info || place.source;
    return `<article class="card visit-card">
      <p class="visit-meta">${visitCategories[item.group]}</p>
      <h3>${item.title || place.name}</h3>
      <p class="visit-meta">${item.hours}</p>
      <p>${item.cost}</p>
      <p>${item.desc}</p>
      ${item.hint ? `<p class="visit-hint">${item.hint}</p>` : ""}
      <div class="actions">${focusMap(item.place)}${gps(item.place)}
      ${item.second ? `<a class="button" href="#mapa/${item.second}" data-place="${item.second}">${item.secondLabel}</a>` : ""}
      ${place.phone ? phone(place.phone) : ""}
      ${place.reserve ? external(place.reserve,item.bookingLabel || (item.group === "comer" ? "Reservar" : "Entradas")) : ""}
      ${info && info !== place.reserve ? external(info,"Horario y detalles") : ""}
      </div>
    </article>`;
  }).join("");
}

const tabs = ["plan", "descubrir", "visitas", "mapa", "cerca", "contactos"];
const byId = id => document.getElementById(id);
const query = id => places[id].gps || places[id].address;
const google = (action, params) => "https://www.google.com/maps/" + action + "/?" + new URLSearchParams({api:"1", ...params});
const external = (url, label, style = "") => `<a class="button ${style}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const focusMap = id => `<a class="button" href="#mapa/${id}" data-place="${id}">Ver mapa</a>`;
const phone = number => `<a class="button" href="tel:${number.replace(/[^+\d]/g, "")}">Llamar</a>`;

const isAppleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent)
  || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let provider = isAppleMobile ? "apple" : "google";
try {
  const preference = localStorage.getItem("oporto-map-preference");
  if (preference === "apple" || preference === "google") provider = preference;
} catch {}
let selectedDay = 0;
let mappedPlace = "casa";
let noticeTimeout;

function directionsUrl(destination, travelmode, mapProvider = provider) {
  if (mapProvider === "apple") {
    const params = new URLSearchParams({destination, mode:travelmode});
    if (travelmode === "walking") params.set("avoid", "stairs");
    return "https://maps.apple.com/directions?" + params;
  }
  return google("dir", {destination, travelmode, dir_action:"navigate"});
}
function gpsUrl(id, travelmode, mapProvider = provider) {
  return directionsUrl(query(id), travelmode, mapProvider);
}
function gps(id, label = "GPS a pie", mode = "walking", style = "") {
  return `<a class="button ${style}" href="${gpsUrl(id, mode)}" data-gps="${id}" data-mode="${mode}">${label}</a>`;
}
function refreshGpsLinks() {
  document.querySelectorAll("[data-gps]").forEach(link => {
    link.href = gpsUrl(link.dataset.gps, link.dataset.mode, link.dataset.provider || provider);
  });
}
function renderDay() {
  const day = days[selectedDay];
  byId("days").querySelectorAll("button").forEach((button, index) => {
    button.setAttribute("aria-pressed", index === selectedDay);
  });
  byId("agenda").innerHTML = `<h3 class="daytitle">${day.title}</h3>` + day.items.map(item => {
    const place = places[item.place];
    const official = item.source || place.source;
    return `<article class="event">
      <div class="event-time">${item.time}</div>
      <div><p class="category">${item.type}</p><h3>${item.title}</h3><p>${item.desc}</p>
      <div class="actions">${focusMap(item.place)}${gps(item.place)}
      ${place.phone && item.type.match(/Comida|Mesa/) ? phone(place.phone) : ""}
      ${place.reserve ? external(place.reserve, item.place === "acuario" ? "Entradas" : "Reservar") : ""}
      ${official && item.place !== "casa" ? external(official,"Información") : ""}
      </div></div></article>`;
  }).join("");
}
function renderContacts() {
  byId("contacts").innerHTML = ["brasao","musica","abadia","gallo","acuario","silo","trindade","bolhao","lello"].map(id => {
    const p = places[id];
    return `<article class="compact"><h3>${p.name}</h3><p>${p.note || p.address}</p><p>${p.phone}</p>
    <div class="actions">${phone(p.phone)}${focusMap(id)}${p.reserve ? external(p.reserve, ["acuario","lello"].includes(id) ? "Entradas" : "Reservar") : external(p.source,"Web oficial")}</div></article>`;
  }).join("");
}
function renderRoutes() {
  byId("routes").innerHTML = routes.map(route => {
    const params = {origin:query(route.start), destination:query(route.end), travelmode:route.mode};
    if (route.stops) params.waypoints = route.stops.map(query).join("|");
    return `<article class="compact"><h3>${route.name}</h3><p>${route.desc}</p>
    ${external(google("dir", params), "Abrir ruta en Google Maps")}</article>`;
  }).join("");
}
function renderMap(id) {
  const p = places[id];
  mappedPlace = id;
  byId("map-place").value = id;
  const frame = byId("map-frame");
  frame.title = "Mapa de " + p.name;
  const embed = "https://maps.google.com/maps?" + new URLSearchParams({q:query(id), z:"16", output:"embed"});
  if (frame.src !== embed) frame.src = embed;
  byId("map-address").textContent = p.address + (p.note ? " · " + p.note : "");
  byId("map-actions").innerHTML = gps(id, "GPS a pie", "walking", "primary") + gps(id,"En coche","driving")
    + external(google("search",{query:query(id)}),"Abrir mapa")
    + (p.phone ? phone(p.phone) : "");
}
function showView() {
  const [section, detail] = location.hash.slice(1).split("/");
  const active = tabs.includes(section) ? section : "plan";
  tabs.forEach(tab => { byId(tab).hidden = active !== tab; });
  document.querySelectorAll("[data-tab]").forEach(link => {
    if (link.dataset.tab === active) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  if (active === "mapa") {
    renderMap(Object.hasOwn(places, detail) ? detail : mappedPlace);
  }
  if (active === "visitas") {
    selectedVisitCategory = Object.hasOwn(visitCategories, detail) ? detail : "todos";
    renderVisits();
  }
  if (location.hash) byId(active).scrollIntoView({block:"start"});
}
function setPlace(id) {
  const hash = "#mapa/" + id;
  if (location.hash === hash) showView();
  else location.hash = hash;
}
function notice(message) {
  const element = byId("notice");
  element.textContent = message;
  element.hidden = false;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => { element.hidden = true; }, 3500);
}
async function share() {
  const url = new URL(location.href);
  url.hash = "";
  try {
    if (navigator.share) {
      await navigator.share({title:"Oporto en Navidad", url:url.href});
      return;
    }
  } catch (error) {
    if (error.name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(url.href);
    notice("Enlace copiado");
  } catch {
    window.prompt("Copia este enlace para compartir la guía", url.href);
  }
}

byId("days").innerHTML = days.map((d,i) => `<button type="button" data-day="${i}"><span>${d.day}</span><strong>${d.date}</strong></button>`).join("");
const entries = Object.entries(places);
byId("map-place").innerHTML = entries.map(([id,p]) => `<option value="${id}">${p.name}</option>`).join("");
byId("places").innerHTML = entries.map(([id,p]) => `<article class="compact"><h3>${p.name}</h3><p>${p.address}</p><div class="actions">${focusMap(id)}${gps(id)}</div></article>`).join("");
byId("provider").value = provider;
byId("provider").addEventListener("change", event => {
  provider = event.target.value;
  try { localStorage.setItem("oporto-map-preference", provider); } catch {}
  refreshGpsLinks();
});
byId("map-place").addEventListener("change", event => { setPlace(event.target.value); });
byId("days").addEventListener("click", event => {
  const button = event.target.closest("[data-day]");
  if (!button) return;
  selectedDay = Number(button.dataset.day);
  renderDay();
});
document.addEventListener("click", event => {
  const link = event.target.closest("a[data-place]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  setPlace(link.dataset.place);
});
document.querySelectorAll("a[data-place]").forEach(link => {
  link.href = "#mapa/" + link.dataset.place;
});
byId("discover-day").innerHTML += days.map((item, index) => `<option value="${index + 5}">${item.day} ${item.date}</option>`).join("");
byId("discover-kind").innerHTML += Object.entries(types).map(([id,label]) => `<option value="${id}">${label}</option>`).join("");
byId("discover-search").addEventListener("input", renderDiscovery);
["discover-day","discover-kind","discover-free"].forEach(id => byId(id).addEventListener("change", renderDiscovery));
byId("discover-reset").addEventListener("click", () => {
  byId("discover-search").value = "";
  byId("discover-day").value = "";
  byId("discover-kind").value = "";
  byId("discover-free").checked = false;
  renderDiscovery();
  byId("discover-search").focus();
});
byId("visit-categories").innerHTML = Object.entries(visitCategories).map(([id,label]) => `<button class="button" type="button" data-visit="${id}">${label}</button>`).join("");
byId("visit-categories").addEventListener("click", event => {
  const button = event.target.closest("[data-visit]");
  if (!button) return;
  const category = button.dataset.visit;
  const hash = category === "todos" ? "#visitas" : "#visitas/" + category;
  if (location.hash !== hash) location.hash = hash;
});
byId("share").addEventListener("click", share);
window.addEventListener("hashchange", showView);

renderDay();
renderContacts();
renderRoutes();
renderDiscovery();
renderVisits();
refreshGpsLinks();
showView();
