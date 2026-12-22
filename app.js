/* Configuración principal de Autos R. Completa los datos reales antes de publicar. */
const configuracion = {
  whatsapp: "",
  telefono: "",
  correo: "",
  ciudad: "",
  direccion: "",
  enlaceubicacion: "",
  fichagoogle: "",
  tasamensual: 1.6
};

/* Para cambiar la medición, reemplaza measurementid por el identificador que entrega Google Analytics 4. El script solo se carga después de aceptar las cookies. */
/* Datos de la aplicación web de Firebase entregados por Autos R. El sitio usa Hosting estático y el inventario local; no inicializa servicios de base de datos. */
const configuracionfirebase = {
  apikey: "AIzaSyDH9TujNt0dprke0TOR7hNCWEVKA6J7fXg",
  authdomain: "autosr-da29f.firebaseapp.com",
  projectid: "autosr-da29f",
  storagebucket: "autosr-da29f.firebasestorage.app",
  messagingsenderid: "4204256902",
  appid: "1:4204256902:web:d1762c67b5f4e231793b07",
  measurementid: "G-M67PKWQM76"
};

const autos = [];
let autoabierto = null;
let indicefoto = 0;

function obtener(id) {
  return document.getElementById(id);
}

function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}

function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es-CO");
}

function formatearpesos(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(Number(valor) || 0);
}

function rutalocal(ruta, carpeta) {
  const valor = String(ruta ?? "").trim().replace(/\\/g, "/");
  if (!valor.startsWith(`${carpeta}/`)) return "";
  if (valor.includes("..") || valor.includes(":") || valor.startsWith("//")) return "";
  if (!/^[a-z0-9/._]+$/.test(valor)) return "";
  return valor;
}

function leeralmacenamiento(clave) {
  try {
    return localStorage.getItem(clave);
  } catch (error) {
    return null;
  }
}

function guardarlocal(clave, valor) {
  try {
    localStorage.setItem(clave, valor);
    return true;
  } catch (error) {
    return false;
  }
}

function construirwhatsapp(mensaje) {
  const numero = String(configuracion.whatsapp ?? "").replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(numero)) return "";
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

function mostraraviso(mensaje) {
  const aviso = obtener("mensajeestado");
  if (!aviso) return;
  aviso.textContent = mensaje;
  aviso.hidden = false;
}

function actualizarenlaceswhatsapp() {
  const enlaces = [
    ["whatsappcabecera", "Hola, quiero recibir asesoría para comprar un vehículo."],
    ["whatsappvacio", "Hola Autos R, quisiera cotizar un vehículo específico y consultar qué opciones tienen disponibles."],
    ["whatsappfinanciacion", "Hola, quisiera conocer las alternativas de financiación disponibles."],
    ["whatsappparte", "Hola, quisiera consultar la posibilidad de entregar mi vehículo como parte de pago."],
    ["whatsappflotante", "Hola Autos R, quisiera recibir asesoría."],
    ["whatsappdetalle", "Hola Autos R, quisiera más información sobre este vehículo."]
  ];

  enlaces.forEach(([id, mensaje]) => {
    const enlace = obtener(id);
    if (!enlace) return;
    const url = construirwhatsapp(mensaje);
    enlace.href = url || "#contacto";
    if (url) {
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
    } else {
      enlace.removeAttribute("target");
      enlace.title = "Completa el número de WhatsApp en app.js para activar este enlace.";
    }
  });
}

