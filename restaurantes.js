"use strict";

const foodKinds = {
  portuguesa: "Portuguesa",
  italiana: "Pizza e italiana",
  petiscos: "Petiscos",
  mercado: "Mercado gastronómico"
};

const foodOrigins = {
  trindade: {name:"Trindade", coords:[41.1524,-8.60948]},
  ribeira: {name:"Ribeira", coords:[41.1407,-8.6139]},
  gaia: {name:"Cais de Gaia", coords:[41.1372,-8.6167]},
  boavista: {name:"Boavista · Casa da Música", coords:[41.1589,-8.6308]},
  acuario: {name:"Acuario · Castelo do Queijo", coords:[41.16872,-8.68746]}
};

const restaurants = [
  {name:"Brasão Aliados", kind:"portuguesa", coords:[41.14925,-8.61167], address:"Rua de Ramalho Ortigão 28, Porto", summary:"Se repiten las buenas opiniones sobre la francesinha y las croquetas. Algunos clientes cuentan que tuvieron que esperar sin reserva.", practical:"Menú infantil.", booking:"https://www.brasao.pt/pt/reserva", phone:"+351 934 158 672", source:"https://www.tripadvisor.es/Restaurant_Review-g189180-d6510803-Reviews-Brasao_Aliados-Porto_Porto_District_Northern_Portugal.html", platform:"Tripadvisor"},
  {name:"Abadia do Porto", kind:"portuguesa", coords:[41.14805,-8.60796], address:"Rua do Ateneu Comercial do Porto 22–24, Porto", summary:"Los comentarios destacan la cocina tradicional, con menciones al bacalao y la ternera.", practical:"La ficha informa de tronas. Cierra los domingos y el lunes solo sirve cenas.", phone:"+351 22 200 8757", phoneBooking:true, source:"https://www.tripadvisor.com/Restaurant_Review-g189180-d1081045-Reviews-Restaurante_Abadia_Do_Porto-Porto_Porto_District_Northern_Portugal.html", platform:"Tripadvisor"},
  {name:"Gallo Grigio Forneria", kind:"italiana", coords:[41.148773,-8.608975], address:"Travessa Bonjardim 24, Porto", summary:"La pizza napolitana y el trato del personal son los puntos que más se destacan en la ficha de reseñas.", booking:"https://gallogrigio.pt/forneria/", phone:"+351 925 791 006", source:"https://restaurantguru.com/Gallo-Grigio-Forneria-Porto", platform:"Restaurant Guru"},
  {name:"4STAGIONI", kind:"italiana", coords:[41.151117,-8.600655], address:"Rua da Firmeza 12A, Porto", summary:"La plataforma muestra valoraciones altas y equilibradas en cocina, servicio y ambiente. La carta incluye varias pizzas de sabores conocidos.", practical:"Precio medio publicado en TheFork: 17 €.", booking:"https://www.thefork.com/restaurant/4stagioni-r821576", source:"https://www.thefork.com/restaurant/4stagioni-r821576/reviews", platform:"TheFork"},
  {name:"Nosolo Italia Clérigos", kind:"italiana", coords:[41.146166,-8.614882], address:"Praça de Lisboa, Loja A2, Porto", summary:"El servicio está especialmente bien valorado. La ficha recoge buenas opiniones del ambiente además de las pizzas.", practical:"Junto a Lello y Clérigos. Precio medio publicado: 16 €.", booking:"https://www.thefork.es/restaurante/nosolo-italia-porto-r672557", source:"https://www.thefork.com/restaurant/nosolo-italia-porto-r672557/reviews", platform:"TheFork"},
  {name:"Rei da Gula", kind:"italiana", coords:[41.148199,-8.613973], address:"Rua de Ceuta 63, Porto", summary:"Varios clientes destacan el trato y las pizzas y pastas. Se menciona un ambiente acogedor cuando hay poca gente.", practical:"Precio medio publicado: 15 €.", booking:"https://www.thefork.es/restaurante/rei-da-gula-porto-r807357", source:"https://www.thefork.es/restaurante/rei-da-gula-porto-r807357/opiniones", platform:"TheFork"},
  {name:"Casa Guedes Tradicional", kind:"petiscos", coords:[41.145999,-8.603457], address:"Praça dos Poveiros 130, Porto", summary:"El bocadillo de pernil, especialmente con queso, concentra muchas de las recomendaciones.", practical:"Parada informal por orden de llegada.", source:"https://www.tripadvisor.com/Restaurant_Review-g189180-d2093056-Reviews-Casa_Guedes_Tradicional-Porto_Porto_District_Northern_Portugal.html", platform:"Tripadvisor"},
  {name:"Tábua Rasa", kind:"petiscos", coords:[41.150008,-8.612982], address:"Rua da Picaria 68, Porto", summary:"Las reseñas destacan la atención. Las tablas de quesos y embutidos encajan para compartir.", practical:"Precio medio publicado: 25 €.", booking:"https://www.thefork.com/restaurant/tabua-rasa-r283373", source:"https://www.thefork.com/restaurant/tabua-rasa-r283373/reviews", platform:"TheFork"},
  {name:"Mercado Bom Sucesso", kind:"mercado", coords:[41.155829,-8.629195], address:"Praça do Bom Sucesso, Porto", summary:"Las opiniones resaltan la variedad de puestos y la posibilidad de picar platos distintos en el mismo sitio.", practical:"Cerca de Boavista. La reseña corresponde al mercado en conjunto.", source:"https://www.tripadvisor.es/Attraction_Review-g189180-d5114203-Reviews-Mercado_Bom_Sucesso-Porto_Porto_District_Northern_Portugal.html", platform:"Tripadvisor"},
  {name:"Puro 4050", kind:"italiana", coords:[41.143078,-8.614584], address:"Largo de São Domingos 84, Porto", summary:"Hay buenas opiniones de la burrata, la focaccia y la terraza. También se encuentran comentarios desiguales sobre el servicio.", practical:"La ficha informa de tronas y cierre los domingos.", phone:"+351 22 201 1852", phoneBooking:true, source:"https://www.tripadvisor.es/Restaurant_Review-g189180-d10383000-Reviews-Puro_4050-Porto_Porto_District_Northern_Portugal.html", platform:"Tripadvisor"},
  {name:"Sancho Panza · No Cais", kind:"portuguesa", coords:[41.137157,-8.616738], address:"Cais de Gaia, junto al teleférico, Vila Nova de Gaia", summary:"Destacan las vistas al Duero, los platos portugueses y el trato del personal.", practical:"A pie de río. El local publica cierre habitual los martes.", phone:"+351 917 113 196", phoneBooking:true, source:"https://restaurantguru.com/Sancho-Panza-Cais-de-Gaia-Vila-Nova-de-Gaia", platform:"Restaurant Guru"},
  {name:"Vaza Pizza", kind:"italiana", coords:[41.147165,-8.659758], address:"Rua de Sobreiras 514, Porto", summary:"Quienes reservan en TheFork puntúan especialmente bien el servicio y la comida. La carta gira en torno a las pizzas y su masa.", practical:"En la ribera hacia Foz. Precio medio publicado: 18 €.", booking:"https://www.thefork.es/restaurante/vaza-pizza-r868280", source:"https://www.thefork.es/restaurante/vaza-pizza-r868280", platform:"TheFork"},
  {name:"Famiglia Lamana", kind:"italiana", coords:[41.182503,-8.684756], address:"Rua Conde Alto Mearim 910, Matosinhos", summary:"Se repiten las menciones a las pizzas y al ambiente tranquilo. Las opiniones sobre la pasta son más variadas.", practical:"Opción por la zona del acuario si os movéis hacia Matosinhos. Precio medio publicado: 20 €.", booking:"https://www.thefork.pt/restaurante/famiglia-lamana-r638573", source:"https://www.thefork.pt/restaurante/famiglia-lamana-r638573/avaliacoes", platform:"TheFork"}
];

