/* Panel flotante y persistencia de los servicios elegidos durante la navegacion. */

/* Persiste la solicitud y sincroniza el panel flotante entre páginas. */
const CLAVE_SOLICITUD = "guresa-solicitud";

function cargarSolicitudCompartida() {
  const serviciosDeURL = obtenerServiciosDeURL();
  if (serviciosDeURL.length > 0) return serviciosDeURL;

  const solicitudGuardada = sessionStorage.getItem(CLAVE_SOLICITUD);
  if (!solicitudGuardada) return [];

  let idsGuardados;
  try {
    idsGuardados = JSON.parse(solicitudGuardada);
  } catch (error) {
    console.error("No se pudo leer la solicitud guardada.", error);
    sessionStorage.removeItem(CLAVE_SOLICITUD);
    return [];
  }

  if (!Array.isArray(idsGuardados)) {
    console.error("La solicitud guardada no tiene un formato válido.");
    sessionStorage.removeItem(CLAVE_SOLICITUD);
    return [];
  }

  const idsValidos = [];
  for (let i = 0; i < idsGuardados.length; i++) {
    const id = idsGuardados[i];
    if (typeof id === "string" && buscarServicioPorId(id) && idsValidos.indexOf(id) === -1) {
      idsValidos.push(id);
    }
  }

  return idsValidos;
}

const solicitudCompartida = cargarSolicitudCompartida();
const botonSolicitudFlotante = document.createElement("button");
botonSolicitudFlotante.className = "solicitud-flotante";
botonSolicitudFlotante.type = "button";
botonSolicitudFlotante.setAttribute("aria-label", "Abrir mi solicitud");
botonSolicitudFlotante.setAttribute("aria-controls", "panel-solicitud-flotante");
botonSolicitudFlotante.setAttribute("aria-haspopup", "dialog");
botonSolicitudFlotante.title = "Abrir mi solicitud";
botonSolicitudFlotante.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M7 3h10v3h3v15H4V6h3V3Zm2 3h6V5H9v1Zm-2 4v2h10v-2H7Zm0 5v2h7v-2H7Z" fill="currentColor"/>' +
  '</svg><span class="solicitud-flotante-contador" aria-hidden="true"></span>';

const modalSolicitudFlotante = document.createElement("div");
modalSolicitudFlotante.id = "panel-solicitud-flotante";
modalSolicitudFlotante.className = "modal-fondo panel-solicitud-fondo";
modalSolicitudFlotante.hidden = true;

const panelSolicitudFlotante = document.createElement("aside");
panelSolicitudFlotante.className = "modal-contenido panel-solicitud-lateral";
panelSolicitudFlotante.setAttribute("role", "dialog");
panelSolicitudFlotante.setAttribute("aria-modal", "true");
panelSolicitudFlotante.setAttribute("aria-labelledby", "titulo-panel-solicitud");

const cabeceraPanelSolicitud = document.createElement("div");
cabeceraPanelSolicitud.className = "panel-solicitud-cabecera";

const tituloPanelSolicitud = document.createElement("h2");
tituloPanelSolicitud.id = "titulo-panel-solicitud";
tituloPanelSolicitud.textContent = "Mi solicitud";

const cerrarPanelSolicitud = document.createElement("button");
cerrarPanelSolicitud.className = "modal-cerrar";
cerrarPanelSolicitud.type = "button";
cerrarPanelSolicitud.setAttribute("aria-label", "Cerrar mi solicitud");
cerrarPanelSolicitud.textContent = "×";

const listaPanelSolicitud = document.createElement("ol");
listaPanelSolicitud.className = "panel-solicitud-lista";
listaPanelSolicitud.setAttribute("aria-label", "Servicios y productos solicitados");

const estadoSolicitudVacia = document.createElement("div");
estadoSolicitudVacia.className = "panel-solicitud-vacio";
estadoSolicitudVacia.setAttribute("role", "status");
estadoSolicitudVacia.setAttribute("aria-live", "polite");

const mensajeSolicitudVacia = document.createElement("p");
mensajeSolicitudVacia.textContent = "Aún no has solicitado ningún servicio o equipo.";
estadoSolicitudVacia.appendChild(mensajeSolicitudVacia);

const piePanelSolicitud = document.createElement("div");
piePanelSolicitud.className = "panel-solicitud-pie";

const cantidadPanelSolicitud = document.createElement("p");
cantidadPanelSolicitud.className = "panel-solicitud-cantidad";
cantidadPanelSolicitud.appendChild(document.createTextNode("Elementos en tu solicitud: "));

const cantidadPanelSolicitudValor = document.createElement("strong");
cantidadPanelSolicitud.appendChild(cantidadPanelSolicitudValor);

const enviarSolicitudPanel = document.createElement("a");
enviarSolicitudPanel.className = "btn panel-solicitud-enviar";
enviarSolicitudPanel.textContent = "Enviar solicitud";

