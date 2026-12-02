import type { Articulo } from "../blog";

/**
 * Artículo «Mi riego automático no funciona: fallas comunes y qué revisar».
 *
 * Responde las búsquedas de reparación del paso 1 del SEO («reparación de riego automático»,
 * «reparación de aspersores de riego», «aspersor que no sube»). Está organizado por síntoma,
 * para diferenciarse de los artículos vecinos:
 *  - «Mantenimiento del riego automático» → prevención (qué revisar cada temporada);
 *  - «La bomba del riego no arranca» → una sola falla, en detalle.
 * Este es el índice para diagnosticar y lleva al servicio de Mantenimiento, donde se contrata
 * la reparación.
 */
export const articuloFallasRiego: Articulo = {
  slug: "riego-automatico-no-funciona",
  titulo: "Mi riego automático no funciona: fallas comunes y qué revisar",
  seoTitle: "Riego automático que no funciona: fallas comunes | Riegomax",
  seoDescription:
    "Un sector que no riega, un aspersor que no sube o una válvula que no corta: qué revisar en tu riego automático y cuándo conviene llamar a un técnico.",
  palabrasClave: [
    "riego automático no funciona",
    "reparación de riego automático",
    "aspersor no sube",
    "válvula de riego no corta",
    "reparación de aspersores de riego",
  ],
  categoria: "Mantenimiento",
  fecha: "2 Diciembre 2026",
  lectura: "6 min lectura",
  descripcion:
    "Las fallas más comunes del riego automático ordenadas por síntoma: qué puede estar pasando, qué podés revisar vos y cuándo llamar.",
  intro:
    "Llega el calor, prendés el riego después del invierno y algo no anda: un sector no riega, un aspersor no sube o aparece un charco en el medio del césped. La mayoría de las fallas del riego automático se repiten y tienen pocas causas posibles. Acá las ordenamos por síntoma, para que sepas qué puede estar pasando, qué podés revisar vos y cuándo conviene llamar a un técnico.",
  contenido: [
    // Resumen escaneable arriba: quien busca una falla quiere ubicar su caso rápido
    { tipo: "h2", texto: "Qué le pasa a tu riego: guía rápida", id: "guia-rapida" },
    {
      tipo: "tabla",
      encabezados: ["Síntoma", "Causa más probable"],
      filas: [
        ["No riega ningún sector", "Programador apagado o desconfigurado, sensor de lluvia activado, llave de paso cerrada o bomba que no arranca"],
        ["Un solo sector no riega", "Válvula que no abre: cable cortado, solenoide dañado o suciedad"],
        ["Un sector no corta y riega todo el tiempo", "Válvula trabada abierta por suciedad o con la membrana gastada"],
        ["Un aspersor no sube o no gira", "Tierra o pasto encima, boquilla tapada, poca presión o mecanismo roto"],
        ["Charco o agua que brota del césped", "Caño roto, unión floja o aspersor quebrado"],
        ["Los aspersores no llegan lejos", "Filtro sucio, pérdida en la cañería o falta de presión"],
        ["Manchas secas aunque el riego funciona", "Aspersores desalineados o tiempos de riego cortos para el verano"],
      ],
    },
    {
      tipo: "destacado",
      variante: "advertencia",
      titulo: "Antes de empezar",
      texto:
        "Cortá el agua antes de abrir una válvula o desenterrar un caño. Y si el sistema tiene bomba, no abras el tablero eléctrico: trabaja con 220 V cerca del agua y es trabajo para un electricista.",
    },

    // Una sección por síntoma, en el mismo orden que la tabla
    { tipo: "h2", texto: "No riega ningún sector", id: "no-riega-nada" },
    {
      tipo: "parrafo",
      texto:
        "Cuando no riega nada, el problema casi nunca está en los aspersores sino antes: en el programador, en el agua o en la bomba. Revisalo en este orden:",
    },
    {
      tipo: "lista",
      items: [
        "Que el programador esté encendido y en modo automático, no en apagado o en manual.",
        "Que no haya perdido la programación por un corte de luz.",
        "Que el sensor de lluvia no esté suspendiendo el riego.",
        "Que la llave de paso general antes del colector esté abierta.",
        "Si el riego tiene bomba, que arranque cuando el programador da la orden.",
      ],
    },
    {
      tipo: "enlaces",
      titulo: "Si el problema es la bomba",
      items: [
        {
          texto: "La bomba del riego no arranca: causas más comunes",
          detalle: "Tablero, programador, falta de agua o el motor, paso a paso.",
          href: "/blog/bomba-de-riego-no-arranca",
        },
      ],
    },

    { tipo: "h2", texto: "Un sector no riega", id: "un-sector-no-riega" },
    {
      tipo: "parrafo",
      texto:
        "Si el resto del jardín riega bien y un sector no, la falla está en la válvula de ese sector o en su cable. Las causas más comunes son un cable cortado entre el programador y el colector, el solenoide de la válvula dañado o suciedad que no la deja abrir.",
    },
    {
      tipo: "parrafo",
      texto:
        "Una prueba simple: muchas válvulas se pueden abrir a mano girando el solenoide. Si así el sector riega, la válvula funciona y el problema es eléctrico, en el cable o en el programador. Si tampoco riega, la válvula está trabada o tapada.",
    },

    { tipo: "h2", texto: "Un sector no corta y riega todo el tiempo", id: "no-corta" },
    {
      tipo: "parrafo",
      texto:
        "Un sector que sigue regando con el programador apagado, o que gotea siempre por los aspersores más bajos, tiene la válvula trabada abierta. Lo más común es arena o suciedad sobre la membrana, o una membrana gastada que ya no cierra.",
    },
    {
      tipo: "parrafo",
      texto:
        "Revisá primero que el solenoide no haya quedado girado después de una apertura manual. Si no es eso, la válvula hay que limpiarla o cambiarle la membrana. Mientras tanto, cerrá la llave de paso para no perder agua.",
    },

    { tipo: "h2", texto: "Un aspersor no sube o no gira", id: "aspersor-no-sube" },
    {
      tipo: "parrafo",
      texto:
        "Es la consulta más frecuente al empezar la temporada. Antes de pensar que está roto, revisá lo simple:",
    },
    {
      tipo: "lista",
      items: [
        "Tierra, pasto o raíces encima de la tapa que no lo dejan subir.",
        "La boquilla tapada con arena: se saca y se lava.",
        "Si son varios aspersores del mismo sector, puede faltar presión: el problema no es el aspersor.",
        "Si sube pero no gira, en los rotores puede ser el mecanismo de giro, que se cambia.",
        "Si quedó hundido por debajo del césped, hay que levantarlo para que riegue parejo.",
      ],
    },

    { tipo: "h2", texto: "Charco o agua que brota del césped", id: "perdida" },
    {
      tipo: "parrafo",
      texto:
        "Un charco que aparece siempre en el mismo lugar, o agua que brota del césped cuando riega un sector, indica una pérdida. Puede ser un caño partido, una unión que se aflojó o un aspersor quebrado, muchas veces por la cortadora de césped o por una estaca. Hay que abrir el lugar, cambiar la pieza y probar el sector antes de tapar.",
    },

    { tipo: "h2", texto: "Los aspersores no llegan lejos", id: "poca-presion" },
    {
      tipo: "parrafo",
      texto:
        "Si los aspersores riegan pero no llegan a cubrir su alcance, el agua no llega con fuerza. Revisá que el filtro no esté sucio y que no haya una pérdida en ese sector. Si pasa en todos los sectores a la vez, sobre todo en verano, puede ser la presión de la red de tu casa.",
    },
    {
      tipo: "enlaces",
      titulo: "Si el problema es la presión",
      items: [
        {
          texto: "Poca presión de agua en casa: causas y cuándo conviene una bomba",
          detalle: "Cómo saber si la presión alcanza para el riego.",
          href: "/blog/poca-presion-de-agua-en-casa",
        },
      ],
    },

    { tipo: "h2", texto: "Manchas secas aunque el riego funciona", id: "manchas-secas" },
    {
      tipo: "parrafo",
      texto:
        "Si todo funciona pero aparecen manchas amarillas, el riego no está llegando parejo. Puede ser un aspersor que se movió y ya no alcanza al de al lado, o tiempos de riego que quedaron cortos de la primavera. Al empezar el verano conviene revisar la orientación de cada aspersor y aumentar los minutos de los sectores al sol.",
    },
    {
      tipo: "destacado",
      variante: "consejo",
      titulo: "Si las manchas están desde siempre",
      texto:
        "Cuando un sector nunca regó bien, el problema suele ser de diseño: aspersores demasiado separados o más aspersores de los que la presión puede mover. Ahí no alcanza con regular; hay que reubicar o dividir el sector.",
    },

    // Cuándo llamar: lleva al servicio de Mantenimiento
    { tipo: "h2", texto: "Cuándo conviene llamar a un técnico", id: "cuando-llamar" },
    {
      tipo: "parrafo",
      texto:
        "Muchas de estas fallas se resuelven limpiando una boquilla o reprogramando el reloj. Conviene llamar a un técnico cuando:",
    },
    {
      tipo: "lista",
      items: [
        "Hay que abrir una válvula o cambiarle la membrana.",
        "La pérdida está bajo tierra y no sabés por dónde pasa la cañería.",
        "El problema es eléctrico: cables, solenoides, programador o tablero.",
        "Un sector nunca regó bien y hay que rediseñarlo.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "En Riegomax reparamos sistemas de riego aunque los haya instalado otra empresa: localizamos la falla, cambiamos la pieza dañada y probamos el sistema sector por sector para que vuelva a regar parejo.",
    },

    {
      tipo: "enlaces",
      titulo: "Para seguir",
      items: [
        {
          texto: "Reparación de riego automático",
          detalle: "Reparamos sistemas de riego, también los instalados por otros, en Moreno y zona oeste.",
          href: "/servicios/mantenimiento",
        },
        {
          texto: "Mantenimiento del riego automático",
          detalle: "Qué revisar cada temporada para que no vuelva a fallar.",
          href: "/blog/mantener-filtros-y-valvulas",
        },
        {
          texto: "Instalación de sistemas de riego automático",
          detalle: "Si el riego es viejo o nunca funcionó bien, a veces conviene rehacerlo.",
          href: "/servicios/sistemas-de-riego",
        },
      ],
    },
  ],
};
