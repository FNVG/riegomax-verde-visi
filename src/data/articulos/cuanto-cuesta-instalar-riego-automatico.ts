import type { Articulo } from "../blog";

/**
 * Artículo «¿Cuánto cuesta instalar riego automático?» (pasos 3 y 4 del SEO).
 *
 * Responde las búsquedas de precio del paso 1 («riego automático precio», «cuánto cuesta un
 * sistema de riego automático para jardín», «precio m2»). El dueño prefiere no publicar
 * precios porque varían mucho según cada jardín, así que el artículo explica qué define el
 * precio y ofrece la cotización gratuita como paso siguiente.
 *
 * Está en su propio archivo por su largo; se suma a la lista en src/data/blog.ts.
 */
export const articuloPrecioRiego: Articulo = {
  slug: "cuanto-cuesta-instalar-riego-automatico",
  titulo: "¿Cuánto cuesta instalar riego automático?",
  seoTitle: "Precio del riego automático: qué lo define | Riegomax",
  seoDescription:
    "Qué hace subir o bajar el precio de un riego automático, qué tiene que incluir el presupuesto y cómo compararlo. En zona oeste, la cotización es gratis.",
  palabrasClave: [
    "riego automático precio",
    "cuánto cuesta un sistema de riego automático",
    "instalación riego automático precio",
    "riego automático precio m2",
    "presupuesto riego automático",
  ],
  categoria: "Guías",
  fecha: "2 Diciembre 2026",
  lectura: "6 min lectura",
  descripcion:
    "Qué define el precio de un sistema de riego automático, qué tiene que incluir el presupuesto y cómo pedir una cotización gratuita.",
  intro:
    "Si estás pensando en poner riego automático antes del verano, lo primero que querés saber es cuánto sale. La respuesta honesta es que no hay un precio fijo: dos jardines del mismo tamaño pueden tener presupuestos muy distintos. Pero el precio no es un misterio, sale de unos pocos datos que se pueden medir. Acá te contamos cuáles son, qué tiene que incluir un presupuesto y cómo pedir el tuyo sin cargo.",
  contenido: [
    // Respuesta corta arriba: por qué no hay un número único y cuál es el paso siguiente
    { tipo: "h2", texto: "Por qué no hay un precio fijo", id: "respuesta-corta" },
    {
      tipo: "parrafo",
      texto:
        "El precio de un riego automático depende de la superficie del jardín, de cuántos sectores hacen falta, de si se riega con aspersores, con goteo o con los dos, y de la presión de agua de tu casa. Por eso cualquier número que se dé sin conocer el jardín es una estimación que después puede cambiar bastante.",
    },
    {
      tipo: "destacado",
      variante: "consejo",
      titulo: "La cotización es gratis",
      texto:
        "En Riegomax la cotización no tiene costo ni compromiso: con los datos de tu jardín te pasamos un presupuesto con el diseño por sectores, para que sepas exactamente qué incluye.",
    },

    // Qué incluye: la duda principal de quien compara presupuestos
    { tipo: "h2", texto: "Qué incluye el precio de un riego automático", id: "que-incluye" },
    {
      tipo: "parrafo",
      texto: "Un presupuesto completo de instalación de riego tiene que incluir todo esto:",
    },
    {
      tipo: "lista",
      items: [
        "El diseño del sistema por sectores, según el sol, la sombra y lo que hay plantado.",
        "La medición de la presión y el caudal de agua de la casa.",
        "El zanjeo y la reposición del césped que se levanta.",
        "La cañería, el colector y una electroválvula por sector.",
        "Los aspersores emergentes para el césped y las líneas de goteo para canteros y cercos.",
        "El programador y, si lo pedís, el sensor de lluvia o el módulo Wifi.",
        "La prueba sector por sector, la regulación de los aspersores y la explicación de cómo usarlo.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Al comparar precios, fijate que estén todos los puntos. A veces un presupuesto más barato deja afuera el programador, la reposición del pasto o la prueba final, y la diferencia aparece después.",
    },

    // Factores: explica de dónde sale el precio
    { tipo: "h2", texto: "Qué hace subir o bajar el precio", id: "factores" },
    {
      tipo: "parrafo",
      texto: "Estos son los factores que más pesan en el presupuesto de un riego automático:",
    },
    {
      tipo: "tabla",
      encabezados: ["Factor", "Por qué cambia el precio"],
      filas: [
        ["Tamaño del jardín", "Más superficie significa más aspersores, más cañería y más metros de zanja."],
        ["Cantidad de sectores", "Cada sector suma una electroválvula y su cable hasta el programador."],
        ["Aspersión o goteo", "El césped se riega con aspersores y los canteros con goteo: son materiales distintos y muchos jardines necesitan los dos."],
        ["Presión de agua", "Si la red no alcanza, hay que sumar una bomba y un tablero eléctrico. Es uno de los factores que más mueven el presupuesto."],
        ["Suelo y obstáculos", "Tosca, raíces, caminos o contrapisos que hay que cruzar hacen más lento el zanjeo."],
        ["Programador y accesorios", "El módulo Wifi y el sensor de lluvia suman al precio, pero ahorran agua desde el primer verano."],
      ],
    },
    {
      tipo: "enlaces",
      titulo: "Para entender mejor estos factores",
      items: [
        {
          texto: "Riego por goteo o aspersión: cuál conviene",
          detalle: "Las diferencias entre los dos sistemas y dónde usar cada uno.",
          href: "/blog/riego-por-goteo-vs-aspersion",
        },
        {
          texto: "Cuándo hace falta una bomba para el riego",
          detalle: "Instalación de bombas de agua para casas y sistemas de riego.",
          href: "/servicios/bombas-de-agua",
        },
      ],
    },

    // Tipos de jardín: ayuda a ubicarse sin dar números
    { tipo: "h2", texto: "Jardín chico, mediano o grande: qué pesa más", id: "tipos-de-jardin" },
    {
      tipo: "tabla",
      encabezados: ["Jardín", "Cómo suele ser", "Lo que más pesa en el precio"],
      filas: [
        ["Chico", "Césped y uno o dos canteros", "El programador y las válvulas: son la base de cualquier sistema, aunque el jardín sea chico."],
        ["Mediano", "Césped, canteros y cerco vivo", "La cantidad de sectores y la combinación de aspersión y goteo."],
        ["Grande o con poca presión", "Varios sectores, a veces con bomba", "La bomba, el tablero eléctrico y los metros de zanja."],
      ],
    },

    // Precio por m²: búsqueda real del paso 1
    { tipo: "h2", texto: "¿Conviene calcular el riego por metro cuadrado?", id: "precio-m2" },
    {
      tipo: "parrafo",
      texto:
        "Mucha gente busca el precio del riego automático por m², pero ese número engaña. Un jardín de 100 m² con forma irregular, muchos canteros y poca presión puede costar más que uno de 200 m² rectangular y de puro césped. Lo que define el precio no es solo la superficie, sino cuántos sectores y cuántos aspersores hacen falta para regar parejo. Por eso preferimos cotizar cada jardín.",
    },

    // Kit o profesional: responde a quien compara con los kits de ferretería
    { tipo: "h2", texto: "Kit de ferretería o instalación profesional", id: "kit-o-profesional" },
    {
      tipo: "parrafo",
      texto:
        "Los kits de riego que venden en ferreterías sirven para macetas, un balcón o un cantero chico. Para un jardín con césped, en cambio, el sistema tiene que estar diseñado según la presión de tu casa y dividido en sectores, con la cañería enterrada y los aspersores ubicados para que sus chorros se crucen. Cuando eso no se hace, aparecen manchas secas, aspersores que mojan la pared y sectores que nunca terminan de regar bien.",
    },
    {
      tipo: "destacado",
      variante: "advertencia",
      titulo: "Lo barato que sale caro",
      texto:
        "Corregir un riego mal diseñado, moviendo aspersores, sumando sectores o cambiando cañerías ya enterradas, suele costar más que haberlo diseñado bien desde el principio.",
    },

    // Costo de mantenerlo: completa la decisión de compra
    { tipo: "h2", texto: "Cuánto cuesta mantener el riego", id: "mantenimiento" },
    {
      tipo: "parrafo",
      texto:
        "Una vez instalado, el riego automático gasta poco. Bien programado, usa menos agua que la manguera, porque riega solo lo necesario y en los horarios en que menos se evapora. Con un sensor de lluvia, además, no riega cuando llueve.",
    },
    {
      tipo: "parrafo",
      texto:
        "Lo que sí conviene es una revisión al empezar la temporada: limpiar los filtros, revisar que todos los aspersores suban y giren, y ajustar los tiempos del programador para el verano.",
    },

    // Cómo pedir un presupuesto: paso siguiente para quien está por contratar
    { tipo: "h2", texto: "Cómo pedir un presupuesto que se pueda comparar", id: "presupuesto" },
    {
      tipo: "parrafo",
      texto: "Para comparar presupuestos de riego de igual a igual, pedí que detallen:",
    },
    {
      tipo: "lista",
      items: [
        "Cuántos sectores y cuántos aspersores lleva el sistema.",
        "Qué marca de programador y de aspersores se va a instalar.",
        "Si incluye la reposición del césped.",
        "Si hace falta bomba o tablero eléctrico, y si están incluidos.",
        "Cuántos días lleva la instalación.",
        "Qué pasa si un sector queda seco después de instalado.",
      ],
    },
    {
      tipo: "parrafo",
      texto:
        "Con esa misma lista podés pedirnos la cotización: es gratuita y te sirve para comparar con cualquier otro presupuesto.",
    },

    // Preguntas frecuentes: dudas antes de contratar, distintas de las de la página de servicio
    { tipo: "h2", texto: "Preguntas frecuentes", id: "preguntas" },
    { tipo: "h3", texto: "¿La cotización se cobra?" },
    { tipo: "parrafo", texto: "No. La cotización es gratuita y sin compromiso." },
    { tipo: "h3", texto: "¿Cuántos días lleva la instalación?" },
    {
      tipo: "parrafo",
      texto:
        "Depende del tamaño del jardín y de la cantidad de sectores. Los jardines grandes o que necesitan bomba llevan más tiempo que un jardín chico de puro césped.",
    },
    { tipo: "h3", texto: "¿Se puede instalar por etapas?" },
    {
      tipo: "parrafo",
      texto:
        "Sí. Se puede empezar por el césped y dejar el colector preparado para sumar los canteros más adelante. Conviene planificarlo todo desde el principio para no abrir zanjas dos veces.",
    },
    { tipo: "h3", texto: "¿Se rompe el césped al hacer las zanjas?" },
    {
      tipo: "parrafo",
      texto:
        "Las zanjas son angostas y el pasto se levanta con cuidado para volver a colocarlo al final. Con riego se recupera rápido, sobre todo en primavera y verano.",
    },
    { tipo: "h3", texto: "¿Aumenta mucho la boleta del agua?" },
    {
      tipo: "parrafo",
      texto:
        "Depende de si tu servicio de agua tiene medidor. En cualquier caso, un riego automático bien programado usa menos agua que regar con manguera, porque no desperdicia en caminos ni paredes y no riega cuando llueve.",
    },

    {
      tipo: "enlaces",
      titulo: "Para seguir",
      items: [
        {
          texto: "Instalación de sistemas de riego automático",
          detalle: "Diseño por sectores, instalación y programación en Moreno y zona oeste. Cotización gratuita.",
          href: "/servicios/sistemas-de-riego",
        },
        {
          texto: "Errores que encarecen una instalación de riego",
          detalle: "Los problemas más comunes y cómo evitarlos.",
          href: "/blog/errores-comunes-instalacion-riego",
        },
        {
          texto: "Mantenimiento del riego automático",
          detalle: "Qué revisar al empezar cada temporada.",
          href: "/blog/mantener-filtros-y-valvulas",
        },
      ],
    },
  ],
};
