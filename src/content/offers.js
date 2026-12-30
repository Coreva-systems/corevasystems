// What Coreva offers, seen three ways: by service, by problem and by kind of
// business. SOLUTIONS also have an `outcome`: `summary` there is the problem.
// Every text is a [Spanish, English] pair. `picture` is what the homepage shows
// for a service, taken from a real project.

export const SERVICES = [
  {
    title: ["Páginas web", "Websites"],
    picture: {
      src: "/images/projects/clinica-arias.webp",
      from: "Clínica Arias",
    },
    summary: [
      "Para que lo encuentren y le escriban.",
      "So people find you and message you.",
    ],
    points: [
      ["Pensada primero para el teléfono", "Designed for phones first"],
      [
        "Con botón de WhatsApp, mapa y horario",
        "With a WhatsApp button, map and hours",
      ],
      ["En español, en inglés o en los dos", "In Spanish, English or both"],
    ],
    proof: [
      "Mire una: Clínica Arias, en línea desde 2024.",
      "See one: Clínica Arias, live since 2024.",
    ],
    href: "/projects/clinica-arias",
  },
  {
    title: ["Tiendas en línea", "Online stores"],
    picture: { src: "/images/projects/cheros-store.webp", from: "Cheros POS" },
    summary: [
      "Catálogo, pagos y pedidos en un solo lugar.",
      "Catalog, payments and orders in one place.",
    ],
    points: [
      [
        "Sus productos con fotos y precios",
        "Your products with photos and prices",
      ],
      ["Pago en línea o contra entrega", "Pay online or on delivery"],
      ["Los pedidos le llegan ordenados", "Orders reach you neatly organized"],
    ],
    proof: [
      "Empezamos con pocos productos y va creciendo.",
      "We start with a few products and grow from there.",
    ],
  },
  {
    title: ["Apps para el teléfono", "Mobile apps"],
    picture: {
      src: "/images/projects/logistics-phone.webp",
      from: "Coreva Logistics",
      phone: true,
    },
    summary: ["Para Android y iPhone.", "For Android and iPhone."],
    points: [
      [
        "Una sola app para los dos teléfonos",
        "One app for both kinds of phone",
      ],
      [
        "Usa la cámara, la ubicación y los avisos",
        "Uses the camera, location and notifications",
      ],
      ["Conectada con su sistema", "Connected to your system"],
    ],
    proof: [
      "Mire Coreva Logistics: una app donde los choferes ven su carga y mandan fotos de los papeles.",
      "See Coreva Logistics: an app where drivers see their load and send photos of the paperwork.",
    ],
    href: "/projects/coreva-logistics",
  },
  {
    title: ["Software a la medida", "Custom software"],
    picture: {
      src: "/images/projects/cuidacloud-schedule.webp",
      from: "CuidaCloud",
    },
    summary: [
      "Un sistema hecho para la forma en que usted trabaja.",
      "Built around the way you work.",
    ],
    points: [
      ["Primero vemos cómo trabaja hoy", "First we look at how you work today"],
      ["Cada persona ve solo lo suyo", "Each person sees only their part"],
      ["Reportes que se entienden", "Reports that make sense"],
    ],
    proof: [
      "Así construimos CuidaCloud para las clínicas.",
      "This is how we’re building CuidaCloud for clinics.",
    ],
    href: "/projects/cuidacloud",
  },
  {
    title: ["Automatización con IA", "AI automation"],
    picture: {
      src: "/images/projects/logistics-trailers.webp",
      from: "Coreva Logistics",
    },
    summary: [
      "Respuestas, recordatorios y tareas que se hacen solas.",
      "Replies, reminders and tasks that run on their own.",
    ],
    points: [
      ["Contesta las preguntas de siempre", "Answers the usual questions"],
      ["Lee documentos y fotos", "Reads documents and photos"],
      ["Lo importante lo revisa una persona", "A person checks what matters"],
    ],
    proof: [
      "Coreva Logistics lee la foto de un papel de carga y llena los datos.",
      "Coreva Logistics reads a photo of a freight document and fills in the data.",
    ],
    href: "/projects/coreva-logistics",
  },
  {
    title: ["Nube y mantenimiento", "Cloud and maintenance"],
    picture: {
      src: "/images/projects/cuidacloud-portal.webp",
      from: "CuidaCloud",
    },
    summary: [
      "Su sistema en línea, con respaldo y al día.",
      "Your system online, backed up and up to date.",
    ],
    points: [
      ["Dominio, correo y publicación", "Domain, email and going live"],
      ["Copias de respaldo", "Backups"],
      ["Aviso si algo falla", "Alerts if something breaks"],
    ],
    proof: [
      "Nuestro fundador está certificado en la nube de Amazon.",
      "Our founder is certified in Amazon’s cloud.",
    ],
    href: "/company",
  },
];

