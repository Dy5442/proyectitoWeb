/* Datos del catalogo, equipos y funciones para buscar y normalizar servicios. */

/* ------------------------------------------------------------
   2. DATOS DE LOS SERVICIOS
   ------------------------------------------------------------
   "servicios" contiene las cuatro categorías principales. Cada
   grupo de detalles representa una subcategoría con su descripción
   y sus servicios puntuales. "serviciosCatalogo" transforma esos
   grupos en las tarjetas mostradas por el catálogo.
   ------------------------------------------------------------ */
const servicios = [
  {
    id: "electrico",
    categoria: "Ingeniería eléctrica",
    nombre: "Ingeniería e Infraestructura Eléctrica",
    descripcion: "Soluciones eléctricas para mantener la continuidad y seguridad de tus instalaciones.",
    detalles: [
      {
        id: "electrico-media-tension",
        titulo: "Media tensión",
        descripcion: "Mantenimiento y evaluación de transformadores y subestaciones eléctricas.",
        imagen: "../media/trabajo_mediatension.jpg",
        alt: "Trabajo de mantenimiento en media tensión",
        elementos: [
          "Mantenimiento de transformadores.",
          "Subestaciones de distribución (SED) y puntos de medición a la intemperie (PMI).",
          "Análisis de aceite dieléctrico y pruebas termográficas.",
        ],
      },
      {
        id: "electrico-puesta-a-tierra",
        titulo: "Sistemas de puesta a tierra",
        descripcion: "Diseño, fabricación y mantenimiento de sistemas de puesta a tierra.",
        imagen: "../media/new_trabajo_tableros2.jpg",
        alt: "Instalación de sistema de puesta a tierra",
        elementos: [
          "Estudio, diseño, fabricación (alta, media y baja tensión) y mantenimiento.",
          "Entrega de certificados válidos para inspecciones.",
        ],
      },
      {
        id: "electrico-tableros",
        titulo: "Tableros e instalaciones generales",
        descripcion: "Diseño, instalación y mantenimiento de tableros e instalaciones eléctricas.",
        imagen: "../media/new_trabajo_tableros3.jpg",
        alt: "Instalación de tableros eléctricos",
        elementos: [
          "Diseño, armado, instalación, modernización y mantenimiento de tableros.",
          "Canalización, tendido de cables, grupos electrógenos y adecuación de redes.",
        ],
      },
    ],
  },
  {
    id: "bombeo",
    categoria: "Bombeo y recursos hídricos",
    nombre: "Gestión de Recursos Hídricos y Bombeo",
    descripcion: "Diagnóstico y mantenimiento de pozos tubulares, electrobombas y sistemas de bombeo.",
    detalles: [
      {
        id: "bombeo-diagnostico-pozos",
        titulo: "Diagnóstico de pozos tubulares",
        descripcion: "Inspección y evaluación de pozos tubulares con equipos de diagnóstico.",
        imagen: "../media/trabajo_pozos.jpg",
        alt: "Diagnóstico de pozo tubular",
        elementos: [
          "Inspección optoelectrónica con cámara sumergible.",
          "Desarenado, aforo y medición de niveles estático y dinámico.",
        ],
      },
      {
        id: "bombeo-mantenimiento-integral",
        titulo: "Mantenimiento integral de bombeo",
        descripcion: "Mantenimiento de electrobombas, cuartos de bombeo y sus componentes.",
        imagen: "../media/trabajo_pozos2.jpg",
        alt: "Mantenimiento integral de sistema de bombeo",
        elementos: [
          "Revisión y rebobinado de electrobombas.",
          "Mantenimiento de cuartos de bombas.",
          "Adecuación de tuberías y válvulas.",
        ],
      },
    ],
  },
  {
    id: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Mediciones, Diagnóstico y Alquiler de Equipos",
    descripcion: "Pruebas eléctricas y alquiler de instrumentos calibrados para evaluar instalaciones y equipos.",
    detalles: [
      {
        id: "mediciones-diagnostico",
        titulo: "Mediciones y diagnóstico",
        descripcion: "Pruebas eléctricas y diagnóstico con instrumentos calibrados.",
        imagen: "../media/trabajo_tableros.jpg",
        alt: "Mediciones eléctricas con equipos calibrados",
        elementos: [
          "Mediciones de corriente, voltaje, potencia y relación de transformación DTR.",
          "Telurómetros, pinzas amperimétricas, megohómetros, luxómetros y detectores de tensión.",
          "Equipos disponibles para servicio y alquiler con certificado de calibración vigente.",
        ],
      },
    ],
  },
  {
    id: "obras",
    categoria: "Obras civiles",
    nombre: "Remodelaciones y Obras Civiles",
    descripcion: "Trabajos de remodelación para conservar y mejorar espacios comerciales e industriales.",
    detalles: [
      {
        id: "obras-remodelaciones-acabados",
        titulo: "Remodelaciones y acabados",
        descripcion: "Pintura, impermeabilización y acabados para espacios industriales y comerciales.",
        imagen: "../media/pintura_remodelacion.jpeg",
        alt: "Trabajo de remodelación y pintura",
        elementos: [
          "Pintura e impermeabilización de techos.",
          "Revestimiento de pisos con cerámica o porcelanato.",
          "Diseño y armado de estructuras metálicas.",
        ],
      },
    ],
  },
];