function actualizarcontacto() {
  const ciudad = obtener("ciudadtexto");
  const direccion = obtener("direcciontexto");
  const telefono = obtener("telefonotexto");
  const correo = obtener("correotexto");
  const mapa = obtener("enlaceubicacion");
  const mapatexto = obtener("mapatexto");

  if (ciudad) ciudad.textContent = configuracion.ciudad || "Pendiente de configurar";
  if (direccion) direccion.textContent = configuracion.direccion || "Pendiente de configurar";
  if (telefono) telefono.textContent = configuracion.telefono || "Pendiente de configurar";
  if (correo) correo.textContent = configuracion.correo || "Pendiente de configurar";

  if (mapatexto) {
    mapatexto.textContent = configuracion.direccion
      ? `Encuéntranos en ${configuracion.direccion}${configuracion.ciudad ? `, ${configuracion.ciudad}` : ""}.`
      : "La ubicación aparecerá aquí cuando agregues la dirección en app.js.";
  }

  if (mapa) {
    const consulta = [configuracion.direccion, configuracion.ciudad, "Colombia"].filter(Boolean).join(", ");
    const destino = configuracion.enlaceubicacion || (consulta ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}` : "");
    if (destino) {
      mapa.href = destino;
      mapa.hidden = false;
    } else {
      mapa.hidden = true;
    }
  }

  ["fichagoogle", "fichagooglecontacto"].forEach(id => {
    const ficha = obtener(id);
    if (ficha && configuracion.fichagoogle) {
      ficha.href = configuracion.fichagoogle;
      ficha.textContent = "Ver ficha de Autos R en Google";
    }
  });
}

function actualizarseoempresa() {
  const etiqueta = obtener("datosseo");
  if (!etiqueta) return;
  let datos;
  try {
    datos = JSON.parse(etiqueta.textContent);
  } catch (error) {
    return;
  }
  if (configuracion.telefono) datos.telephone = configuracion.telefono;
  if (configuracion.correo) datos.email = configuracion.correo;
  if (configuracion.direccion || configuracion.ciudad) {
    datos.address = {
      "@type": "PostalAddress",
      ...(configuracion.direccion ? { streetAddress: configuracion.direccion } : {}),
      ...(configuracion.ciudad ? { addressLocality: configuracion.ciudad } : {}),
      addressCountry: "CO"
    };
  }
  etiqueta.textContent = JSON.stringify(datos);
}

function iniciaranalitica() {
  const medicion = configuracionfirebase.measurementid;
  if (!/^G-[A-Z0-9]+$/.test(medicion)) return;
  if (window.gtag) return;

  const etiqueta = document.createElement("script");
  etiqueta.async = true;
  etiqueta.src = `https://www.googletagmanager.com/gtag/js?id=${medicion}`;
  document.head.appendChild(etiqueta);

  window["dataLayer"] = window["dataLayer"] || [];
  window.gtag = function () {
    window["dataLayer"].push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", medicion, { anonymize_ip: true });
}

function iniciarconsentimiento() {
  const banner = obtener("avisocookies");
  if (!banner) return;
  const decision = leeralmacenamiento("autosrconsentimiento");
  if (!decision) banner.hidden = false;
  if (decision === "aceptar") iniciaranalitica();

  const aceptar = obtener("aceptarcookies");
  const rechazar = obtener("rechazarcookies");

  if (aceptar) {
    aceptar.addEventListener("click", () => {
      guardarlocal("autosrconsentimiento", "aceptar");
      banner.hidden = true;
      iniciaranalitica();
    });
  }

  if (rechazar) {
    rechazar.addEventListener("click", () => {
      guardarlocal("autosrconsentimiento", "rechazar");
      banner.hidden = true;
    });
  }
}

function configurarhttps() {
  const anfitrion = window.location.hostname;
  const local = anfitrion === "localhost" || anfitrion === "127.0.0.1" || anfitrion.endsWith(".local");
  if (window.location.protocol === "http:" && !local) {
    window.location.replace(`https://${window.location.host}${window.location.pathname}${window.location.search}${window.location.hash}`);
  }
}

function configurarmenu() {
  const boton = obtener("botonmenu");
  const menu = obtener("menu");
  if (!boton || !menu) return;

  function cerrar() {
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-label", "Abrir menú");
    menu.classList.remove("abierto");
  }

  boton.addEventListener("click", () => {
    const abierto = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!abierto));
    boton.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("abierto", !abierto);
  });

  menu.querySelectorAll("a").forEach(enlace => enlace.addEventListener("click", cerrar));
  document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") cerrar();
  });
}

