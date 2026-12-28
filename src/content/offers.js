// What Coreva offers, seen three ways: by service, by problem and by kind of
// business. SOLUTIONS also have an `outcome`: `summary` there is the problem.
// Every text is a [Spanish, English] pair.

export const SERVICES = [
  {
    title: ["Páginas web", "Websites"],
    summary: [
      "Para que lo encuentren y le escriban.",
      "So people find you and message you.",
    ],
    color: "#1F6FB2",
    ink: "#FFFFFF",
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
    href: "/projects",
  },
  {
    title: ["Tiendas en línea", "Online stores"],
    summary: [
      "Catálogo, pagos y pedidos en un solo lugar.",
      "Catalog, payments and orders in one place.",
    ],
    color: "#E8557F",
    ink: "#16142E",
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
    summary: ["Para Android y iPhone.", "For Android and iPhone."],
    color: "#2FA88D",
    ink: "#16142E",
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
      "Ya hice un prototipo para choferes: ven su carga y mandan fotos de los papeles.",
      "I’ve built a prototype for drivers: they see their load and send photos of the paperwork.",
    ],
  },
  {
    title: ["Software a la medida", "Custom software"],
    summary: [
      "Un sistema hecho para la forma en que usted trabaja.",
      "Built around the way you work.",
    ],
    color: "#FFC02E",
    ink: "#16142E",
    points: [
      ["Primero veo cómo trabaja hoy", "First I look at how you work today"],
      ["Cada persona ve solo lo suyo", "Each person sees only their part"],
      ["Reportes que se entienden", "Reports that make sense"],
    ],
    proof: [
      "Así estoy construyendo CuidaCloud para las clínicas.",
      "This is how I’m building CuidaCloud for clinics.",
    ],
    href: "/projects/cuidacloud",
  },
  {
    title: ["Automatización con IA", "AI automation"],
    summary: [
      "Respuestas, recordatorios y tareas que se hacen solas.",
      "Replies, reminders and tasks that run on their own.",
    ],
    color: "#FF5B3E",
    ink: "#0D0D0D",
    points: [
      ["Contesta las preguntas de siempre", "Answers the usual questions"],
      ["Lee documentos y fotos", "Reads documents and photos"],
      ["Lo importante lo revisa una persona", "A person checks what matters"],
    ],
    proof: [
      "Mi prototipo lee la foto de un papel de carga y llena los datos.",
      "My prototype reads a photo of a freight document and fills in the data.",
    ],
  },
  {
    title: ["Nube y mantenimiento", "Cloud and maintenance"],
    summary: [
      "Su sistema en línea, con respaldo y al día.",
      "Your system online, backed up and up to date.",
    ],
    color: "#CBB8FF",
    ink: "#16142E",
    points: [
      ["Dominio, correo y publicación", "Domain, email and going live"],
      ["Copias de respaldo", "Backups"],
      ["Aviso si algo falla", "Alerts if something breaks"],
    ],
    proof: [
      "Estoy certificado en la nube de Amazon.",
      "I’m certified in Amazon’s cloud.",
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
    color: "#2FA88D",
    ink: "#16142E",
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
      "Así lo diseñé para una pupusería.",
      "I designed it this way for a pupusería.",
    ],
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
    color: "#1F6FB2",
    ink: "#FFFFFF",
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
    outcome: ["Con Cheros POS, en diseño.", "With Cheros POS, in design."],
    summary: [
      "Hoy cierra el día sin saber bien cuánto vendió ni qué falta.",
      "Today you close without really knowing what you sold or what’s missing.",
    ],
    color: "#FFC02E",
    ink: "#16142E",
    points: [
      [
        "Cobrar desde el teléfono o la compu",
        "Take payments on a phone or computer",
      ],
      ["El inventario baja con cada venta", "Stock goes down with each sale"],
      ["El total del día, claro", "A clear total for the day"],
    ],
    proof: [
      "Para esto es Cheros POS, en diseño.",
      "This is what Cheros POS is for, in design.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Dejar los expedientes de papel", "Leave paper records behind"],
    outcome: [
      "Con CuidaCloud, en desarrollo.",
      "With CuidaCloud, in development.",
    ],
    summary: [
      "Hoy buscan la carpeta mientras el paciente espera.",
      "Today someone looks for the folder while the patient waits.",
    ],
    color: "#CBB8FF",
    ink: "#16142E",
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
      "This is what CuidaCloud is for, in development.",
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
    color: "#E8557F",
    ink: "#16142E",
    points: [
      ["El repartidor escanea al salir", "The driver scans on the way out"],
      ["El cliente recibe un enlace", "The customer gets a link"],
      ["Se apaga al entregar", "It turns off on delivery"],
    ],
    proof: [
      "Es una idea en diseño. Busco negocios para probarla.",
      "This idea is in design. I’m looking for businesses to test it.",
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
    color: "#FF5B3E",
    ink: "#0D0D0D",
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
      "Appointments, records and reminders.",
    ],
    color: "#1F6FB2",
    ink: "#FFFFFF",
    points: [
      ["Página con servicios y doctores", "A site with services and doctors"],
      ["Citas en línea a cualquier hora", "Online booking at any hour"],
      [
        "Pacientes que viajan desde Estados Unidos",
        "Patients traveling from the United States",
      ],
    ],
    proof: [
      "Clínica Arias ya está en línea. CuidaCloud viene en camino.",
      "Clínica Arias is live. CuidaCloud is on the way.",
    ],
    href: "/projects/cuidacloud",
  },
  {
    title: ["Restaurantes y pupuserías", "Restaurants and pupuserías"],
    summary: ["Menú, pedidos y entregas.", "Menu, orders and deliveries."],
    color: "#F4A266",
    ink: "#16142E",
    points: [
      ["Menú con código QR", "A menu with a QR code"],
      ["Pedidos para llevar o a domicilio", "Orders for pickup or delivery"],
      ["Punto de venta con Cheros", "Point of sale with Cheros"],
    ],
    proof: [
      "Cheros POS se está diseñando para negocios como el suyo.",
      "Cheros POS is being designed for businesses like yours.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Tiendas y comercios", "Shops and retail"],
    summary: ["Ventas, inventario y catálogo.", "Sales, stock and catalog."],
    color: "#E8557F",
    ink: "#16142E",
    points: [
      ["Catálogo para mandar por WhatsApp", "A catalog to share on WhatsApp"],
      ["Saber qué se vende y qué no", "Know what sells and what doesn’t"],
      [
        "Tienda en línea cuando esté listo",
        "An online store when you’re ready",
      ],
    ],
    proof: [
      "Cheros POS se está diseñando para tiendas como la suya.",
      "Cheros POS is being designed for shops like yours.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Ferreterías", "Hardware stores"],
    summary: [
      "Miles de productos, bien contados.",
      "Thousands of products, properly counted.",
    ],
    color: "#FFC02E",
    ink: "#16142E",
    points: [
      ["Buscar un producto en segundos", "Find a product in seconds"],
      ["Aviso cuando algo se acaba", "An alert when something runs out"],
      ["Cotizaciones por WhatsApp", "Quotes on WhatsApp"],
    ],
    proof: [
      "El ferretero ya es parte de los cheros.",
      "The hardware store owner is already one of the cheros.",
    ],
    href: "/projects/cheros",
  },
  {
    title: ["Construcción y servicios", "Construction and services"],
    summary: [
      "Cotizaciones y seguimiento de trabajos.",
      "Quotes and job tracking.",
    ],
    color: "#2FA88D",
    ink: "#16142E",
    points: [
      ["Página con fotos de sus trabajos", "A site with photos of your work"],
      ["Cotizaciones ordenadas", "Organized quotes"],
      ["Cada trabajo con su avance", "Progress for each job"],
    ],
    proof: [
      "Cuénteme cómo lo lleva hoy y vemos por dónde empezar.",
      "Tell me how you handle it today and we’ll see where to start.",
    ],
  },
  {
    title: ["Escuelas y academias", "Schools and academies"],
    summary: [
      "Inscripciones, clases y pagos.",
      "Enrollment, classes and payments.",
    ],
    color: "#FF5B3E",
    ink: "#0D0D0D",
    points: [
      ["Inscripción en línea", "Online enrollment"],
      ["Lista de espera por curso", "A waiting list per course"],
      ["Avisos a los papás por WhatsApp", "WhatsApp notices for parents"],
    ],
    proof: [
      "Lo primero que construí así fue la lista de espera de Tagi Academy.",
      "The first thing I built this way was Tagi Academy’s waiting list.",
    ],
    href: "/academy",
  },
];
