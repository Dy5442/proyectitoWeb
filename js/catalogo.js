/* Catalogo de servicios y equipos: tarjetas, filtros, busqueda y solicitudes. */

/* ------------------------------------------------------------
   6. CATÁLOGO DE SERVICIOS, FILTROS Y SOLICITUD
   ------------------------------------------------------------
   Todo este bloque solo se ejecuta en servicios.html, porque allí
   existe el elemento #catalogo-servicios. En las demás páginas el
   valor de "catalogo" es null y el bloque se omite.
   ------------------------------------------------------------ */
const catalogo = document.getElementById("catalogo-servicios");

if (catalogo) {
  // Referencias a los elementos del HTML.
  const catalogoEquipos = document.getElementById("catalogo-equipos");
  const estadoCatalogoEquipos = document.getElementById("estado-catalogo-equipos");
  const busquedaEquipo = document.getElementById("busqueda-equipo");
  const mensajeSinResultadosEquipos = document.getElementById("sin-resultados-equipos");
  const filtroCategoria = document.getElementById("filtro-categoria-servicios");
  const busquedaServicio = document.getElementById("busqueda-servicio");
  const estadoFiltro = document.getElementById("estado-filtro-servicios");
  const mensajeSinResultados = document.getElementById("sin-resultados-servicios");
  const botonVerCatalogoServicios = document.getElementById("ver-catalogo-servicios");
  const botonVerCatalogoEquipos = document.getElementById("ver-catalogo-equipos");
  const modalCatalogoCompleto = document.getElementById("modal-catalogo-completo");
  const tituloCatalogoCompleto = document.getElementById("titulo-catalogo-completo");
  const gridCatalogoCompleto = document.getElementById("grid-catalogo-completo");
  const botonDesplazarIzquierda = document.getElementById("desplazar-servicios-izquierda");
  const botonDesplazarDerecha = document.getElementById("desplazar-servicios-derecha");
  const botonDesplazarEquiposIzquierda = document.getElementById("desplazar-equipos-izquierda");
  const botonDesplazarEquiposDerecha = document.getElementById("desplazar-equipos-derecha");
  const modalDetalle = document.getElementById("modal-detalle-servicio");

  const seleccionados = solicitudCompartida;

  // Objeto que guarda la tarjeta y el botón de cada servicio.
  // Se usa un objeto en lugar de buscar en el HTML cada vez.
  const tarjetas = {};

  let categoriaActiva = "todas";
  let restaurarTarjetasCatalogoCompleto = null;
  let actualizarControlesCatalogoAbierto = null;
  let botonCatalogoAbierto = null;
  let detallePendiente = null;

  // Configura los modales de esta página.
  configurarModal(modalDetalle);
  configurarModal(modalCatalogoCompleto);

  modalCatalogoCompleto.addEventListener("guresa-modal-cerrado", function () {
    if (restaurarTarjetasCatalogoCompleto) {
      restaurarTarjetasCatalogoCompleto();
      restaurarTarjetasCatalogoCompleto = null;
    }

    if (actualizarControlesCatalogoAbierto) {
      actualizarControlesCatalogoAbierto();
      actualizarControlesCatalogoAbierto = null;
    }

    if (botonCatalogoAbierto) {
      botonCatalogoAbierto.setAttribute("aria-expanded", "false");
      botonCatalogoAbierto = null;
    }

    if (detallePendiente) {
      const detalle = detallePendiente;
      detallePendiente = null;
      mostrarDetalle(detalle.servicio);
      abrirModal(modalDetalle, detalle.boton);
    }
  });

  // Devuelve true si el id ya está dentro del arreglo seleccionados.
  function servicioEstaSeleccionado(id) {
    return seleccionados.indexOf(id) !== -1;
  }

  function configurarNavegacionCatalogo(contenedor, botonIzquierda, botonDerecha) {
    function actualizarControles() {
      const maximoDesplazamiento = Math.max(0, contenedor.scrollWidth - contenedor.clientWidth);
      const desplazamientoActual = Math.min(maximoDesplazamiento, Math.max(0, contenedor.scrollLeft));

      botonIzquierda.disabled = maximoDesplazamiento <= 1 || desplazamientoActual <= 1;
      botonDerecha.disabled = maximoDesplazamiento <= 1 ||
        desplazamientoActual >= maximoDesplazamiento - 1;
    }

    function desplazar(direccion) {
      const distancia = Math.max(contenedor.clientWidth * 0.8, 240) * direccion;
      const maximoDesplazamiento = Math.max(0, contenedor.scrollWidth - contenedor.clientWidth);
      const destino = Math.min(maximoDesplazamiento, Math.max(0, contenedor.scrollLeft + distancia));

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        contenedor.scrollLeft = destino;
      } else {
        contenedor.scrollTo({ left: destino, behavior: "smooth" });
      }
    }

    botonIzquierda.addEventListener("click", function () {
      desplazar(-1);
    });
    botonDerecha.addEventListener("click", function () {
      desplazar(1);
    });
    contenedor.addEventListener("scroll", actualizarControles);
    window.addEventListener("resize", actualizarControles);

    return actualizarControles;
  }

  const actualizarControlesCatalogo = configurarNavegacionCatalogo(
    catalogo,
    botonDesplazarIzquierda,
    botonDesplazarDerecha
  );
  const actualizarControlesEquipos = catalogoEquipos
    ? configurarNavegacionCatalogo(
      catalogoEquipos,
      botonDesplazarEquiposIzquierda,
      botonDesplazarEquiposDerecha
    )
    : null;

  function configurarArrastreCatalogo(contenedor) {
    let arrastrando = false;
    let posicionInicial = 0;
    let desplazamientoInicial = 0;

    contenedor.addEventListener("mousedown", function (evento) {
      if (evento.button !== 0 || !(evento.target instanceof Element) ||
          evento.target.closest("button, a, input, select, textarea")) {
        return;
      }

      arrastrando = true;
      posicionInicial = evento.pageX;
      desplazamientoInicial = contenedor.scrollLeft;
      contenedor.classList.add("arrastrando");
    });
    document.addEventListener("mousemove", function (evento) {
      if (!arrastrando) return;

      const diferencia = posicionInicial - evento.pageX;
      if (Math.abs(diferencia) < 3) return;

      evento.preventDefault();
      contenedor.scrollLeft = desplazamientoInicial + diferencia;
    });

    function finalizarArrastre() {
      if (!arrastrando) return;

      arrastrando = false;
      contenedor.classList.remove("arrastrando");
    }

    document.addEventListener("mouseup", finalizarArrastre);
    window.addEventListener("blur", finalizarArrastre);
    contenedor.addEventListener("dragstart", function (evento) {
      evento.preventDefault();
    });
  }

  configurarArrastreCatalogo(catalogo);
  if (catalogoEquipos) {
    configurarArrastreCatalogo(catalogoEquipos);
  }

  /* ----------------------------------------------------------
     6.1. FILTRO DE CATEGORÍA
     ---------------------------------------------------------- */
  const categorias = [{ id: "todas", nombre: "Todos los servicios" }];

  for (let i = 0; i < servicios.length; i++) {
    categorias.push({
      id: servicios[i].id,
      nombre: servicios[i].categoria,
    });
  }

  for (let i = 0; i < categorias.length; i++) {
    const categoria = categorias[i];
    const opcion = document.createElement("option");
    opcion.value = categoria.id;
    opcion.textContent = categoria.nombre;
    filtroCategoria.appendChild(opcion);
  }

  filtroCategoria.value = categoriaActiva;

  /* ----------------------------------------------------------
     6.2. TARJETAS DEL CATÁLOGO
     ---------------------------------------------------------- */
  function crearTarjetaServicio(servicio, contenedor, incluirCategoria) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-servicio";

    let imagen;
    if (servicio.imagen) {
      imagen = document.createElement("img");
      imagen.src = servicio.imagen;
      imagen.alt = servicio.alt;
      imagen.className = "imagen-tarjeta-servicio";
    } else {
      imagen = document.createElement("div");
      imagen.className = "imagen-tarjeta-servicio imagen-equipo-vacia";
      imagen.setAttribute("role", "img");
      imagen.setAttribute("aria-label", "Imagen pendiente de " + servicio.nombre);
    }

    tarjeta.appendChild(imagen);

    if (incluirCategoria) {
      const cabecera = document.createElement("div");
      cabecera.className = "cabecera-tarjeta-servicio";

      const categoria = document.createElement("span");
      categoria.className = "texto-categoria";
      categoria.textContent = servicio.categoria;

      cabecera.appendChild(categoria);
      tarjeta.appendChild(cabecera);
    }

    const contenido = document.createElement("div");
    contenido.className = "contenido-tarjeta-catalogo";

    const titulo = document.createElement("h3");
    titulo.textContent = servicio.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = servicio.descripcion;

    const acciones = document.createElement("div");
    acciones.className = "acciones-tarjeta-servicio";

    // Botón "Detalle": llena el modal y lo abre.
    const botonDetalle = document.createElement("button");
    botonDetalle.type = "button";
    botonDetalle.className = "btn btn-secundario";
    botonDetalle.textContent = "Detalle";
    botonDetalle.addEventListener("click", function () {
      if (!modalCatalogoCompleto.hidden) {
        detallePendiente = {
          servicio: servicio,
          boton: botonDetalle,
        };
        cerrarModal(modalCatalogoCompleto, false);
        return;
      }

      mostrarDetalle(servicio);
      abrirModal(modalDetalle, botonDetalle);
    });

    // Botón "Solicitar".
    const botonAgregar = document.createElement("button");
    botonAgregar.type = "button";
    botonAgregar.className = "btn";
    botonAgregar.setAttribute("aria-pressed", "false");
    botonAgregar.textContent = "Solicitar";
    botonAgregar.addEventListener("click", function () {
      alternarServicio(servicio.id);
    });

    acciones.appendChild(botonDetalle);
    acciones.appendChild(botonAgregar);

    contenido.appendChild(titulo);
    contenido.appendChild(descripcion);
    contenido.appendChild(acciones);

    tarjeta.appendChild(contenido);

    contenedor.appendChild(tarjeta);

    // Guardamos las referencias para actualizarlas después.
    tarjetas[servicio.id] = {
      tarjeta: tarjeta,
      botonAgregar: botonAgregar,
    };
  }

  for (let i = 0; i < serviciosCatalogo.length; i++) {
    crearTarjetaServicio(serviciosCatalogo[i], catalogo, true);
  }

  if (catalogoEquipos) {
    for (let i = 0; i < equiposServicio.length; i++) {
      crearTarjetaServicio(equiposServicio[i], catalogoEquipos, false);
    }

    estadoCatalogoEquipos.textContent =
      "Mostrando " + equiposServicio.length + " de " + equiposServicio.length + " equipos";
    actualizarControlesEquipos();
  }

  /* ----------------------------------------------------------
     6.3. FILTRO POR CATEGORÍA Y BÚSQUEDA
     ---------------------------------------------------------- */
  function aplicarFiltros() {
    const consulta = normalizarTexto(busquedaServicio.value);
    let cantidadVisible = 0;

    for (let i = 0; i < serviciosCatalogo.length; i++) {
      const servicio = serviciosCatalogo[i];
      const tarjeta = tarjetas[servicio.id].tarjeta;

      // Construimos un texto con todos los datos del servicio para
      // que la búsqueda también encuentre palabras de los detalles.
      let textoBuscable = servicio.nombre + " " + servicio.categoria + " " + servicio.descripcion;

      for (let j = 0; j < servicio.detalles.length; j++) {
        textoBuscable += " " + servicio.detalles[j].titulo;

        for (let k = 0; k < servicio.detalles[j].elementos.length; k++) {
          textoBuscable += " " + servicio.detalles[j].elementos[k];
        }
      }

      textoBuscable = normalizarTexto(textoBuscable);

      const coincideCategoria = categoriaActiva === "todas" || servicio.categoriaId === categoriaActiva;
      const coincideBusqueda = consulta === "" || textoBuscable.indexOf(consulta) !== -1;
      const visible = coincideCategoria && coincideBusqueda;

      // El atributo hidden oculta la tarjeta sin borrarla.
      tarjeta.hidden = !visible;

      if (visible) {
        cantidadVisible++;
      }
    }

    estadoFiltro.textContent = "Mostrando " + cantidadVisible + " de " + serviciosCatalogo.length + " servicios";
    mensajeSinResultados.hidden = cantidadVisible > 0;
    actualizarControlesCatalogo();
  }

  // El evento "input" se ejecuta cada vez que el usuario escribe.
  busquedaServicio.addEventListener("input", aplicarFiltros);
  filtroCategoria.addEventListener("change", function () {
    categoriaActiva = filtroCategoria.value;
    catalogo.scrollLeft = 0;
    aplicarFiltros();
  });

  function aplicarFiltroEquipos() {
    const consulta = normalizarTexto(busquedaEquipo.value);
    let cantidadVisible = 0;

    for (let i = 0; i < equiposServicio.length; i++) {
      const equipo = equiposServicio[i];
      const tarjeta = tarjetas[equipo.id].tarjeta;
      const textoBuscable = normalizarTexto(
        equipo.nombre + " " + equipo.categoria + " " + equipo.descripcion
      );
      const visible = consulta === "" || textoBuscable.indexOf(consulta) !== -1;

      tarjeta.hidden = !visible;
      if (visible) cantidadVisible++;
    }

    estadoCatalogoEquipos.textContent =
      "Mostrando " + cantidadVisible + " de " + equiposServicio.length + " equipos";
    mensajeSinResultadosEquipos.hidden = cantidadVisible > 0;
    actualizarControlesEquipos();
  }

  busquedaEquipo.addEventListener("input", function () {
    catalogoEquipos.scrollLeft = 0;
    aplicarFiltroEquipos();
  });
  aplicarFiltroEquipos();

  function abrirCatalogoCompleto(catalogo, titulo, boton, restaurarFiltros, actualizarControles) {
    restaurarFiltros();
    catalogo.scrollLeft = 0;
    tituloCatalogoCompleto.textContent = titulo;
    gridCatalogoCompleto.innerHTML = "";

    const tarjetasMovidas = [];
    while (catalogo.firstElementChild) {
      const tarjeta = catalogo.firstElementChild;
      const marcador = document.createComment("tarjeta-catalogo");
      catalogo.insertBefore(marcador, tarjeta);
      gridCatalogoCompleto.appendChild(tarjeta);
      tarjetasMovidas.push({
        tarjeta: tarjeta,
        marcador: marcador,
      });
    }

    restaurarTarjetasCatalogoCompleto = function () {
      for (let i = 0; i < tarjetasMovidas.length; i++) {
        const referencia = tarjetasMovidas[i];
        if (referencia.marcador.parentNode) {
          referencia.marcador.parentNode.replaceChild(referencia.tarjeta, referencia.marcador);
        }
      }

      gridCatalogoCompleto.innerHTML = "";
      catalogo.scrollLeft = 0;
    };
    actualizarControlesCatalogoAbierto = actualizarControles;
    botonCatalogoAbierto = boton;
    boton.setAttribute("aria-expanded", "true");
    abrirModal(modalCatalogoCompleto, boton);
  }

  botonVerCatalogoServicios.addEventListener("click", function () {
    categoriaActiva = "todas";
    filtroCategoria.value = categoriaActiva;
    busquedaServicio.value = "";
    abrirCatalogoCompleto(
      catalogo,
      "Catálogo completo de servicios",
      botonVerCatalogoServicios,
      aplicarFiltros,
      actualizarControlesCatalogo
    );
  });

  botonVerCatalogoEquipos.addEventListener("click", function () {
    busquedaEquipo.value = "";
    abrirCatalogoCompleto(
      catalogoEquipos,
      "Catálogo completo de equipos",
      botonVerCatalogoEquipos,
      aplicarFiltroEquipos,
      actualizarControlesEquipos
    );
  });

  /* ----------------------------------------------------------
     6.4. AGREGAR Y QUITAR SERVICIOS DE LA SOLICITUD
     ---------------------------------------------------------- */
  function alternarServicio(id) {
    const servicio = buscarServicioPorId(id);
    if (!servicio) return;

    if (servicioEstaSeleccionado(id)) {
      seleccionados.splice(seleccionados.indexOf(id), 1);
    } else {
      seleccionados.push(id);
    }

    renderizarSolicitud();
  }

  // Actualiza el texto y el color de todos los botones "Solicitar".
  function actualizarTarjetasSeleccionadas() {
    for (let i = 0; i < catalogoCompleto.length; i++) {
      const servicio = catalogoCompleto[i];
      const tarjeta = tarjetas[servicio.id];
      if (!tarjeta) continue;

      const boton = tarjeta.botonAgregar;
      const agregado = servicioEstaSeleccionado(servicio.id);

      if (agregado) {
        boton.classList.add("agregado");
      } else {
        boton.classList.remove("agregado");
      }

      boton.setAttribute("aria-pressed", "" + agregado);
      boton.textContent = agregado ? "Solicitado" : "Solicitar";
      boton.setAttribute(
        "aria-label",
        agregado ? "Quitar " + servicio.nombre + " de la solicitud" : "Solicitar " + servicio.nombre
      );
    }
  }

  function renderizarSolicitud() {
    guardarSolicitudCompartida();
    actualizarTarjetasSeleccionadas();
  }

  window.addEventListener("guresa-solicitud-actualizada", actualizarTarjetasSeleccionadas);

  /* ----------------------------------------------------------
     6.5. DETALLE DEL SERVICIO EN UN MODAL
     ---------------------------------------------------------- */
  function mostrarDetalle(servicio) {
    document.getElementById("categoria-detalle-servicio").textContent = servicio.categoria;
    document.getElementById("titulo-detalle-servicio").textContent = servicio.nombre;
    document.getElementById("descripcion-detalle-servicio").textContent = servicio.descripcion;

    const imagenDetalle = document.getElementById("imagen-detalle-servicio");
    imagenDetalle.hidden = !servicio.imagen;
    if (servicio.imagen) {
      imagenDetalle.src = servicio.imagen;
      imagenDetalle.alt = servicio.alt;
    } else {
      imagenDetalle.removeAttribute("src");
      imagenDetalle.alt = "";
    }

    const contenidoDetalle = document.getElementById("contenido-detalle-servicio");
    contenidoDetalle.innerHTML = "";

    // Recorremos los grupos de detalles y creamos títulos y listas.
    for (let i = 0; i < servicio.detalles.length; i++) {
      const grupo = servicio.detalles[i];

      const seccion = document.createElement("section");
      const tituloGrupo = document.createElement("h3");
      tituloGrupo.textContent = grupo.titulo;

      const lista = document.createElement("ul");

      for (let j = 0; j < grupo.elementos.length; j++) {
        const elemento = document.createElement("li");
        const textoElemento = document.createElement("span");
        textoElemento.textContent = grupo.elementos[j];
        elemento.appendChild(textoElemento);
        lista.appendChild(elemento);
      }

      seccion.appendChild(tituloGrupo);
      seccion.appendChild(lista);
      contenidoDetalle.appendChild(seccion);
    }

    // Los servicios de mediciones enlazan al catálogo de equipos.
    if (servicio.categoriaId === "mediciones") {
      const enlaceEquipos = document.createElement("a");
      enlaceEquipos.className = "enlace-equipos";
      enlaceEquipos.href = "#equipos-servicio-alquiler";
      enlaceEquipos.textContent = "Ver catálogo de equipos";

      // Al hacer clic, se cierra la ventana y se muestra el catálogo.
      enlaceEquipos.addEventListener("click", function () {
        cerrarModal(modalDetalle, false);
      });

      contenidoDetalle.appendChild(enlaceEquipos);
    }
  }

  // Estado inicial del catálogo y de la solicitud.
  aplicarFiltros();
  renderizarSolicitud();
}

