import { Bilingual, Job } from './types';

export const JOBS: Job[] = [
  {
    role: { en: 'Full-Stack Developer', es: 'Desarrollador Full-Stack' },
    company: 'Andy.Run()',
    dates: { en: 'Jun 2026 – Present', es: 'Jun 2026 – Actualidad' },
    current: true,
    desc: {
      en: 'Independent full-stack development under my personal brand: web and mobile products built end to end, from architecture and data model to deployment.',
      es: 'Desarrollo full-stack independiente bajo mi marca personal: productos web y móviles de punta a punta, desde la arquitectura y el modelo de datos hasta el despliegue.',
    },
    stack: ['Angular', 'NativeScript (Angular)', 'C#', '.NET', 'SQL', 'Azure'],
    sample: false,
  },
  {
    role: 'Full-Stack Software Developer',
    company: 'Meta-Dao',
    dates: { en: 'Mar 2026 – Present', es: 'Mar 2026 – Actualidad' },
    current: true,
    desc: {
      en: 'netFORUM association management systems for professional associations in North America and Europe: 3DS2 payments, custom member-facing controls, chapter portals, n8n automations and AI-assisted workflows.',
      es: 'Sistemas de gestión netFORUM para asociaciones profesionales de Norteamérica y Europa: pagos 3DS2, controles a medida para miembros, portales de capítulos, automatizaciones con n8n y flujos con IA.',
    },
    stack: [
      'C#',
      '.NET Framework',
      'ASP.NET Web Forms',
      'SQL Server',
      'JavaScript',
      'n8n',
      'Azure DevOps',
    ],
    sample: false,
  },
  {
    role: { en: 'Software Developer', es: 'Desarrollador de software' },
    company: 'Prime Factor Solutions',
    dates: { en: 'Jul 2024 – Mar 2026', es: 'Jul 2024 – Mar 2026' },
    current: false,
    desc: {
      en: 'Custom controls, reports and integrations for ERP/CRM platforms used by professional associations: registration, checkout, dashboards, profile pages and production fixes.',
      es: 'Controles a medida, reportes e integraciones para plataformas ERP/CRM de asociaciones profesionales: registro, checkout, dashboards, perfiles y correcciones en producción.',
    },
    stack: ['C#', '.NET', 'ASP.NET Web Forms', 'Angular', 'SQL Server', 'Azure DevOps'],
    sample: false,
  },
  {
    role: { en: 'Freelance Software Developer', es: 'Desarrollador de software freelance' },
    company: 'S3i Printing Solutions',
    dates: { en: 'Jan 2024 – Jun 2024', es: 'Ene 2024 – Jun 2024' },
    current: false,
    desc: {
      en: 'Inventory and asset ERP with KPIs, sales tracking and role-based security. Deployed on Azure; today it is the company’s main system.',
      es: 'ERP de inventario y activos con KPIs, seguimiento de ventas y seguridad por roles. Desplegado en Azure; hoy es el sistema principal de la empresa.',
    },
    stack: ['Angular', 'C#', 'SQL Server', 'Azure'],
    sample: false,
  },
  {
    role: { en: 'Intern', es: 'Practicante' },
    company: 'NICE',
    dates: { en: 'Dec 2022 – Jul 2023', es: 'Dic 2022 – Jul 2023' },
    current: false,
    desc: {
      en: 'Manual and automated QA (Dec 2022 – Feb 2023), then internal C# tools that pull data from Jira and Confluence to automate manual work (Feb – Jul 2023).',
      es: 'QA manual y automatizado (Dic 2022 – Feb 2023), luego herramientas internas en C# que traen datos de Jira y Confluence para automatizar trabajo manual (Feb – Jul 2023).',
    },
    stack: ['C#', 'Blazor', '.NET', 'Selenium'],
    sample: false,
  },
];

export const STUDIES: {
  degree: { institution: string; years: string };
  bootcamp: { institution: string; years: string };
  certifications: Bilingual[];
  englishLevel: string;
} = {
  degree: { institution: 'Universidad Católica Boliviana', years: '2018 – 2024' },
  bootcamp: { institution: 'Blumbit', years: '2024' },
  certifications: [
    { en: 'Angular – The Complete Guide · Udemy', es: 'Angular – The Complete Guide · Udemy' },
    {
      en: 'Microsoft Full-Stack Developer Professional Certificate · Coursera',
      es: 'Microsoft Full-Stack Developer Professional Certificate · Coursera',
    },
    {
      en: 'Azure AI Cloud Developer Associate (AI-200) · Microsoft',
      es: 'Azure AI Cloud Developer Associate (AI-200) · Microsoft',
    },
    { en: 'Advanced C# .NET · Udemy', es: 'Curso de C# .NET Avanzado · Udemy' },
    {
      en: 'Complete N8N and AI Automation Masterclass · Udemy',
      es: 'Complete N8N and AI Automation Masterclass · Udemy',
    },
    {
      en: 'MCP Crash Course: Complete Model Context Protocol in a Day · Udemy',
      es: 'MCP Crash Course: Complete Model Context Protocol in a Day · Udemy',
    },
    { en: 'Claude Design Fundamentals · Udemy', es: 'Claude Design Fundamentals · Udemy' },
    { en: 'Azure Fundamentals (AZ-900) · Microsoft', es: 'Azure Fundamentals (AZ-900) · Microsoft' },
    { en: 'Agentic AI Developer (GH-600) · GitHub', es: 'Agentic AI Developer (GH-600) · GitHub' },
  ],
  englishLevel: 'C1',
};
