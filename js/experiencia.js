/* Interacciones de pagina: encabezado, desplazamiento, contadores, galeria y telefono. */

/* ------------------------------------------------------------
   9. MEJORAS NUEVAS DE EXPERIENCIA DE USUARIO
   ------------------------------------------------------------
   Todo este bloque es nuevo. Cada función tiene su comentario y
   está pensada para poder explicarla en la exposición:
   - 9.1 Encabezado que cambia al bajar la página (evento scroll).
   - 9.2 Botón "Volver arriba" creado con el DOM.
   - 9.3 Contadores animados en la franja de cifras (index.html).
   - 9.4 Galería con ventana ampliada y flechas (index.html).
   - 9.5 Aviso en vivo para el teléfono del formulario.
   ------------------------------------------------------------ */

// Pregunta una sola vez si el usuario pidió "reducir movimiento"
// en su sistema. Si es true, evitamos animaciones largas.
const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ----------------------------------------------------------
   9.1. ENCABEZADO QUE CAMBIA AL HACER SCROLL
   ----------------------------------------------------------
   Cuando la página baja más de 40 px, el <header> recibe la
   clase "compacto" (el CSS reduce el logo y refuerza la sombra).
   Cuando vuelve arriba, se quita la clase.
   ---------------------------------------------------------- */
const encabezadoPagina = document.getElementsByTagName("header")[0];

// Agrega o quita la clase según la posición vertical (window.scrollY).
function actualizarEncabezado() {
  if (!encabezadoPagina) return;

  if (window.scrollY > 40) {
    encabezadoPagina.classList.add("compacto");
  } else {
    encabezadoPagina.classList.remove("compacto");
  }
}

window.addEventListener("scroll", actualizarEncabezado);
actualizarEncabezado();

/* ----------------------------------------------------------
   9.2. BOTÓN "VOLVER ARRIBA"
   ----------------------------------------------------------
   Se crea con createElement, igual que el botón de solicitud.
   Solo aparece después de bajar 500 px.
   ---------------------------------------------------------- */
const botonSubir = document.createElement("button");
botonSubir.className = "boton-subir";
botonSubir.type = "button";
botonSubir.hidden = true;
botonSubir.setAttribute("aria-label", "Volver al inicio de la página");
botonSubir.title = "Volver arriba";
botonSubir.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
  '</svg>';
document.body.appendChild(botonSubir);

// Muestra u oculta el botón según cuánto se haya bajado.
function actualizarBotonSubir() {
  botonSubir.hidden = window.scrollY < 500;
}

let animacionSubir = null;

function easeInOutCubic(progreso) {
  return progreso < 0.5
    ? 4 * Math.pow(progreso, 3)
    : 1 - Math.pow(-2 * progreso + 2, 3) / 2;
}

function cancelarAnimacionSubir() {
  if (animacionSubir !== null) {
    window.cancelAnimationFrame(animacionSubir);
    animacionSubir = null;
  }

  document.documentElement.classList.remove("desplazamiento-controlado");
}

botonSubir.addEventListener("click", function () {
  cancelarAnimacionSubir();

  const posicionInicial = window.scrollY;
  if (posicionInicial === 0) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  const duracion = Math.min(3500, Math.max(1200, posicionInicial * 0.5));
  const inicio = performance.now();
  document.documentElement.classList.add("desplazamiento-controlado");

  function animarSubida(ahora) {
    const progreso = Math.min((ahora - inicio) / duracion, 1);
    const desplazamiento = posicionInicial * (1 - easeInOutCubic(progreso));
    window.scrollTo(0, desplazamiento);

    if (progreso < 1) {
      animacionSubir = window.requestAnimationFrame(animarSubida);
      return;
    }

    window.scrollTo(0, 0);
    animacionSubir = null;
    document.documentElement.classList.remove("desplazamiento-controlado");
  }

  animacionSubir = window.requestAnimationFrame(animarSubida);
});

window.addEventListener("scroll", actualizarBotonSubir);
actualizarBotonSubir();

/* ----------------------------------------------------------
   9.3. CONTADORES ANIMADOS (solo en index.html)
   ----------------------------------------------------------
   Cada cifra tiene data-meta="14" (el valor final) y data-sufijo
   (por ejemplo " h"). Cuando la franja entra en pantalla, el
   número sube desde 0 hasta la meta en ~1.2 segundos.
   ---------------------------------------------------------- */
