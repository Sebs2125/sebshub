export const PROFILE = {
  name: 'Sebastián Almánzar',
  fullName: 'Sebastián Almánzar Almánzar',
  role: 'Desarrollador Web & Móvil · Ingeniería en Ciencias de la Computación',
  age: 21,
  location: 'Santiago de los Caballeros, República Dominicana',
  availability: 'Disponible para trabajo remoto',
  graduation: 'Diciembre 2027 · PUCMM',
  email: 'sebastianalmanzar05@gmail.com',
  phone: '1-849-886-3100',
  githubUrl: 'https://github.com/Sebs2125',
  githubHandle: 'Sebs2125',
  liveDomain: 'https://sebs2125.me',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Fluido · Experiencia laboral diaria' },
  ],
  bioShort:
    'Tengo 21 años y curso el último año de Ingeniería en Ciencias de la Computación en PUCMM. Construyo aplicaciones web, apps móviles y sistemas con bases de datos, usando IA con criterio técnico para sacar proyectos reales a producción.',
  personalNote:
    'Fuera del editor paso tiempo con mi familia y amigos, juego videojuegos y vuelvo a la cancha de voleibol o a la mesa de ping-pong cada vez que puedo. Soy perseverante con los detalles: si algo falla, no lo suelto hasta que funcione bien.',
};

export const HERO_LAYERS = [
  {
    code: '01',
    label: 'Web & Animación',
    detail: 'React 18 · Vite · Tailwind · Framer Motion · Three.js',
    accent: '#e8923a',
  },
  {
    code: '02',
    label: 'Apps Multiplataforma',
    detail: 'Flutter Web & Mobile · Dart · WebSockets (STOMP)',
    accent: '#38bdf8',
  },
  {
    code: '03',
    label: 'Backend & Datos',
    detail: 'Java · Spring Boot · MySQL · MongoDB · Docker',
    accent: '#34d399',
  },
  {
    code: '04',
    label: 'Cloud & IA Aplicada',
    detail: 'AWS Cloud Foundations · Flujos de desarrollo con IA',
    accent: '#f5b056',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'dev-clients',
    period: 'Actualidad',
    role: 'Desarrollador de Apps Web y Móviles',
    organization: 'Proyectos con clientes reales · Vibecoder en producción',
    tag: 'Full-Stack & IA',
    summary:
      'Diseño e implementación de aplicaciones completas listas para producción, integrando pasarelas de pago, paneles administrativos, comunicación en tiempo real y bases de datos relacionales.',
    highlights: [
      'A Garage STI (sebs2125.me): plataforma completa de sorteos (en venta), Stripe, boletos en PDF y panel admin.',
      'NutriFit (en venta): app y dashboard multiplataforma en Flutter + Spring Boot + MySQL para entrenadores y nutricionistas.',
      'Uso disciplinado de IA para acelerar arquitectura, UI y pruebas manteniendo control del código.',
    ],
  },
  {
    id: 'synergies',
    period: '1 año y 8 meses',
    role: 'Atención al Cliente · Title Clearances',
    organization: 'Synergies',
    tag: 'Operación en Inglés',
    summary:
      'Gestión de procesos de Title Clearances en refinanciamiento de propiedades para clientes internacionales, cuidando tiempos de respuesta, documentación y precisión en cada caso.',
    highlights: [
      'Comunicación diaria en inglés con clientes y equipos internos.',
      'Revisión minuciosa de expedientes, seguimiento de requisitos y resolución de bloqueos.',
      'Base sólida en responsabilidad, orden y orientación al detalle bajo presión.',
    ],
  },
  {
    id: 'pucmm',
    period: 'En curso — Graduación Dic. 2027',
    role: 'Ingeniería en Ciencias de la Computación',
    organization: 'Pontificia Universidad Católica Madre y Maestra (PUCMM)',
    tag: 'Formación Universitaria',
    summary:
      'Último año de carrera enfocado en programación web, estructuras de datos, algoritmos, bases de datos, programación funcional y arquitectura en la nube.',
    highlights: [
      'Proyectos reales en Java, Spring Boot, MongoDB, MySQL, JavaScript y Haskell.',
      'Certificación AWS Academy Cloud Foundations cursada en Programación Web.',
      'Formación previa: Colegio Padre Fortín, Instituto de inglés Encom y Colegio De La Salle.',
    ],
  },
];