export const SOLUTIONS = [
  {
    title: ["Recibir pedidos por WhatsApp", "Take orders on WhatsApp"],
    outcome: [
      "El cliente arma su orden y le llega escrita.",
      "Customers build their order and it reaches you written out.",
    ],
    summary: [
      "Hoy le escriben «¿qué hay?» y usted contesta lo mismo cien veces.",
      "Today people ask “what do you have?” and you answer the same thing a hundred times.",
    ],
    points: [
      [
        "El cliente ve el menú y arma su orden",
        "Customers see the menu and build their order",
      ],
      [
        "Le llega escrita, con el total",
        "It reaches you written out, with the total",
      ],
      ["Usted solo confirma", "You just confirm"],
    ],
    proof: [
      "Muy pronto lo haremos para Takiros, en Ahuachapán.",
      "Soon we’ll build this for Takiros, in Ahuachapán.",
    ],
    href: "/projects/takiros",
  },
  {
    title: ["Llenar la agenda de citas", "Fill your calendar"],
    outcome: [
      "El paciente o el cliente escoge la hora solo.",
      "Patients or customers pick their own time.",
    ],
    summary: [
      "Hoy las citas viven en un cuaderno y en el teléfono de alguien.",
      "Today appointments live in a notebook and on someone’s phone.",
    ],
    points: [
      ["El cliente escoge día y hora", "Customers pick the day and time"],
      ["No se repiten horas", "No double bookings"],
      ["Le llega un recordatorio", "They get a reminder"],
    ],
    proof: [
      "Pruébelo en la demo de CuidaCloud.",
      "Try it in the CuidaCloud demo.",
    ],
    href: "/projects/cuidacloud",
  },
  {
    title: ["Cobrar y llevar el inventario", "Take payments and track stock"],
    outcome: [
      "Con Cheros POS, en desarrollo.",
      "With Cheros POS, in development for El Salvador.",
    ],
    summary: [
      "Hoy cierra el día sin saber bien cuánto vendió ni qué falta.",
      "Today you close without really knowing what you sold or what’s missing.",
    ],
    points: [
      [
        "Cobrar desde el teléfono o la compu",
        "Take payments on a phone or computer",
      ],
      ["El inventario baja con cada venta", "Stock goes down with each sale"],
      ["El total del día, claro", "A clear total for the day"],
    ],
    proof: [
      "Para esto es Cheros POS, en desarrollo.",
      "This is what Cheros POS is for. It opens first in El Salvador.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Dejar los expedientes de papel", "Leave paper records behind"],
    outcome: [
      "Con CuidaCloud, en desarrollo.",
      "With CuidaCloud, in development for El Salvador.",
    ],
    summary: [
      "Hoy buscan la carpeta mientras el paciente espera.",
      "Today someone looks for the folder while the patient waits.",
    ],
    points: [
      ["El historial en una pantalla", "The history on one screen"],
      [
        "Registro de quién abrió cada expediente",
        "A log of who opened each record",
      ],
      ["Con copias de respaldo", "With backups"],
    ],
    proof: [
      "Para esto es CuidaCloud, en desarrollo.",
      "This is what CuidaCloud is for. It is only for clinics in El Salvador.",
    ],
    href: "/projects/cuidacloud",
  },
  {
    title: ["Saber por dónde va la entrega", "Know where the delivery is"],
    outcome: [
      "Un enlace para que el cliente siga su pedido.",
      "A link so customers can follow their order.",
    ],
    summary: [
      "Hoy el cliente llama tres veces para preguntar por su comida.",
      "Today the customer calls three times to ask about their food.",
    ],
    points: [
      ["El repartidor escanea al salir", "The driver scans on the way out"],
      ["El cliente recibe un enlace", "The customer gets a link"],
      ["Se apaga al entregar", "It turns off on delivery"],
    ],
    proof: [
      "Es una idea en diseño. Buscamos negocios para probarla.",
      "This idea is in design. We’re looking for businesses to test it.",
    ],
  },
  {
    title: ["Capacitar a su equipo", "Train your team"],
    outcome: [
      "Con Tagi Academy, muy pronto.",
      "With Tagi Academy, coming soon.",
    ],
    summary: [
      "De nada sirve un sistema si nadie lo sabe usar.",
      "A system is no use if nobody knows how to use it.",
    ],
    points: [
      ["Clases en español, desde cero", "Classes in Spanish, from zero"],
      ["Computación, internet e IA", "Computers, internet and AI"],
      [
        "Con ejemplos de su propio trabajo",
        "With examples from their own work",
      ],
    ],
    proof: ["Con Tagi Academy, muy pronto.", "With Tagi Academy, coming soon."],
    href: "/academy",
  },
];