const cifrasContador = document.querySelectorAll("[data-meta]");

// Anima una cifra según el tiempo transcurrido.
function animarContador(elemento) {
  const meta = Number(elemento.getAttribute("data-meta"));
  const sufijo = elemento.getAttribute("data-sufijo") || "";
  const duracion = 1200; // milisegundos
  const inicio = performance.now();

  function paso(ahora) {
    // progreso va de 0 a 1 a medida que pasa el tiempo.
    const progreso = Math.min((ahora - inicio) / duracion, 1);
    elemento.textContent = Math.round(meta * progreso) + sufijo;

    if (progreso < 1) {
      window.requestAnimationFrame(paso);
    }
  }

  window.requestAnimationFrame(paso);
}

if (cifrasContador.length > 0 && !prefiereMenosMovimiento && "IntersectionObserver" in window) {
  const vigilante = new IntersectionObserver(function (entradas) {
    for (let i = 0; i < entradas.length; i++) {
      if (entradas[i].isIntersecting) {
        animarContador(entradas[i].target);
        vigilante.unobserve(entradas[i].target);
      }
    }
  }, { threshold: 0.6 });

  for (let i = 0; i < cifrasContador.length; i++) {
    vigilante.observe(cifrasContador[i]);
  }
}

/* ----------------------------------------------------------
   9.4. GALERÍA CON VENTANA AMPLIADA (solo en index.html)
   ----------------------------------------------------------
   Reutiliza abrirModal / cerrarModal / configurarModal del
   bloque 5, así que ya cierra con ×, con el fondo y con Escape.
   Las flechas ‹ › y las teclas ← → cambian de foto.
   ---------------------------------------------------------- */
const carruselGaleria = document.querySelector(".galeria-carrusel");