export const FLAGSHIP_PROJECTS = [
  {
    id: 'agarage',
    index: '01',
    name: 'A Garage STI',
    repoName: 'A Garage STI',
    category: 'Plataforma Web Full-Stack · En Venta',
    status: 'En venta · Lista para producción (disponible para cliente nuevo)',
    liveUrl: 'https://sebs2125.me',
    repoUrl: 'https://github.com/Sebs2125/RifaProLovera',
    image: '/images/agarage-showcase.jpg',
    tagline:
      'Sistema web de sorteos y números bendecidos con pagos integrados, verificación pública de boletos y panel de control.',
    description:
      'Construida para operar sorteos de alto tráfico con una interfaz rápida y transparente. Incluye catálogo interactivo de rifas, selección de boletos, integración de pagos con Stripe y cuentas bancarias, generación de comprobantes descargables y un panel administrativo para controlar ventas y resultados.',
    stack: [
      'React 18',
      'Vite 6',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
      'Stripe',
      'TanStack Query',
      'Recharts',
      'jsPDF',
      'Vercel',
    ],
    modules: [
      {
        title: 'Catálogo y Números Bendecidos',
        detail:
          'Exploración de sorteos activos, progreso de boletos vendidos en tiempo real y selección interactiva de números.',
      },
      {
        title: 'Pagos Stripe y Comprobantes PDF',
        detail:
          'Checkout integrado con @stripe/react-stripe-js, gestión de cuentas de pago y generación automática de recibos con jsPDF y html2canvas.',
      },
      {
        title: 'Verificador Público y Resultados',
        detail:
          'Consulta inmediata del estado de cada boleto (TicketVerifier) y publicación transparente de ganadores.',
      },
      {
        title: 'Panel Administrativo y Analíticas',
        detail:
          'Acceso protegido por OAuth/AdminLogin con métricas visuales en Recharts y control completo de sorteos.',
      },
    ],
  },
  {
    id: 'nutrifit',
    index: '02',
    name: 'NutriFit',
    repoName: 'NutriFit',
    category: 'App Móvil + Web · En Venta',
    status: 'En venta · Aplicación Web y Móvil Multiplataforma',
    liveUrl: null,
    repoUrl: 'https://github.com/NiwreDev/NutriFit',
    image: '/images/nutrifit-dashboard.png',
    tagline:
      'Dashboard y aplicación móvil para entrenadores físicos y nutricionistas que centraliza clientes, rutinas, dietas, ventas y chat en vivo.',
    description:
      'Solución completa cliente-servidor pensada para coaches y sus clientes. El frontend en Flutter corre tanto en web como en dispositivos móviles, conectado a una API REST en Spring Boot con base de datos MySQL 8.4 containerizada en Docker y mensajería en tiempo real con STOMP WebSockets.',
    stack: [
      'Flutter',
      'Dart',
      'Spring Boot',
      'Java',
      'MySQL 8.4',
      'Docker Compose',
      'JWT Auth',
      'STOMP WebSockets',
      'fl_chart',
    ],
    modules: [
      {
        title: 'Coach Dashboard y Gestión de Clientes',
        detail:
          'Registro de clientes, planes personalizados, evaluaciones pendientes y agenda integrada con TableCalendar.',
      },
      {
        title: 'Chat de Seguimiento en Tiempo Real',
        detail:
          'Comunicación directa coach-cliente mediante stomp_dart_client y WebSockets con autenticación JWT segura.',
      },
      {
        title: 'Comprobantes de Pago y Ventas',
        detail:
          'Aprobación o rechazo de suscripciones pendientes y seguimiento acumulado de facturación por cliente.',
      },
      {
        title: 'Rutinas, Dietas y Progreso Visual',
        detail:
          'Planes de entrenamiento con soporte multimedia (video_player, image_picker) y gráficas de evolución con fl_chart.',
      },
    ],
  },
];

export const OTHER_PROJECTS = [
  {
    name: 'ClienteHTML5conMongoDB',
    label: 'Web / Mobile Offline',
    description:
      'Aplicación web y móvil de operación local con captura geolocalizable y respaldo en MongoDB.',
    tech: ['HTML5', 'JavaScript', 'MongoDB', 'Geolocation'],
    url: 'https://github.com/Sebs2125/ClienteHTML5conMongoDB',
  },
  {
    name: 'CarroDeCompraORM',
    label: 'Backend & Persistencia',
    description:
      'Carrito de compras CRUD implementado en Java con mapeo objeto-relacional y base de datos.',
    tech: ['Java', 'ORM', 'SQL', 'Web'],
    url: 'https://github.com/Sebs2125/CarroDeCompraORM',
  },
  {
    name: 'GestionControlEventosAcad-micos',
    label: 'Gestión Universitaria',
    description:
      'Sistema web para administrar eventos académicos, registros y control de asistencia.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Web'],
    url: 'https://github.com/Sebs2125/GestionControlEventosAcad-micos',
  },
  {
    name: 'Programación Funcional',
    label: 'Algoritmos & Paradigmas',
    description:
      'Proyectos universitarios de programación funcional pura, recursión y tipos algebraicos.',
    tech: ['Haskell', 'Functional Programming'],
    url: 'https://github.com/Sebs2125/Proyecto-2-Funcional',
  },
];

