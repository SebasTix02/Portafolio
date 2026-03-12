export const personalInfo = {
  name: 'Mateo Sebastián',
  lastName: 'Tixilema Merchán',
  role: { es: 'Desarrollador de Software & Ingeniero de Datos', en: 'Software Developer & Data Engineer' },
  location: 'Ambato, Tungurahua — Ecuador',
  email: 'sebastixi2002@gmail.com',
  phone: '+593 995120379',
  linkedin: 'https://www.linkedin.com/in/mateo-sebastian-tixilemamerchan-29728b344',
  github: 'https://github.com/mateo-tixilema',
  formspreeId: 'xgejkdpw',
};

export const stats = [
  { value: '3+', label: { es: 'Años de experiencia', en: 'Years of experience' } },
  { value: '10+', label: { es: 'Proyectos entregados', en: 'Projects delivered' } },
  { value: '9+', label: { es: 'Certificaciones', en: 'Certifications' } },
  { value: '9.2', label: { es: 'Promedio académico', en: 'Academic GPA' } },
];

export const skills = [
  { category: { es: 'Lenguajes', en: 'Languages' }, items: [
    { name: 'Python', level: 90, icon: '🐍' },
    { name: 'JavaScript', level: 85, icon: '⚡' },
    { name: 'TypeScript', level: 80, icon: '🔷' },
    { name: 'SQL', level: 88, icon: '🗃️' },
    { name: 'Java', level: 75, icon: '☕' },
    { name: 'C#', level: 70, icon: '🔶' },
  ]},
  { category: { es: 'Frameworks & Librerías', en: 'Frameworks & Libraries' }, items: [
    { name: 'React', level: 85, icon: '⚛️' },
    { name: 'Angular', level: 75, icon: '🅰️' },
    { name: 'SpringBoot', level: 72, icon: '🍃' },
    { name: 'Node.js', level: 78, icon: '🟢' },
  ]},
  { category: { es: 'Datos & Cloud', en: 'Data & Cloud' }, items: [
    { name: 'PostgreSQL', level: 85, icon: '🐘' },
    { name: 'MongoDB', level: 70, icon: '🍃' },
    { name: 'Power BI', level: 82, icon: '📊' },
    { name: 'ArcGIS / Leaflet', level: 75, icon: '🗺️' },
    { name: 'Machine Learning', level: 70, icon: '🤖' },
  ]},
];

export const experiences = [
  {
    id: 1,
    role: { es: 'Desarrollador de Sistemas e Ingeniero de Datos', en: 'Systems Developer & Data Engineer' },
    company: 'Fideos Victoria',
    location: 'Ambato',
    period: { es: 'Enero 2025 — Junio 2025', en: 'Jan 2025 — Jun 2025' },
    description: {
      es: [
        'Diseñé e implementé el sistema principal de base de datos relacional',
        'Panel de Business Intelligence para decisiones basadas en datos',
        'App web geoespacial: OSRM + Leaflet + ArcGIS para logística automatizada',
        'App web de predicción de producción con ML y optimización logística',
      ],
      en: [
        'Designed and implemented the main relational database system',
        'Business Intelligence dashboard for data-driven decisions',
        'Geospatial web app: OSRM + Leaflet + ArcGIS for automated logistics',
        'Production prediction web app with ML and logistics optimization',
      ],
    },
    stack: ['Python', 'PostgreSQL', 'React', 'Power BI', 'OSRM', 'ArcGIS', 'ML'],
  },
  {
    id: 2,
    role: { es: 'Desarrollador de Tecnologías de la Información', en: 'IT Developer' },
    company: 'EP-EMA',
    location: 'Ambato',
    period: { es: 'Julio 2022 — Agosto 2024', en: 'Jul 2022 — Aug 2024' },
    description: {
      es: [
        'Sistema de gestión de archivos interdepartamental',
        'Chatbot de acceso a información institucional',
        'Sistema de notificaciones para tesorería',
      ],
      en: [
        'Interdepartmental file management system',
        'Institutional information access chatbot',
        'Treasury notifications system',
      ],
    },
    stack: ['Java', 'SpringBoot', 'Angular', 'PostgreSQL', 'Oracle'],
  },
];