const foodControls = {
  origin: byId("food-origin"),
  radius: byId("food-radius"),
  kind: byId("food-kind"),
  booking: byId("food-book"),
  locate: byId("food-locate"),
  locationStatus: byId("food-location-status"),
  locationHelp: byId("food-location-help"),
  count: byId("food-count"),
  results: byId("food-results")
};

let foodOrigin = foodOrigins.trindade;
let foodLocationRequest = 0;

function distanceKm(start, end) {
  const rad = degrees => degrees * Math.PI / 180;
  const [aLat, aLon] = start.map(rad);
  const [bLat, bLon] = end.map(rad);
  const h = Math.sin((bLat - aLat) / 2) ** 2
    + Math.cos(aLat) * Math.cos(bLat) * Math.sin((bLon - aLon) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1, h)));
}
function displayDistance(km) {
  if (km < 0.05) return "< 50 m";
  if (km < 1) return Math.round(km * 20) * 50 + " m";
  return new Intl.NumberFormat("es-ES", {maximumFractionDigits:1}).format(km) + " km";
}
function renderNearbyFood() {
  const radius = foodControls.radius.value === "any" ? Infinity : Number(foodControls.radius.value);
  const kind = foodControls.kind.value;
  const reservationOnly = foodControls.booking.checked;
  const results = restaurants
    .filter(item => (!kind || item.kind === kind) && (!reservationOnly || item.booking || item.phoneBooking))
    .map(item => ({item, distance:distanceKm(foodOrigin.coords, item.coords)}))
    .filter(row => row.distance <= radius)
    .sort((a,b) => a.distance - b.distance);
  const originLabel = foodOrigin.current ? "tu ubicación" : foodOrigin.name;
  foodControls.count.textContent = results.length === 1
    ? "1 resultado desde " + originLabel
    : results.length + " resultados desde " + originLabel;
  if (!results.length) {
    foodControls.results.innerHTML = '<p>Amplía la distancia, cambia los filtros o elige otra zona.</p>';
    return;
  }
  foodControls.results.innerHTML = results.map(({item, distance}) => {
    const destination = item.name + ", " + item.address;
    const directions = directionsUrl(destination, "walking");
    const booking = item.booking ? external(item.booking,"Reservar") : "";
    const callLabel = item.phoneBooking ? "Llamar para reservar" : "Llamar";
    const call = item.phone ? `<a class="button" href="tel:${item.phone.replace(/[^+\d]/g,"")}">${callLabel}</a>` : "";
    return `<article class="compact discover-result food-card">
      <p class="food-distance">${displayDistance(distance).replace("<","&lt;")} · ${foodKinds[item.kind]}</p>
      <h3>${item.name}</h3>
      <p class="food-address">${item.address}</p>
      <p>${item.summary}</p>
      ${item.practical ? `<p class="food-practical">${item.practical}</p>` : ""}
      <div class="actions"><a class="button" href="${directions}">GPS a pie</a>${booking}${call}</div>
      <a class="text-link" href="${item.source}" target="_blank" rel="noopener">Reseñas en ${item.platform}</a>
    </article>`;
  }).join("");
}
function finishFoodLocation(request, message) {
  if (request !== foodLocationRequest) return false;
  foodControls.locate.disabled = false;
  foodControls.locationStatus.textContent = message;
  return true;
}
function locateRestaurants() {
  const request = ++foodLocationRequest;
  if (!navigator.geolocation) {
    finishFoodLocation(request, "Este navegador no puede pedir tu ubicación. Puedes elegir una zona abajo.");
    foodControls.locationHelp.open = true;
    return;
  }
  foodControls.locate.disabled = true;
  foodControls.locationStatus.textContent = "Buscando tu ubicación…";
  navigator.geolocation.getCurrentPosition(({coords}) => {
    if (!finishFoodLocation(request, "Ubicación obtenida. Distancias aproximadas a partir del GPS.")) return;
    foodOrigin = {name:"Mi ubicación", coords:[coords.latitude, coords.longitude], current:true};
    foodControls.origin.value = "current";
    renderNearbyFood();
  }, error => {
    const finished = finishFoodLocation(request, error.code === 1
      ? "El navegador bloqueó la ubicación. Revisa el permiso o usa una zona de partida."
      : "No se pudo obtener tu ubicación. Puedes intentarlo de nuevo o elegir una zona.");
    if (finished && error.code === 1) foodControls.locationHelp.open = true;
  }, {enableHighAccuracy:false, timeout:10000, maximumAge:60000});
}