export const STACK_LAYERS = [
  {
    id: 'frontend',
    title: 'Frontend & Motion',
    subtitle: 'Interfaces fluidas y animaciones ligadas al scroll',
    color: '#e8923a',
    items: [
      'React 18',
      'Vite',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'GSAP & ScrollTrigger',
      'Framer Motion',
      'Three.js',
    ],
    proof:
      'Aplicado en A Garage STI (sebs2125.me) y respaldado por certificaciones de Johns Hopkins University.',
  },
  {
    id: 'mobile',
    title: 'Móvil & Multiplataforma',
    subtitle: 'Una base de código para web, Android e iOS',
    color: '#38bdf8',
    items: [
      'Flutter',
      'Dart',
      'STOMP WebSockets',
      'Secure Storage & JWT',
      'fl_chart',
      'TableCalendar',
      'Video & Media Pickers',
    ],
    proof:
      'Aplicado en NutriFit para ofrecer dashboard de entrenadores y app móvil con chat y seguimiento en tiempo real.',
  },
  {
    id: 'backend',
    title: 'Backend, APIs & Datos',
    subtitle: 'Arquitectura limpia, persistencia y seguridad',
    color: '#34d399',
    items: [
      'Java',
      'Spring Boot',
      'MySQL 8.4',
      'MongoDB',
      'ORM & SQL',
      'REST APIs',
      'Stripe Payments',
      'Docker Compose',
    ],
    proof:
      'Backend contenerizado de NutriFit, sistemas CRUD con ORM en Java y recopilación de datos en MongoDB.',
  },
  {
    id: 'cloud-ai',
    title: 'Cloud, Fundamentos & IA',
    subtitle: 'Base algorítmica + velocidad moderna de entrega',
    color: '#f5b056',
    items: [
      'AWS Cloud Foundations',
      'Estructuras de Datos',
      'Algoritmos',
      'Git & GitHub',
      'Vercel',
      'Desarrollo Asistido por IA',
      'Haskell',
    ],
    proof:
      'Certificado por AWS Academy y UC San Diego; uso estratégico de IA para acelerar entregas sin sacrificar calidad.',
  },
];

export const CERTIFICATES = [
  {
    id: 'aws-cloud',
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy · PUCMM',
    platform: 'Credly Digital Badge',
    date: '22 Mar 2026',
    hours: '20 horas',
    code: 'Gk9TK6o5',
    verifyUrl: 'https://www.credly.com/go/Gk9TK6o5',
    accent: '#f59e0b',
    category: 'Cloud',
    instructor: 'AWS Academy · Programación Web (Prof. Carlos Alfredo Camacho)',
    summary:
      'Fundamentos de arquitectura en la nube, servicios core de AWS, seguridad, redes, almacenamiento y modelos de despliegue.',
  },
  {
    id: 'jhu-css3',
    title: 'Introduction to CSS3',
    issuer: 'Johns Hopkins University',
    platform: 'Coursera',
    date: '30 Ene 2026',
    hours: 'Certificado verificado',
    code: 'O0U04IAYF53N',
    verifyUrl: 'https://coursera.org/verify/O0U04IAYF53N',
    accent: '#38bdf8',
    category: 'Frontend',
    instructor: 'Yaakov Chaikin · Whiting School of Engineering',
    summary:
      'Diseño responsive, modelo de caja, selectores avanzados, layouts modernos y estilizado profesional con CSS3.',
  },
  {
    id: 'jhu-web',
    title: 'HTML, CSS, and JavaScript for Web Developers',
    issuer: 'Johns Hopkins University',
    platform: 'Coursera',
    date: '27 Ene 2026',
    hours: 'Certificado verificado',
    code: 'BY8ALLONAEAO',
    verifyUrl: 'https://coursera.org/verify/BY8ALLONAEAO',
    accent: '#60a5fa',
    category: 'Web Dev',
    instructor: 'Yaakov Chaikin · Whiting School of Engineering',
    summary:
      'Desarrollo web completo desde maquetación semántica y diseño adaptable hasta interactividad dinámica con JavaScript.',
  },
  {
    id: 'ucsd-ds',
    title: 'Data Structures',
    issuer: 'UC San Diego & HSE University',
    platform: 'Coursera',
    date: '14 Feb 2025',
    hours: 'Certificado verificado',
    code: 'L1XUWW6DO2Z9',
    verifyUrl: 'https://coursera.org/verify/L1XUWW6DO2Z9',
    accent: '#34d399',
    category: 'CS Core',
    instructor: 'Alexander S. Kulikov, Michael Levin, Neil Rhodes, Daniel M. Kane',
    summary:
      'Implementación y análisis de listas, pilas, colas de prioridad, tablas hash, árboles balanceados y conjuntos disjuntos.',
  },
  {
    id: 'ucsd-algo',
    title: 'Algorithmic Toolbox',
    issuer: 'UC San Diego',
    platform: 'Coursera',
    date: '07 Feb 2025',
    hours: 'Certificado verificado',
    code: '221O35CVDC01',
    verifyUrl: 'https://coursera.org/verify/221O35CVDC01',
    accent: '#a78bfa',
    category: 'CS Core',
    instructor: 'Alexander S. Kulikov, Michael Levin, Pavel A. Pevzner, Daniel M. Kane',
    summary:
      'Diseño de algoritmos eficientes: algoritmos voraces, divide y vencerás, programación dinámica y análisis de complejidad.',
  },
];