function configurarentradas() {
  const elementos = document.querySelectorAll("[data-entrada]");
  if (!elementos.length) return;

  const reduccion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduccion || !("IntersectionObserver" in window)) return;

  const observador = new IntersectionObserver((entradas, instancia) => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add("revelar", "visible");
      instancia.unobserve(entrada.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  elementos.forEach(elemento => {
    elemento.classList.add("revelar");
    observador.observe(elemento);
  });
}

function validarauto(auto) {
  if (!auto || typeof auto !== "object") return false;
  const id = String(auto.id ?? "");
  const modelo = Number(auto.modelo);
  const precio = Number(auto.precio);
  const kilometraje = Number(auto.kilometraje);
  const datos = [auto.marca, auto.linea, auto.transmision, auto.combustible, auto.color, auto.ciudad, auto.descripcion];
  const texto = datos.every(valor => typeof valor === "string" && valor.trim().length > 0);
  return /^[a-z0-9]+$/.test(id) && texto && Number.isInteger(modelo) && modelo >= 1900 && modelo <= 2100 && Number.isFinite(precio) && precio > 0 && Number.isFinite(kilometraje) && kilometraje >= 0 && Array.isArray(auto.fotos);
}

function actualizarfiltros() {
  const buscador = obtener("busqueda");
  const precio = obtener("filtroprecio");
  const anio = obtener("filtroanio");
  const transmision = obtener("filtrotransmision");
  const marca = obtener("filtromarca");
  const boton = document.querySelector(".botonbuscar");
  const limpieza = obtener("limpiarfiltros");

  [buscador, precio, anio, transmision, marca, boton].forEach(control => {
    if (control) control.disabled = autos.length === 0;
  });
  if (limpieza) limpieza.hidden = autos.length === 0;
  if (!autos.length) return;

  const anios = [...new Set(autos.map(auto => auto.modelo))].sort((a, b) => b - a);
  const transmisiones = [...new Set(autos.map(auto => auto.transmision))].sort((a, b) => a.localeCompare(b, "es-CO"));
  const marcas = [...new Set(autos.map(auto => auto.marca))].sort((a, b) => a.localeCompare(b, "es-CO"));

  anio.innerHTML = '<option value="">Todos los años</option>' + anios.map(valor => `<option value="${valor}">${valor}</option>`).join("");
  transmision.innerHTML = '<option value="">Todas</option>' + transmisiones.map(valor => `<option value="${escapar(valor)}">${escapar(valor)}</option>`).join("");
  marca.innerHTML = '<option value="">Todas</option>' + marcas.map(valor => `<option value="${escapar(valor)}">${escapar(valor)}</option>`).join("");
}

function crearfoto(auto, indice) {
  const ruta = rutalocal(auto.fotos[indice], "fotos");
  if (!ruta) return '<div class="autofalta">Fotografías pendientes</div>';
  const texto = `Fotografía ${indice + 1} de ${auto.marca} ${auto.linea} modelo ${auto.modelo}`;
  return `<img src="${escapar(ruta)}" alt="${escapar(texto)}" loading="lazy" decoding="async">`;
}

function crearauto(auto) {
  const titulo = `${auto.marca} ${auto.linea}`;
  const clase = auto.destacado === true ? " autodestacado" : "";
  const foto = auto.fotos.map((ruta, indice) => rutalocal(ruta, "fotos") ? indice : -1).find(indice => indice >= 0);
  const visual = foto === undefined ? '<div class="autofalta">Fotografías pendientes</div>' : crearfoto(auto, foto);
  const ciudad = auto.ciudad ? `<span>${escapar(auto.ciudad)}</span>` : "";
  return `<article class="auto${clase}">
    <div class="autofoto">${visual}</div>
    <div class="autodatos">
      <h3 class="autotitulo">${escapar(titulo)}</h3>
      <p class="autoprecio">${formatearpesos(auto.precio)}</p>
      <p class="autoespecificaciones"><span>Modelo ${Number(auto.modelo)}</span><span>${Number(auto.kilometraje).toLocaleString("es-CO")} km</span><span>${escapar(auto.transmision)}</span>${ciudad}</p>
      <button class="boton botonprincipal" type="button" data-id="${escapar(auto.id)}">Ver ficha del vehículo</button>
    </div>
  </article>`;
}

function aplicarfiltros() {
  const consulta = normalizar(obtener("busqueda")?.value);
  const preciomaximo = Number(obtener("filtroprecio")?.value || 0);
  const anio = Number(obtener("filtroanio")?.value || 0);
  const transmision = normalizar(obtener("filtrotransmision")?.value);
  const marca = normalizar(obtener("filtromarca")?.value);

  const filtrados = autos.filter(auto => {
    const textoauto = normalizar(`${auto.marca} ${auto.linea} ${auto.modelo} ${auto.ciudad} ${auto.color}`);
    return (!consulta || textoauto.includes(consulta))
      && (!preciomaximo || Number(auto.precio) <= preciomaximo)
      && (!anio || Number(auto.modelo) === anio)
      && (!transmision || normalizar(auto.transmision) === transmision)
      && (!marca || normalizar(auto.marca) === marca);
  });

  const resultados = obtener("resultados");
  const vacio = obtener("vacio");
  const contador = obtener("contador");
  if (!resultados || !vacio || !contador) return;

  if (!autos.length) {
    vacio.hidden = false;
    resultados.innerHTML = "";
    contador.textContent = "Estamos preparando el inventario.";
    return;
  }

  vacio.hidden = filtrados.length > 0;
  resultados.innerHTML = filtrados.map(crearauto).join("");
  contador.textContent = filtrados.length === 1 ? "1 vehículo disponible" : `${filtrados.length} vehículos disponibles`;
  if (!filtrados.length) {
    vacio.hidden = true;
    resultados.innerHTML = '<div class="vaciado"><div class="vaciamarca">R</div><div><h3>No encontramos resultados con esos filtros.</h3><p>Prueba con otra búsqueda o cuéntanos qué vehículo necesitas.</p><a class="boton botonprincipal" href="#contacto">Consultar disponibilidad</a></div></div>';
  }
}

async function cargarcatalogo() {
  const contador = obtener("contador");
  try {
    const respuesta = await fetch("autos.json", { cache: "no-store" });
    if (!respuesta.ok) throw new Error("No fue posible leer autos.json.");
    const contenido = await respuesta.json();
    if (!Array.isArray(contenido)) throw new Error("El archivo autos.json debe contener una lista.");

    const validos = contenido.filter(validarauto);
    if (validos.length !== contenido.length) {
      mostraraviso("Hay registros incompletos en autos.json. Revisa los campos obligatorios antes de publicar.");
    }

    autos.splice(0, autos.length, ...validos);
    actualizarfiltros();
    aplicarfiltros();
    generarvehiculosseo();
    if (contador && autos.length === 0) contador.textContent = "Estamos preparando el inventario.";
  } catch (error) {
    if (contador) contador.textContent = "No pudimos cargar el inventario.";
    const vacio = obtener("vacio");
    const resultados = obtener("resultados");
    if (vacio) vacio.hidden = true;
    if (resultados) resultados.innerHTML = '<div class="mensajeestado">No fue posible leer autos.json. Comprueba que el archivo exista, que tenga formato JSON válido y que abras la página desde un servidor local o Firebase Hosting.</div>';
    console.error("Error al cargar el inventario:", error);
  }
}

function generarvehiculosseo() {
  const anterior = obtener("vehiculosseo");
  if (anterior) anterior.remove();
  if (!autos.length) return;

  const datos = autos.map(auto => ({
    "@context": "https://schema.org",
    "@type": "Vehicle",
    "name": `${auto.marca} ${auto.linea} ${auto.modelo}`,
    "brand": { "@type": "Brand", "name": auto.marca },
    "model": auto.linea,
    "vehicleModelDate": String(auto.modelo),
    "vehicleTransmission": auto.transmision,
    "description": auto.descripcion,
    "mileageFromOdometer": {
      "@type": "QuantitativeValue",
      "value": Number(auto.kilometraje),
      "unitCode": "KMT"
    },
    "fuelType": auto.combustible,
    "color": auto.color,
    "image": auto.fotos.map(ruta => rutalocal(ruta, "fotos")).filter(Boolean).map(ruta => new URL(ruta, document.baseURI).href),
    "offers": {
      "@type": "Offer",
      "price": Number(auto.precio),
      "priceCurrency": "COP",
      "availability": "https://schema.org/InStock"
    }
  }));

  const etiqueta = document.createElement("script");
  etiqueta.id = "vehiculosseo";
  etiqueta.type = "application/ld+json";
  etiqueta.textContent = JSON.stringify(datos);
  document.head.appendChild(etiqueta);
}

function actualizarfoto() {
  const imagen = obtener("galeriafoto");
  const vacia = obtener("galeriavacia");
  const controles = obtener("galeriacontroles");
  const posicion = obtener("posicionfoto");
  if (!autoabierto || !imagen || !vacia || !controles) return;

  const fotos = autoabierto.fotos.map(ruta => rutalocal(ruta, "fotos")).filter(Boolean);
  if (!fotos.length) {
    imagen.hidden = true;
    imagen.removeAttribute("src");
    vacia.hidden = false;
    controles.hidden = true;
    return;
  }

  indicefoto = (indicefoto + fotos.length) % fotos.length;
  imagen.src = fotos[indicefoto];
  imagen.alt = `Fotografía ${indicefoto + 1} de ${fotos.length} del ${autoabierto.marca} ${autoabierto.linea} modelo ${autoabierto.modelo}`;
  imagen.loading = "lazy";
  imagen.hidden = false;
  vacia.hidden = true;
  controles.hidden = fotos.length < 2;
  if (posicion) posicion.textContent = `${indicefoto + 1} de ${fotos.length}`;
}

function cambiarfoto(paso) {
  if (!autoabierto) return;
  indicefoto += paso;
  actualizarfoto();
}

function rellenarficha(auto) {
  const ficha = obtener("fichatecnica");
  if (!ficha) return;
  const campos = [
    ["Marca", auto.marca],
    ["Línea", auto.linea],
    ["Modelo", auto.modelo],
    ["Kilometraje", `${Number(auto.kilometraje).toLocaleString("es-CO")} km`],
    ["Transmisión", auto.transmision],
    ["Combustible", auto.combustible],
    ["Color", auto.color],
    ["Ciudad", auto.ciudad],
    ["Versión", auto.version],
    ["Carrocería", auto.carroceria],
    ["Cilindraje", auto.cilindraje],
    ["Motor", auto.motor],
    ["Puertas", auto.puertas],
    ["Tracción", auto.traccion]
  ].filter(([nombre, valor]) => valor !== undefined && valor !== null && String(valor).trim() !== "");

  ficha.innerHTML = campos.map(([nombre, valor]) => `<div class="fichadato"><span>${escapar(nombre)}</span><strong>${escapar(valor)}</strong></div>`).join("");
}

function calcularcuota() {
  if (!autoabierto) return;
  const inicial = Math.min(90, Math.max(0, Number(obtener("cuotainicial")?.value ?? 20)));
  const tasa = Math.min(10, Math.max(0, Number(obtener("tasamensual")?.value ?? configuracion.tasamensual)));
  const plazo = Math.max(1, Number(obtener("plazo")?.value ?? 48));
  const precio = Number(autoabierto.precio);
  const valorinicial = precio * (inicial / 100);
  const capital = Math.max(0, precio - valorinicial);
  const interes = tasa / 100;
  const cuota = interes === 0 ? capital / plazo : capital * interes / (1 - Math.pow(1 + interes, -plazo));
  const resultado = obtener("resultadofinanciacion");
  if (!resultado) return;

  resultado.replaceChildren();
  const inicialtexto = document.createElement("span");
  inicialtexto.textContent = `Cuota inicial: ${formatearpesos(valorinicial)}`;
  const capitaltexto = document.createElement("span");
  capitaltexto.textContent = `Valor a financiar: ${formatearpesos(capital)}`;
  const etiquetacuota = document.createElement("span");
  etiquetacuota.textContent = `Cuota mensual estimada a ${plazo} meses`;
  const valorcuota = document.createElement("strong");
  valorcuota.textContent = formatearpesos(cuota);
  resultado.append(inicialtexto, capitaltexto, etiquetacuota, valorcuota);
}

function abrirdetalle(id) {
  const auto = autos.find(elemento => elemento.id === id);
  const dialogo = obtener("detalle");
  if (!auto || !dialogo) return;
  autoabierto = auto;
  indicefoto = 0;

  obtener("nombredetalle").textContent = `${auto.marca} ${auto.linea} ${auto.modelo}`;
  obtener("preciodetalle").textContent = formatearpesos(auto.precio);
  obtener("descripciondetalle").textContent = auto.descripcion;
  rellenarficha(auto);
  actualizarfoto();

  const video = obtener("videodetalle");
  const rutavideo = rutalocal(auto.video, "videos");
  if (video) {
    video.pause();
    if (rutavideo) {
      video.src = rutavideo;
      video.hidden = false;
    } else {
      video.removeAttribute("src");
      video.load();
      video.hidden = true;
    }
  }

  obtener("cuotainicial").value = "20";
  obtener("tasamensual").value = String(configuracion.tasamensual);
  obtener("plazo").value = "48";
  actualizarenlaceswhatsapp();
  const enlaceconsulta = obtener("whatsappdetalle");
  const mensajeconsulta = `Hola Autos R, quiero más información sobre el ${auto.marca} ${auto.linea} modelo ${auto.modelo}.`;
  if (enlaceconsulta) enlaceconsulta.href = construirwhatsapp(mensajeconsulta) || "#contacto";
  calcularcuota();
  if (!dialogo.open) dialogo.showModal();
}

function configurardetalle() {
  const resultados = obtener("resultados");
  const dialogo = obtener("detalle");
  if (resultados) {
    resultados.addEventListener("click", evento => {
      const boton = evento.target.closest("button[data-id]");
      if (boton) abrirdetalle(boton.dataset.id);
    });
  }

  const cerrar = obtener("cerrardetalle");
  if (cerrar && dialogo) cerrar.addEventListener("click", () => dialogo.close());
  if (dialogo) {
    dialogo.addEventListener("click", evento => {
      if (evento.target === dialogo) dialogo.close();
    });
    dialogo.addEventListener("close", () => {
      const video = obtener("videodetalle");
      if (video) video.pause();
    });
  }

  const anterior = obtener("anterior");
  const siguiente = obtener("siguiente");
  if (anterior) anterior.addEventListener("click", () => cambiarfoto(-1));
  if (siguiente) siguiente.addEventListener("click", () => cambiarfoto(1));

  ["cuotainicial", "tasamensual", "plazo"].forEach(id => {
    const control = obtener(id);
    if (control) control.addEventListener("input", calcularcuota);
    if (control && control.tagName === "SELECT") control.addEventListener("change", calcularcuota);
  });

  const galeria = obtener("galeria");
  if (galeria) {
    let iniciox = 0;
    let iniciotiempo = 0;
    galeria.addEventListener("pointerdown", evento => {
      if (evento.pointerType === "touch" && !evento.isPrimary) return;
      iniciox = evento.clientX;
      iniciotiempo = Date.now();
      galeria.setPointerCapture(evento.pointerId);
    });
    galeria.addEventListener("pointerup", evento => {
      if (evento.pointerType === "touch" && !evento.isPrimary) return;
      const distancia = evento.clientX - iniciox;
      const tiempo = Math.max(1, Date.now() - iniciotiempo);
      const velocidad = Math.abs(distancia) / tiempo;
      if (Math.abs(distancia) > 48 || velocidad > 0.45) cambiarfoto(distancia < 0 ? 1 : -1);
    });
  }
}

function configurarfiltros() {
  const formulario = obtener("filtros");
  if (formulario) {
    formulario.addEventListener("submit", evento => {
      evento.preventDefault();
      aplicarfiltros();
    });
    formulario.querySelectorAll("input, select").forEach(control => {
      control.addEventListener("input", aplicarfiltros);
      control.addEventListener("change", aplicarfiltros);
    });
  }

  const limpiar = obtener("limpiarfiltros");
  if (limpiar) {
    limpiar.addEventListener("click", () => {
      formulario.reset();
      aplicarfiltros();
    });
  }
}

function configurarformulario() {
  const formulario = obtener("formulario");
  const estado = obtener("estadoformulario");
  if (!formulario) return;

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    if (obtener("sitio")?.value.trim()) return;

    const ultima = Number(leeralmacenamiento("autosrenvio") || 0);
    if (ultima && Date.now() - ultima < 60000) {
      estado.textContent = "Espera un minuto antes de preparar otro mensaje.";
      estado.classList.add("error");
      return;
    }

    const nombre = obtener("nombre").value.trim();
    const celular = obtener("celular").value.trim();
    const correo = obtener("correocontacto").value.trim();
    const consulta = obtener("consulta").value.trim();
    const mensaje = [
      "Hola Autos R, quiero recibir asesoría.",
      `Nombre: ${nombre}`,
      `Celular: ${celular}`,
      correo ? `Correo: ${correo}` : "",
      `Consulta: ${consulta}`
    ].filter(Boolean).join("\n");
    const url = construirwhatsapp(mensaje);

    if (!url) {
      estado.textContent = "Para activar el envío, agrega el número de WhatsApp de Autos R en la configuración de app.js.";
      estado.classList.add("error");
      return;
    }

    guardarlocal("autosrenvio", String(Date.now()));
    estado.textContent = "Se abrirá WhatsApp con tu mensaje. Revísalo y envíalo desde allí.";
    estado.classList.remove("error");
    const ventana = window.open(url, "_blank");
    if (ventana) ventana.opener = null;
    else window.location.href = url;
  });
}

function configurarano() {
  const anio = obtener("anioactual");
  if (anio) anio.textContent = String(new Date().getFullYear());
}

function iniciar() {
  configurarhttps();
  configurarmenu();
  configurarentradas();
  actualizarcontacto();
  actualizarseoempresa();
  actualizarenlaceswhatsapp();
  iniciarconsentimiento();
  configurarfiltros();
  configurardetalle();
  configurarformulario();
  configurarano();
  if (obtener("catalogo")) cargarcatalogo();
}

document.addEventListener("DOMContentLoaded", iniciar);
