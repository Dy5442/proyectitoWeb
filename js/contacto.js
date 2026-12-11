/* Formulario de contacto, validacion de entrada y acceso rapido a WhatsApp. */

/* ------------------------------------------------------------
   7. FORMULARIO DE CONTACTO Y ENVÍO A WHATSAPP
   ------------------------------------------------------------
   Este bloque solo se ejecuta en contacto.html, porque allí existe
   el formulario #form-contacto.
   ------------------------------------------------------------ */
const formularioContacto = document.getElementById("form-contacto");

if (formularioContacto) {
  const selectorServicio = document.getElementById("servicio");
  const resumenServicios = document.getElementById("resumen-servicios-solicitados");
  const listaServiciosSolicitados = document.getElementById("lista-servicios-solicitados");
  const campoServiciosSolicitados = document.getElementById("servicios-seleccionados");
  const descripcion = document.getElementById("descripcion");
  const contadorDescripcion = document.getElementById("contador-descripcion");
  const botonVaciarFormulario = document.getElementById("vaciar-formulario");

  const serviciosSeleccionados = solicitudCompartida;
  const solicitudIniciadaDesdeCatalogo = serviciosSeleccionados.length > 0;

  // Dibuja la lista de servicios que se incluirán en la solicitud.
  function renderizarServiciosSolicitados() {
    listaServiciosSolicitados.innerHTML = "";
    const nombres = [];

    for (let i = 0; i < serviciosSeleccionados.length; i++) {
      const servicio = buscarServicioPorId(serviciosSeleccionados[i]);
      if (!servicio) continue;

      nombres.push(servicio.nombre);

      const elemento = document.createElement("li");
      elemento.textContent = servicio.nombre;
      listaServiciosSolicitados.appendChild(elemento);
    }

    campoServiciosSolicitados.value = nombres.join(", ");
    resumenServicios.hidden = nombres.length === 0;
  }

  function sincronizarSelectorServicio() {
    if (serviciosSeleccionados.length === 1) {
      const servicio = buscarServicioPorId(serviciosSeleccionados[0]);
      selectorServicio.value = servicio ? (servicio.categoriaId || servicio.id) : "";
    } else if (serviciosSeleccionados.length > 1) {
      selectorServicio.value = "varios";
    } else {
      selectorServicio.value = "";
    }

    renderizarServiciosSolicitados();
  }

  // Si llegó un solo servicio, seleccionamos su opción en el <select>.
  // Si llegaron varios, seleccionamos "Varios servicios".
  sincronizarSelectorServicio();
  window.addEventListener("guresa-solicitud-actualizada", sincronizarSelectorServicio);

  // Evento change: se ejecuta cuando el usuario cambia el <select>.
  selectorServicio.addEventListener("change", function () {
    if (!solicitudIniciadaDesdeCatalogo) return;

    if (selectorServicio.value === "varios") {
      if (serviciosSeleccionados.length < 2) {
        reemplazarSolicitudCompartida([]);
      }
    } else {
      const servicio = buscarServicioPorId(selectorServicio.value);
      reemplazarSolicitudCompartida(servicio ? [servicio.id] : []);
    }

    renderizarServiciosSolicitados();
  });

  // Contador de caracteres del campo de descripción.
  function actualizarContador() {
    contadorDescripcion.textContent = descripcion.value.length + " / " + MAXIMO_CARACTERES + " caracteres";
  }

  descripcion.addEventListener("input", actualizarContador);
  actualizarContador();

  // Botón "Vaciar solicitud": limpia el formulario y la lista de servicios.
  if (botonVaciarFormulario) {
    botonVaciarFormulario.addEventListener("click", function () {
      if (!confirm("¿Vaciar todos los datos de la solicitud?")) {
        return;
      }

      formularioContacto.reset();
      reemplazarSolicitudCompartida([]);
      renderizarServiciosSolicitados();
      actualizarContador();
    });
  }

  // Evento submit: se ejecuta al presionar "Enviar solicitud".
  formularioContacto.addEventListener("submit", function (evento) {
    // Evita que el formulario recargue la página.
    evento.preventDefault();

    // El navegador ya revisó los campos required, type="email", etc.
    // antes de ejecutar este evento submit.

    // confirm() pide una confirmación antes de abrir WhatsApp.
    if (!confirm("Se abrirá WhatsApp con tu solicitud. ¿Deseas continuar?")) {
      return;
    }

    // Leemos los valores de cada campo con document.getElementById.
    const nombreCompleto = document.getElementById("nombre-completo").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;
    const opcionServicio = selectorServicio.options[selectorServicio.selectedIndex];
    const descripcionTexto = descripcion.value;

    // Construimos el mensaje con saltos de línea (\n).
    let mensaje = "Hola, quisiera solicitar una cotización.\n";
    mensaje += "Nombres y apellidos: " + nombreCompleto + "\n";
    mensaje += "Correo: " + correo + "\n";
    mensaje += "Teléfono: " + telefono + "\n";
    mensaje += "Tipo de servicio: " + opcionServicio.textContent + "\n";

    if (campoServiciosSolicitados.value !== "") {
      mensaje += "Servicios elegidos: " + campoServiciosSolicitados.value + "\n";
    }

    mensaje += "Descripción: " + descripcionTexto;

    // encodeURIComponent convierte espacios y saltos de línea en un
    // formato que se puede enviar dentro de una dirección web.
    window.location.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje);
  });
}

/* ------------------------------------------------------------
   8. ACCESO FLOTANTE A WHATSAPP
   ------------------------------------------------------------
   Este enlace se agrega en todas las páginas para contactar
   directamente con el WhatsApp de la empresa.
   ------------------------------------------------------------ */
const enlaceContactoRapido = document.createElement("a");
enlaceContactoRapido.className = "contacto-flotante";
enlaceContactoRapido.href = "https://wa.me/" + NUMERO_WHATSAPP;
enlaceContactoRapido.target = "_blank";
enlaceContactoRapido.rel = "noopener noreferrer";
enlaceContactoRapido.setAttribute("aria-label", "Contactar por WhatsApp");
enlaceContactoRapido.title = "Contactar por WhatsApp";
enlaceContactoRapido.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M20.1 3.9A11.4 11.4 0 0 0 2.3 17.6L1 22l4.6-1.2A11.4 11.4 0 0 0 20.1 3.9Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M8.1 7.4c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.8 1.1 3 2 3.2 5 4.4c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5s-.3-.2-.7-.4l-2-.9c-.3-.1-.5-.2-.7.2-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3Z" fill="currentColor"/>' +
  '</svg>';

document.body.appendChild(enlaceContactoRapido);

