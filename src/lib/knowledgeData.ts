export interface KnowledgeSnippet {
  id: string;
  category: string;
  title: string;
  keywords: string[];
  content: string;
}

export const KNOWLEDGE_BASE: KnowledgeSnippet[] = [
  {
    id: 'profile',
    category: 'profile',
    title: 'Perfil General y Ubicación',
    keywords: ['nombre', 'javier', 'del pozo', 'zapirain', 'quien es', 'madrid', 'pozuelo', 'contacto', 'email', 'correo', 'linkedin', 'github'],
    content: 'Javier del Pozo Zapirain reside en Pozuelo de Alarcón, Madrid, España. Su correo electrónico es jdelpozozapirain@gmail.com. Su perfil de LinkedIn es https://www.linkedin.com/in/javier-del-pozo-zapirain-5a3127295. Su enlace de GitHub está pendiente (TODO). Es graduado en Marketing por ESIC University y cursa el último año del Título Superior en Data Science en ESIC University en turno de tarde.',
  },
  {
    id: 'current-role',
    category: 'experience',
    title: 'Puesto Actual — Data Seed Metrics',
    keywords: ['actual', 'trabajo', 'puesto', 'empresa', 'data analyst', 'data seed metrics', 'analista de datos', 'experiencia actual'],
    content: 'Javier trabaja actualmente como Data Analyst en la empresa Data Seed Metrics en Madrid. Se enfoca en el análisis de métricas clave, estructuración de bases de datos y soporte analítico a la toma de decisiones.',
  },
  {
    id: 'executive-forum',
    category: 'experience',
    title: 'Executive Forum España',
    keywords: ['executive forum', 'eventos', 'responsable de eventos', 'hoteles', 'ponentes', 'mesas redondas', 'redes sociales', '16 eventos', 'marzo 2025', 'junio 2026'],
    content: 'Entre marzo de 2025 y junio de 2026, Javier fue Responsable de Eventos en Executive Forum España en Madrid. Planificó y organizó unos 16 eventos mensuales (desayunos informativos y mesas redondas) para sectores médico, farmacéutico, seguridad y medioambiente. Negoció acuerdos con hoteles, captó y coordinó ponentes mediante llamadas, dio apoyo presencial y gestionó las redes sociales antes y después de cada evento.',
  },
  {
    id: 'other-experience',
    category: 'experience',
    title: 'Docencia, Monitor y Entrenador',
    keywords: ['profesor particular', 'clases', 'monitor', 'entrenador', 'torcal', 'mif fatima', 'futbol', 'campamentos'],
    content: 'Javier ha ejercido como Profesor Particular dando clases a estudiantes universitarios, de Bachillerato y de ESO. Asimismo, ha sido monitor de campamentos con la Asociación Cultural Torcal (2018, 2020–2023 y 2025) y entrenador de fútbol en el campeonato internacional MIF Fátima (2023).',
  },
  {
    id: 'education',
    category: 'education',
    title: 'Formación Académica y Universitaria',
    keywords: ['estudios', 'universidad', 'esic', 'data science', 'marketing', 'grado', 'titulo superior', 'bachillerato', 'retamar', 'fomento'],
    content: 'Javier cuenta con el Grado en Marketing por ESIC University (graduado) y actualmente cursa el último año del Título Superior en Data Science en ESIC University (en turno de tarde, de 17:00 a 22:00). Cursó Bachillerato en Fomento Fundación y de Primaria a 1.º de Bachillerato en Colegio Retamar.',
  },
  {
    id: 'skills',
    category: 'skills',
    title: 'Habilidades Técnicas e Idiomas',
    keywords: ['power bi', 'excel', 'word', 'powerpoint', 'herramientas', 'tecnologias', 'software', 'claude', 'chatgpt', 'ia', 'inteligencia artificial', 'ingles', 'idiomas', 'b2'],
    content: 'Habilidades técnicas contrastadas de Javier: Ofimática: Microsoft Excel, Microsoft Word y Microsoft PowerPoint. Análisis y visualización de datos: Microsoft Power BI. Inteligencia artificial: Claude y ChatGPT. Idiomas: Español (nativo) e Inglés (nivel B2).',
  },
  {
    id: 'volunteering',
    category: 'volunteering',
    title: 'Voluntariado e Intereses',
    keywords: ['voluntariado', 'caritas', 'banco de alimentos', 'coordinador', 'campos de trabajo', 'asturias', 'vigo', 'burgos', 'intereses', 'hobbies', 'fotografia', 'cine', 'lectura'],
    content: 'Javier fue voluntario en el Banco de Alimentos con Cáritas (2020–2022), ejerciendo como coordinador los dos últimos años. Ha participado en campos de trabajo con la Asociación Cultural Torcal y Parroquia Santa María de Caná en Asturias (2017), Vigo (2018) y Burgos (2021) rehabilitando iglesias y cuidando personas con discapacidad. Sus intereses personales son el fútbol, la fotografía, la lectura y el cine.',
  },
];
