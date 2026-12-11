/* Interacciones del menu de navegacion responsive. */

/* ------------------------------------------------------------
   4. MENÚ RESPONSIVE (Semana 14)
   ------------------------------------------------------------
   En pantallas pequeñas el botón ☰ muestra u oculta el menú.
   - classList.add("abierto") muestra el menú porque el CSS cambia
     su display a block dentro del @media.
   - aria-expanded indica si el menú está abierto ("true") o
     cerrado ("false"). Es un atributo de accesibilidad.
   ------------------------------------------------------------ */
const botonMenu = document.getElementsByClassName("menu-toggle")[0];
const menuPrincipal = document.getElementById("menu-principal");

function abrirMenu() {
  if (!menuPrincipal || !botonMenu) return;
  menuPrincipal.classList.add("abierto");
  botonMenu.setAttribute("aria-expanded", "true");
  botonMenu.setAttribute("aria-label", "Cerrar menú");
}

function cerrarMenu() {
  if (!menuPrincipal || !botonMenu) return;
  menuPrincipal.classList.remove("abierto");
  botonMenu.setAttribute("aria-expanded", "false");
  botonMenu.setAttribute("aria-label", "Abrir menú");
}

if (botonMenu && menuPrincipal) {
  // Evento clic del botón: si está abierto lo cierra y viceversa.
  botonMenu.addEventListener("click", function () {
    if (menuPrincipal.classList.contains("abierto")) {
      cerrarMenu();
    } else {
      abrirMenu();
    }
  });

  // Al hacer clic en un enlace del menú, se cierra automáticamente.
  const enlacesMenu = menuPrincipal.getElementsByTagName("a");
  for (let i = 0; i < enlacesMenu.length; i++) {
    enlacesMenu[i].addEventListener("click", function () {
      cerrarMenu();
    });
  }

  // La tecla Escape también cierra el menú.
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      cerrarMenu();
    }
  });

  // Si el usuario hace clic fuera del menú, también se cierra.
  document.addEventListener("click", function (evento) {
    if (!menuPrincipal.classList.contains("abierto")) return;
    if (menuPrincipal.contains(evento.target)) return;
    if (botonMenu.contains(evento.target)) return;
    cerrarMenu();
  });
}