export const projects = [
  {
    id: 1,
    title: { es: 'Predicción de Producción y Optimización de Recursos', en: 'Production Prediction & Resource Optimization' },
    date: { es: 'Junio 2025', en: 'June 2025' },
    type: 'Producción',
    description: {
      es: 'App web con Machine Learning + algoritmo ACO (Ant Colony Optimization) para Fideos Victoria. Mejora de planificación productiva y eficiencia logística.',
      en: 'Web app with Machine Learning + ACO (Ant Colony Optimization) algorithm for Fideos Victoria. Improved production planning and logistics efficiency.',
    },
    stack: ['Python', 'React', 'PostgreSQL', 'Scikit-learn', 'ACO'],
    link: 'https://repositorio.uta.edu.ec/server/api/core/bitstreams/705249fa-3792-41f8-b3c3-8ac5e0c76345/content',
    featured: true,
  },
  {
    id: 2,
    title: { es: 'Aplicación Web Mercury', en: 'Mercury Web Application' },
    date: { es: 'Junio 2024', en: 'June 2024' },
    type: 'Institucional',
    description: {
      es: 'Gestión de inventarios para la Universidad Técnica de Ambato. Sistema completo de seguimiento y control.',
      en: 'Inventory management for Universidad Técnica de Ambato. Complete tracking and control system.',
    },
    stack: ['React', 'SpringBoot', 'PostgreSQL'],
    link: 'https://portafolio-web-taupe.vercel.app/portafolio.html',
    featured: true,
  },
  {
    id: 3,
    title: { es: 'Gestión Estudiantil', en: 'Student Management' },
    date: { es: 'Septiembre 2023', en: 'September 2023' },
    type: 'Académico',
    description: {
      es: 'Gestión integral de alumnos, docentes y asignaturas con panel de administración.',
      en: 'Comprehensive management of students, teachers, and courses with admin panel.',
    },
    stack: ['Angular', 'Java', 'MySQL'],
    link: 'https://portafolio-web-taupe.vercel.app/portafolio.html',
    featured: false,
  },
  {
    id: 4,
    title: { es: 'Gestión de Invernaderos', en: 'Greenhouse Management' },
    date: { es: 'Mayo 2023', en: 'May 2023' },
    type: 'Académico',
    description: {
      es: 'Control de temperatura y humedad en tiempo real con sensores IoT y dashboard reactivo.',
      en: 'Real-time temperature and humidity control with IoT sensors and reactive dashboard.',
    },
    stack: ['React', 'Node.js', 'MongoDB', 'Arduino'],
    link: 'https://portafolioweb-taupe.vercel.app/portafolio.html',
    featured: false,
  },
];

export const education = [
  {
    id: 1,
    degree: { es: 'Máster en Business Intelligence y Big Data', en: 'Master in Business Intelligence and Big Data' },
    institution: 'Instituto Europeo de Posgrado',
    country: { es: 'España', en: 'Spain' },
    period: { es: 'Oct 2025 — En progreso', en: 'Oct 2025 — In progress' },
    grade: null,
    color: '#6366F1',
    inProgress: true,
  },
  {
    id: 2,
    degree: { es: 'Ingeniero de Software', en: 'Software Engineer' },
    institution: 'Universidad Técnica de Ambato',
    country: 'Ecuador',
    period: '2021 — 2025',
    grade: '9.2 / 10',
    color: '#06B6D4',
    inProgress: false,
  },
  {
    id: 3,
    degree: { es: 'Bachiller Técnico en Servicios Informáticos', en: 'Technical Diploma in IT Services' },
    institution: 'U.E. Luis A. Martínez',
    country: 'Ecuador',
    period: '2014 — 2020',
    grade: '8.75 / 10',
    color: '#10B981',
    inProgress: false,
  },
];

export const certifications = [
  { name: 'CS50x', issuer: 'Harvard University', date: 'Feb 2026', color: '#A51C30' },
  { name: 'Data Analyst Associate', issuer: 'DataCamp', date: 'Sep 2025', color: '#03EF62' },
  { name: 'Data Engineer Associate', issuer: 'DataCamp', date: 'Sep 2025', color: '#03EF62' },
  { name: 'Python Data Associate', issuer: 'DataCamp', date: 'Sep 2025', color: '#03EF62' },
  { name: 'Applied Data Science with Python L2', issuer: 'IBM', date: 'Nov 2025', color: '#0F62FE' },
  { name: 'Cloud Computing', issuer: 'Google Activate', date: '2024', color: '#4285F4' },
  { name: 'Python for Data Science', issuer: 'IBM', date: '2023', color: '#0F62FE' },
  { name: 'Advanced React', issuer: 'Scrimba', date: 'Oct 2025', color: '#7B61FF' },
  { name: 'Power BI Avanzado', issuer: 'IEP', date: 'Nov 2025', color: '#F2C811' },
];

export const achievements = [
  { title: { es: '2do Lugar — Concurso de Programación "Hatunsoft"', en: '2nd Place — "Hatunsoft" Programming Contest' }, institution: 'UTA', date: 'Jun 2023' },
  { title: { es: 'Participación — Concurso de Branding y Desarrollo Web', en: 'Participation — Branding & Web Development Contest' }, institution: 'UTA', date: 'Jun 2024' },
];

export const navLinks = [
  { id: 'inicio', labelKey: 'nav.inicio' },
  { id: 'sobre-mi', labelKey: 'nav.about' },
  { id: 'habilidades', labelKey: 'nav.skills' },
  { id: 'experiencia', labelKey: 'nav.experience' },
  { id: 'proyectos', labelKey: 'nav.projects' },
  { id: 'educacion', labelKey: 'nav.education' },
  { id: 'contacto', labelKey: 'nav.contact' },
];