cabeceraPanelSolicitud.appendChild(tituloPanelSolicitud);
cabeceraPanelSolicitud.appendChild(cerrarPanelSolicitud);
piePanelSolicitud.appendChild(cantidadPanelSolicitud);
piePanelSolicitud.appendChild(enviarSolicitudPanel);
panelSolicitudFlotante.appendChild(cabeceraPanelSolicitud);
panelSolicitudFlotante.appendChild(listaPanelSolicitud);
panelSolicitudFlotante.appendChild(estadoSolicitudVacia);
panelSolicitudFlotante.appendChild(piePanelSolicitud);
modalSolicitudFlotante.appendChild(panelSolicitudFlotante);
document.body.appendChild(modalSolicitudFlotante);
document.body.appendChild(botonSolicitudFlotante);

configurarModal(modalSolicitudFlotante);

botonSolicitudFlotante.addEventListener("click", function () {
  abrirModal(modalSolicitudFlotante, botonSolicitudFlotante);
});

if (document.getElementById("form-contacto")) {
  enviarSolicitudPanel.href = "#form-contacto";
  enviarSolicitudPanel.addEventListener("click", function (evento) {
    if (solicitudCompartida.length === 0) return;

    evento.preventDefault();
    cerrarModal(modalSolicitudFlotante, false);
    window.setTimeout(function () {
      document.getElementById("form-contacto").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      document.getElementById("nombre-completo").focus();
    }, 190);
  });
}

function crearURLContactoSolicitud() {
  let url = "contacto.html?solicitud=" + encodeURIComponent(solicitudCompartida[0]);
  for (let i = 1; i < solicitudCompartida.length; i++) {
    url += "&solicitud=" + encodeURIComponent(solicitudCompartida[i]);
  }
  return url;
}

function renderizarSolicitudCompartida() {
  const cantidad = solicitudCompartida.length;
  botonSolicitudFlotante.setAttribute(
    "aria-label",
    cantidad === 1 ? "Abrir mi solicitud, 1 elemento" : "Abrir mi solicitud, " + cantidad + " elementos"
  );
  botonSolicitudFlotante.getElementsByClassName("solicitud-flotante-contador")[0].textContent =
    "" + cantidad;
  cantidadPanelSolicitudValor.textContent = "" + cantidad;
  listaPanelSolicitud.innerHTML = "";
  listaPanelSolicitud.hidden = cantidad === 0;
  estadoSolicitudVacia.hidden = cantidad > 0;
  enviarSolicitudPanel.textContent = cantidad === 0 ? "Ver servicios" : "Enviar solicitud";

  for (let i = 0; i < solicitudCompartida.length; i++) {
    const servicio = buscarServicioPorId(solicitudCompartida[i]);
    if (!servicio) continue;

    const elemento = document.createElement("li");
    elemento.className = "panel-solicitud-item";

    const numero = document.createElement("span");
    numero.className = "panel-solicitud-numero";
    numero.textContent = (i + 1) + ".";

    const nombre = document.createElement("span");
    nombre.className = "panel-solicitud-nombre";
    nombre.textContent = servicio.nombre;

    const quitar = document.createElement("button");
    quitar.className = "panel-solicitud-quitar";
    quitar.type = "button";
    quitar.textContent = "Quitar";
    quitar.setAttribute("aria-label", "Quitar " + servicio.nombre + " de mi solicitud");
    quitar.addEventListener("click", function () {
      const indice = solicitudCompartida.indexOf(servicio.id);
      if (indice === -1) return;

      solicitudCompartida.splice(indice, 1);
      guardarSolicitudCompartida();
      window.dispatchEvent(new Event("guresa-solicitud-actualizada"));
    });

    elemento.appendChild(numero);
    elemento.appendChild(nombre);
    elemento.appendChild(quitar);
    listaPanelSolicitud.appendChild(elemento);
  }

  if (cantidad > 0) {
    enviarSolicitudPanel.href = document.getElementById("form-contacto")
      ? "#form-contacto"
      : crearURLContactoSolicitud();
  } else {
    enviarSolicitudPanel.href = "servicios.html#catalogo-servicios";
  }
}

function guardarSolicitudCompartida() {
  sessionStorage.setItem(CLAVE_SOLICITUD, JSON.stringify(solicitudCompartida));
  renderizarSolicitudCompartida();
}

function reemplazarSolicitudCompartida(ids) {
  solicitudCompartida.length = 0;
  for (let i = 0; i < ids.length; i++) {
    if (buscarServicioPorId(ids[i]) && solicitudCompartida.indexOf(ids[i]) === -1) {
      solicitudCompartida.push(ids[i]);
    }
  }
  guardarSolicitudCompartida();
}

guardarSolicitudCompartida();