const serviciosCatalogo = [];

for (let i = 0; i < servicios.length; i++) {
  const categoria = servicios[i];

  for (let j = 0; j < categoria.detalles.length; j++) {
    const subcategoria = categoria.detalles[j];

    serviciosCatalogo.push({
      id: subcategoria.id,
      categoriaId: categoria.id,
      categoria: categoria.categoria,
      nombre: subcategoria.titulo,
      descripcion: subcategoria.descripcion,
      imagen: subcategoria.imagen,
      alt: subcategoria.alt,
      detalles: [{
        titulo: "Incluye:",
        elementos: subcategoria.elementos,
      }],
    });
  }
}

const equiposServicio = [
  {
    id: "equipo-telurometro",
    categoriaId: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Telurómetro",
    descripcion: "Mide la resistencia de los sistemas de puesta a tierra para comprobar su seguridad.",
    imagen: "../media/telurómetro.jpg",
    alt: "Telurómetro para medir sistemas de puesta a tierra",
    detalles: [],
  },
  {
    id: "equipo-megohometro",
    categoriaId: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Megohómetro",
    descripcion: "Evalúa la resistencia de aislamiento en motores, cables y otros equipos eléctricos.",
    imagen: "../media/megóhmetro.jpg",
    alt: "Megóhmetro para evaluar aislamiento eléctrico",
    detalles: [],
  },
  {
    id: "equipo-luxometro",
    categoriaId: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Luxómetro",
    descripcion: "Mide los niveles de iluminación para verificar las condiciones de luz en áreas de trabajo.",
    imagen: "../media/luxómetro.jpg",
    alt: "Luxómetro para medir niveles de iluminación",
    detalles: [],
  },
  {
    id: "equipo-pinza-amperimetrica",
    categoriaId: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Pinza amperimétrica",
    descripcion: "Mide corriente eléctrica sin interrumpir el circuito para revisar cargas y equipos.",
    imagen: "../media/pinza_amperimétrica.jpg",
    alt: "Pinza amperimétrica para medir corriente eléctrica",
    detalles: [],
  },
  {
    id: "equipo-dtr",
    categoriaId: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Relación de transformación (DTR)",
    descripcion: "Comprueba la relación de transformación y apoya el diagnóstico de transformadores.",
    imagen: "../media/relacion_de_transformación.jpg",
    alt: "Equipo para medir la relación de transformación",
    detalles: [],
  },
  {
    id: "equipo-tacometro",
    categoriaId: "mediciones",
    categoria: "Mediciones y equipos",
    nombre: "Tacómetro",
    descripcion: "Mide la velocidad de giro de motores, ejes y otros componentes rotativos en revoluciones por minuto (RPM).",
    imagen: "../media/tacómetro.jpg",
    alt: "Tacómetro para medir la velocidad de giro",
    detalles: [],
  },
];

const catalogoCompleto = serviciosCatalogo.concat(equiposServicio);

/* ------------------------------------------------------------
   3. FUNCIONES DE APOYO
   ------------------------------------------------------------ */
// Busca un servicio por su id y devuelve el objeto completo.
// Si no lo encuentra, devuelve null.
function buscarServicioPorId(id) {
  for (let i = 0; i < servicios.length; i++) {
    if (servicios[i].id === id) {
      return servicios[i];
    }
  }

  for (let i = 0; i < catalogoCompleto.length; i++) {
    if (catalogoCompleto[i].id === id) {
      return catalogoCompleto[i];
    }
  }

  return null;
}

// Convierte las vocales con tilde y la ñ en letras simples.
// Se usa para que la búsqueda funcione aunque el usuario escriba
// "electrico" sin tilde o "pozos" con mayúsculas.
function quitarAcentos(texto) {
  const acentos = "áàäâéèëêíìïîóòöôúùüûñ";
  const sinAcentos = "aaaaeeeeiiiioooouuuun";
  let resultado = "";

  for (let i = 0; i < texto.length; i++) {
    const letra = texto.charAt(i);
    const posicion = acentos.indexOf(letra);

    if (posicion !== -1) {
      resultado += sinAcentos.charAt(posicion);
    } else {
      resultado += letra;
    }
  }

  return resultado;
}

// Deja el texto en minúsculas, sin tildes y sin espacios sobrantes.
function normalizarTexto(texto) {
  return quitarAcentos(texto.toLowerCase()).trim();
}

// Lee la dirección de la página y devuelve los ids de los servicios
// que llegaron desde el catálogo, por ejemplo:
// contacto.html?solicitud=electrico-media-tension
function obtenerServiciosDeURL() {
  const ids = [];
  const busqueda = window.location.search;

  if (busqueda.length <= 1) {
    return ids;
  }

  const partes = busqueda.substring(1).split("&");

  for (let i = 0; i < partes.length; i++) {
    const par = partes[i].split("=");

    if (par[0] === "solicitud" && par.length > 1) {
      const id = decodeURIComponent(par[1]);

      // Solo agrega el id si el servicio existe y no está repetido.
      if (buscarServicioPorId(id) && ids.indexOf(id) === -1) {
        ids.push(id);
      }
    }
  }

  return ids;
}