if (carruselGaleria) {
  const pistaGaleria = carruselGaleria.querySelector(".galeria-pista");
  const grupoGaleria = carruselGaleria.querySelector(".galeria-grupo");
  const ventanaGaleria = carruselGaleria.querySelector(".galeria-ventana");

  if (pistaGaleria && grupoGaleria && ventanaGaleria) {
    const copiaGrupoGaleria = grupoGaleria.cloneNode(true);
    copiaGrupoGaleria.setAttribute("aria-hidden", "true");
    copiaGrupoGaleria.querySelectorAll("button").forEach(function (boton) {
      boton.tabIndex = -1;
    });

    pistaGaleria.appendChild(copiaGrupoGaleria);
    carruselGaleria.classList.add("galeria-carrusel--animado");

    let arrastreGaleria = null;
    let suprimirSiguienteClicGaleria = false;

    function finalizarArrastreGaleria(evento) {
      if (!arrastreGaleria || arrastreGaleria.pointerId !== evento.pointerId) return;

      const transformacion = pistaGaleria.style.transform.match(/translateX\((-?[\d.]+)px\)/);
      const desplazamiento = limitarDesplazamientoCarrusel(
        transformacion ? parseFloat(transformacion[1]) : arrastreGaleria.desplazamientoInicial,
        arrastreGaleria.anchoGrupo
      );

      if (arrastreGaleria.anchoGrupo) {
        pistaGaleria.style.animationDelay =
          "-" + (-desplazamiento / arrastreGaleria.anchoGrupo * arrastreGaleria.duracion) + "s";
      }

      pistaGaleria.style.transform = "";
      carruselGaleria.classList.remove("galeria-carrusel--arrastrando");

      if (arrastreGaleria.enMovimiento) {
        carruselGaleria.classList.add("galeria-carrusel--arrastre-reanudado");
        suprimirSiguienteClicGaleria = true;
        window.setTimeout(function () {
          suprimirSiguienteClicGaleria = false;
        }, 0);
      }

      arrastreGaleria = null;
    }

    ventanaGaleria.addEventListener("pointerdown", function (evento) {
      if (evento.pointerType === "mouse" && evento.button !== 0) return;

      const estilo = window.getComputedStyle(pistaGaleria);
      const desplazamientoActual = obtenerDesplazamientoCarrusel(estilo);

      arrastreGaleria = {
        pointerId: evento.pointerId,
        xInicial: evento.clientX,
        desplazamientoInicial: desplazamientoActual,
        anchoGrupo: grupoGaleria.getBoundingClientRect().width,
        duracion: parseFloat(estilo.animationDuration) || 36,
        capturaActiva: false,
        enMovimiento: false
      };

      carruselGaleria.classList.add("galeria-carrusel--arrastrando");
      pistaGaleria.style.transform = "translateX(" + desplazamientoActual + "px)";
    });

    ventanaGaleria.addEventListener("pointermove", function (evento) {
      if (!arrastreGaleria || arrastreGaleria.pointerId !== evento.pointerId) return;

      const distancia = evento.clientX - arrastreGaleria.xInicial;
      if (Math.abs(distancia) > 4) arrastreGaleria.enMovimiento = true;

      if (arrastreGaleria.enMovimiento) {
        if (!arrastreGaleria.capturaActiva) {
          ventanaGaleria.setPointerCapture(evento.pointerId);
          arrastreGaleria.capturaActiva = true;
        }

        const desplazamiento = limitarDesplazamientoCarrusel(
          arrastreGaleria.desplazamientoInicial + distancia,
          arrastreGaleria.anchoGrupo
        );
        pistaGaleria.style.transform = "translateX(" + desplazamiento + "px)";
        evento.preventDefault();
      }
    });

    ventanaGaleria.addEventListener("pointerup", finalizarArrastreGaleria);
    ventanaGaleria.addEventListener("pointercancel", finalizarArrastreGaleria);
    carruselGaleria.addEventListener("pointerleave", function () {
      if (!arrastreGaleria && !ventanaGaleria.matches(":focus-within")) {
        carruselGaleria.classList.remove("galeria-carrusel--arrastre-reanudado");
      }
    });
    carruselGaleria.addEventListener("pointerenter", function () {
      if (!arrastreGaleria && !ventanaGaleria.matches(":focus-within")) {
        carruselGaleria.classList.remove("galeria-carrusel--arrastre-reanudado");
      }
    });
    carruselGaleria.addEventListener("focusout", function (evento) {
      if (!arrastreGaleria && !carruselGaleria.contains(evento.relatedTarget)) {
        carruselGaleria.classList.remove("galeria-carrusel--arrastre-reanudado");
      }
    });
    ventanaGaleria.addEventListener("dragstart", function (evento) {
      evento.preventDefault();
    });
    ventanaGaleria.addEventListener("click", function (evento) {
      if (!suprimirSiguienteClicGaleria) return;
      evento.preventDefault();
      evento.stopPropagation();
    }, true);
  }
}

const botonesGaleria = document.querySelectorAll(
  ".galeria-grupo:not([aria-hidden='true']) .galeria-boton"
);

