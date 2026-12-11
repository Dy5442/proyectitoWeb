/* Configuracion compartida: constantes, limites y utilidades comunes del sitio. */

/* ------------------------------------------------------------
   1. CONSTANTES GENERALES
   ------------------------------------------------------------ */
// Número de WhatsApp de la empresa, sin el signo +.
const NUMERO_WHATSAPP = "51977199668";

// Cantidad máxima de caracteres del campo "descripción".
const MAXIMO_CARACTERES = 500;

function limitarDesplazamientoCarrusel(desplazamiento, anchoGrupo) {
  if (!anchoGrupo) return desplazamiento;
  const ciclo = ((desplazamiento % anchoGrupo) + anchoGrupo) % anchoGrupo;
  return ciclo === 0 ? 0 : ciclo - anchoGrupo;
}

function obtenerDesplazamientoCarrusel(estilo) {
  const matriz = estilo.transform.match(/^matrix\(([^)]+)\)$/);
  return matriz ? parseFloat(matriz[1].split(",")[4]) : 0;
}