foodControls.origin.innerHTML = Object.entries(foodOrigins).map(([id, place]) => `<option value="${id}">${place.name}</option>`).join("")
  + '<option value="current" disabled>Mi ubicación</option>';
foodControls.kind.innerHTML = '<option value="">Todos los tipos</option>'
  + Object.entries(foodKinds).map(([id,label]) => `<option value="${id}">${label}</option>`).join("");
foodControls.locationStatus.textContent = "Si prefieres, elige una zona sin compartir tu ubicación.";
foodControls.origin.addEventListener("change", () => {
  const origin = foodOrigins[foodControls.origin.value];
  if (!origin) return;
  foodLocationRequest++;
  foodOrigin = origin;
  foodControls.locate.disabled = false;
  foodControls.locationStatus.textContent = "Zona de partida: " + origin.name + ".";
  renderNearbyFood();
});
[foodControls.radius, foodControls.kind, foodControls.booking, byId("provider")].forEach(control => {
  control.addEventListener("change", renderNearbyFood);
});
foodControls.locate.addEventListener("click", locateRestaurants);
byId("food-copy-link").addEventListener("click", async () => {
  const field = byId("food-copy-fallback");
  const status = byId("food-copy-status");
  status.hidden = false;
  try {
    await navigator.clipboard.writeText(field.value);
    field.hidden = true;
    status.textContent = "Enlace copiado. Pégalo en la barra de Chrome o Safari.";
  } catch {
    field.hidden = false;
    field.focus();
    field.select();
    status.textContent = "Copia el enlace seleccionado y pégalo en Chrome o Safari.";
  }
});
renderNearbyFood();