export const INDUSTRIES = [
  {
    title: ["Clínicas y dentistas", "Clinics and dentists"],
    summary: [
      "Citas, expedientes y recordatorios.",
      "Websites and online booking.",
    ],
    points: [
      ["Página con servicios y doctores", "A site with services and doctors"],
      ["Citas en línea a cualquier hora", "Online booking, with the scheduling tool you choose"],
      [
        "Pacientes que viajan desde Estados Unidos",
        "In English and Spanish",
      ],
    ],
    proof: [
      "Clínica Arias ya está en línea. CuidaCloud viene en camino.",
      "Clínica Arias is live. CuidaCloud, our clinic software, is being built for El Salvador only.",
    ],
    href: "/projects/cuidacloud",
  },
  {
    title: ["Restaurantes y pupuserías", "Restaurants and pupuserías"],
    summary: ["Menú, pedidos y entregas.", "Menu, orders and deliveries."],
    points: [
      ["Menú con código QR", "A menu with a QR code"],
      ["Pedidos para llevar o a domicilio", "Orders for pickup or delivery"],
      [
        "Punto de venta con Cheros",
        "Paid through your own Square or Stripe account",
      ],
    ],
    proof: [
      "Cheros POS se está construyendo para negocios como el suyo.",
      "See Cheros POS, our ordering and register system, in development for El Salvador.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Tiendas y comercios", "Shops and retail"],
    summary: ["Ventas, inventario y catálogo.", "Sales, stock and catalog."],
    points: [
      ["Catálogo para mandar por WhatsApp", "A catalog to share on WhatsApp"],
      ["Saber qué se vende y qué no", "Know what sells and what doesn’t"],
      [
        "Tienda en línea cuando esté listo",
        "An online store when you’re ready",
      ],
    ],
    proof: [
      "Cheros POS se está construyendo para tiendas como la suya.",
      "Cheros POS, our own system, is in development for El Salvador first.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Ferreterías", "Hardware stores"],
    summary: [
      "Miles de productos, bien contados.",
      "Thousands of products, properly counted.",
    ],
    points: [
      ["Buscar un producto en segundos", "Find a product in seconds"],
      ["Aviso cuando algo se acaba", "An alert when something runs out"],
      ["Cotizaciones por WhatsApp", "Quotes on WhatsApp"],
    ],
    proof: [
      "Cheros POS se está construyendo también para ferreterías.",
      "Cheros POS, our own system, is in development for El Salvador first.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Construcción y servicios", "Construction and services"],
    summary: [
      "Cotizaciones y seguimiento de trabajos.",
      "Quotes and job tracking.",
    ],
    points: [
      ["Página con fotos de sus trabajos", "A site with photos of your work"],
      ["Cotizaciones ordenadas", "Organized quotes"],
      ["Cada trabajo con su avance", "Progress for each job"],
    ],
    proof: [
      "Cuéntenos cómo lo lleva hoy y vemos por dónde empezar.",
      "Tell us how you handle it today and we’ll see where to start.",
    ],
  },
  {
    title: ["Escuelas y academias", "Schools and academies"],
    summary: [
      "Inscripciones, clases y pagos.",
      "Enrollment, classes and payments.",
    ],
    points: [
      ["Inscripción en línea", "Online enrollment"],
      ["Lista de espera por curso", "A waiting list per course"],
      ["Avisos a los papás por WhatsApp", "WhatsApp notices for parents"],
    ],
    proof: [
      "Así construimos la lista de espera de Tagi Academy.",
      "We built Tagi Academy’s waiting list this way.",
    ],
    href: "/projects/tagi-academy",
  },
];

export const OFFERS = {
  services: SERVICES,
  solutions: SOLUTIONS,
  industries: INDUSTRIES,
};

// The address of one offer inside its page: /services#mobile-apps
export const offerId = ({ title }) =>
  title[1]
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z ]/g, "")
    .replaceAll(" ", "-");
