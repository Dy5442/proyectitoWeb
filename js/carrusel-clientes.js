/* Interaccion del carrusel de clientes: duplicacion continua y control por arrastre. */

// Duplica los logotipos y permite arrastrar la pista sin cortar el bucle.
const carruselClientes = document.querySelector(".clientes-carrusel");

if (carruselClientes) {
  const pistaClientes = carruselClientes.querySelector(".clientes-pista");
  const grupoClientes = carruselClientes.querySelector(".clientes-grupo");

  if (pistaClientes && grupoClientes) {
    const copiaGrupoClientes = grupoClientes.cloneNode(true);
    copiaGrupoClientes.setAttribute("aria-hidden", "true");
    copiaGrupoClientes.querySelectorAll("a").forEach(function (enlace) {
      enlace.tabIndex = -1;
    });

    pistaClientes.appendChild(copiaGrupoClientes);
    carruselClientes.classList.add("clientes-carrusel--animado");

    const ventanaClientes = carruselClientes.querySelector(".clientes-ventana");
    let arrastre = null;
    let suprimirSiguienteClic = false;

    function finalizarArrastre(evento) {
      if (!arrastre || arrastre.pointerId !== evento.pointerId) return;

      const transformacion = pistaClientes.style.transform.match(/translateX\((-?[\d.]+)px\)/);
      const desplazamiento = limitarDesplazamientoCarrusel(
        transformacion ? parseFloat(transformacion[1]) : arrastre.desplazamientoInicial,
        arrastre.anchoGrupo
      );

      if (arrastre.anchoGrupo) {
        pistaClientes.style.animationDelay =
          "-" + (-desplazamiento / arrastre.anchoGrupo * arrastre.duracion) + "s";
      }

      pistaClientes.style.transform = "";
      carruselClientes.classList.remove("clientes-carrusel--arrastrando");

      if (arrastre.enMovimiento) {
        suprimirSiguienteClic = true;
        window.setTimeout(function () {
          suprimirSiguienteClic = false;
        }, 0);
      }

      arrastre = null;
    }

    ventanaClientes.addEventListener("pointerdown", function (evento) {
      if (evento.pointerType === "mouse" && evento.button !== 0) return;

      const estilo = window.getComputedStyle(pistaClientes);
      const desplazamientoActual = obtenerDesplazamientoCarrusel(estilo);

      arrastre = {
        pointerId: evento.pointerId,
        xInicial: evento.clientX,
        desplazamientoInicial: desplazamientoActual,
        anchoGrupo: grupoClientes.getBoundingClientRect().width,
        duracion: parseFloat(estilo.animationDuration) || 28,
        capturaActiva: false,
        enMovimiento: false
      };

      carruselClientes.classList.add("clientes-carrusel--arrastrando");
      pistaClientes.style.transform = "translateX(" + desplazamientoActual + "px)";
    });

    ventanaClientes.addEventListener("pointermove", function (evento) {
      if (!arrastre || arrastre.pointerId !== evento.pointerId) return;

      const distancia = evento.clientX - arrastre.xInicial;
      if (Math.abs(distancia) > 4) arrastre.enMovimiento = true;

      if (arrastre.enMovimiento) {
        if (!arrastre.capturaActiva) {
          ventanaClientes.setPointerCapture(evento.pointerId);
          arrastre.capturaActiva = true;
        }

        const desplazamiento = limitarDesplazamientoCarrusel(
          arrastre.desplazamientoInicial + distancia,
          arrastre.anchoGrupo
        );
        pistaClientes.style.transform = "translateX(" + desplazamiento + "px)";
        evento.preventDefault();
      }
    });

    ventanaClientes.addEventListener("pointerup", finalizarArrastre);
    ventanaClientes.addEventListener("pointercancel", finalizarArrastre);
    ventanaClientes.addEventListener("dragstart", function (evento) {
      evento.preventDefault();
    });
    ventanaClientes.addEventListener("click", function (evento) {
      if (!suprimirSiguienteClic) return;
      evento.preventDefault();
      evento.stopPropagation();
    }, true);
  }
}