if (botonesGaleria.length > 0) {
  let fotoActual = 0; // posición de la foto abierta dentro de la galería

  // Construcción de la ventana (se crea una sola vez).
  const modalGaleria = document.createElement("div");
  modalGaleria.className = "modal-fondo";
  modalGaleria.hidden = true;

  const contenidoGaleria = document.createElement("div");
  contenidoGaleria.className = "modal-contenido lightbox-contenido";
  contenidoGaleria.setAttribute("role", "dialog");
  contenidoGaleria.setAttribute("aria-modal", "true");
  contenidoGaleria.setAttribute("aria-label", "Foto ampliada");

  const cerrarGaleria = document.createElement("button");
  cerrarGaleria.className = "modal-cerrar";
  cerrarGaleria.type = "button";
  cerrarGaleria.setAttribute("aria-label", "Cerrar foto");
  cerrarGaleria.textContent = "×";

  const imagenGaleria = document.createElement("img");
  imagenGaleria.className = "lightbox-imagen";
  imagenGaleria.alt = "";

  const textoGaleria = document.createElement("p");
  textoGaleria.className = "lightbox-texto";
  textoGaleria.setAttribute("aria-live", "polite");

  const anteriorGaleria = document.createElement("button");
  anteriorGaleria.className = "lightbox-flecha lightbox-anterior";
  anteriorGaleria.type = "button";
  anteriorGaleria.setAttribute("aria-label", "Foto anterior");
  anteriorGaleria.textContent = "‹";

  const siguienteGaleria = document.createElement("button");
  siguienteGaleria.className = "lightbox-flecha lightbox-siguiente";
  siguienteGaleria.type = "button";
  siguienteGaleria.setAttribute("aria-label", "Foto siguiente");
  siguienteGaleria.textContent = "›";

  contenidoGaleria.appendChild(cerrarGaleria);
  contenidoGaleria.appendChild(anteriorGaleria);
  contenidoGaleria.appendChild(imagenGaleria);
  contenidoGaleria.appendChild(siguienteGaleria);
  contenidoGaleria.appendChild(textoGaleria);
  modalGaleria.appendChild(contenidoGaleria);
  document.body.appendChild(modalGaleria);
  configurarModal(modalGaleria);

  // Muestra la foto número "indice". El operador % hace que, al pasar
  // de la última, vuelva a la primera (y al revés).
  function mostrarFotoGaleria(indice) {
    fotoActual = (indice + botonesGaleria.length) % botonesGaleria.length;
    const boton = botonesGaleria[fotoActual];
    imagenGaleria.src = boton.getAttribute("data-ampliar");
    imagenGaleria.alt = boton.getElementsByTagName("img")[0].alt;
    textoGaleria.textContent =
      boton.getAttribute("data-descripcion") + " (" + (fotoActual + 1) + " de " + botonesGaleria.length + ")";
  }

  // Cada foto de la página abre la ventana en su propia posición.
  for (let i = 0; i < botonesGaleria.length; i++) {
    botonesGaleria[i].addEventListener("click", function () {
      mostrarFotoGaleria(i);
      abrirModal(modalGaleria, botonesGaleria[i]);
    });
  }

  anteriorGaleria.addEventListener("click", function () {
    mostrarFotoGaleria(fotoActual - 1);
  });
  siguienteGaleria.addEventListener("click", function () {
    mostrarFotoGaleria(fotoActual + 1);
  });

  // Flechas del teclado, solo mientras esta ventana está abierta.
  document.addEventListener("keydown", function (evento) {
    if (modalAbierto !== modalGaleria) return;

    if (evento.key === "ArrowLeft") mostrarFotoGaleria(fotoActual - 1);
    if (evento.key === "ArrowRight") mostrarFotoGaleria(fotoActual + 1);
  });
}

/* ----------------------------------------------------------
   9.5. AVISO EN VIVO PARA EL TELÉFONO (solo en contacto.html)
   ----------------------------------------------------------
   Mientras el usuario escribe, se cuentan los dígitos. Un celular
   peruano tiene 9. Si no coincide, se muestra un aviso debajo del
   campo y el formulario no se envía hasta corregirlo.
   ---------------------------------------------------------- */
const campoTelefono = document.getElementById("telefono");

if (campoTelefono) {
  const avisoTelefono = document.createElement("small");
  avisoTelefono.className = "aviso-campo";
  avisoTelefono.id = "aviso-telefono";
  avisoTelefono.setAttribute("aria-live", "polite");
  campoTelefono.setAttribute("aria-describedby", "aviso-telefono");
  campoTelefono.parentNode.appendChild(avisoTelefono);

  // Revisa el teléfono: quita espacios y signos, cuenta solo dígitos.
  function validarTelefono() {
    const soloDigitos = campoTelefono.value.replace(/\D/g, "");

    // Un número con prefijo +51 trae 11 dígitos; también es válido.
    const esValido = soloDigitos.length === 9 || (soloDigitos.length === 11 && soloDigitos.indexOf("51") === 0);

    if (campoTelefono.value === "") {
      avisoTelefono.textContent = "";
      campoTelefono.setCustomValidity("");
    } else if (esValido) {
      avisoTelefono.textContent = "Número válido.";
      avisoTelefono.className = "aviso-campo aviso-ok";
      campoTelefono.setCustomValidity("");
    } else {
      avisoTelefono.textContent = "Escribe un celular de 9 dígitos (llevas " + soloDigitos.length + ").";
      avisoTelefono.className = "aviso-campo aviso-error";
      campoTelefono.setCustomValidity("El celular debe tener 9 dígitos.");
    }
  }

  campoTelefono.addEventListener("input", validarTelefono);
}

