/* Funciones compartidas para abrir, cerrar y configurar ventanas modales. */

/* ------------------------------------------------------------
   5. VENTANAS FLOTANTES O MODALES (Semana 14)
   ------------------------------------------------------------
   Un modal es una caja que aparece encima del contenido.
   Usamos tres funciones:
   - abrirModal: quita el atributo hidden, bloquea el scroll y
     lleva el foco al botón de cerrar.
   - cerrarModal: vuelve a ocultar la ventana y devuelve el foco
     al botón que la abrió.
   - configurarModal: conecta el botón de cerrar y el clic en el
     fondo oscuro.
   ------------------------------------------------------------ */
let modalAbierto = null;
let elementoQueAbrioModal = null;

function abrirModal(modal, abridor) {
  if (!modal) return;

  modalAbierto = modal;
  elementoQueAbrioModal = abridor || null;
  modal.hidden = false;
  document.body.style.overflow = "hidden";

  const botonCerrar = modal.getElementsByClassName("modal-cerrar")[0];
  if (botonCerrar) {
    botonCerrar.focus();
  }

}

function cerrarModal(modal, devolverFoco) {
  if (!modal) return;
  if (modal.classList.contains("cerrando")) return;

  modal.classList.add("cerrando");
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tiempoCierre = reducirMovimiento ? 0 : 180;

  window.setTimeout(function () {
    modal.hidden = true;
    modal.classList.remove("cerrando");
    document.body.style.overflow = "";

    if (modalAbierto === modal) {
      modalAbierto = null;
    }

    // Si devolverFoco no es false, regresamos el foco al botón que abrió.
    if (devolverFoco !== false && elementoQueAbrioModal && document.body.contains(elementoQueAbrioModal)) {
      elementoQueAbrioModal.focus();
    }

    elementoQueAbrioModal = null;
    modal.dispatchEvent(new Event("guresa-modal-cerrado"));
  }, tiempoCierre);
}

function configurarModal(modal) {
  if (!modal) return;

  const botonCerrar = modal.getElementsByClassName("modal-cerrar")[0];

  if (botonCerrar) {
    botonCerrar.addEventListener("click", function () {
      cerrarModal(modal);
    });
  }

  // Si el clic ocurre exactamente sobre el fondo oscuro, se cierra.
  modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
      cerrarModal(modal);
    }
  });
}

// La tecla Escape cierra cualquier modal que esté abierto.
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape" && modalAbierto) {
    cerrarModal(modalAbierto);
  }
});

