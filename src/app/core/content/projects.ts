import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    type: 'web',
    title: { en: 'Bolivia Aventura', es: 'Bolivia Aventura' },
    desc: {
      en: 'Tourism website and mobile app with every national park and local-curated spots. Book activities with agencies, chat with them, then rate and review the place and the agency.',
      es: 'Web y app móvil de turismo con todos los parques nacionales y lugares recomendados por locales. Reserva actividades con agencias, chatea con ellas y califica el lugar y la agencia.',
    },
    stack: ['Angular', 'NativeScript (Angular)', 'C#', '.NET', 'SQL', 'Azure'],
    sample: false,
  },
  {
    type: 'web',
    title: {
      en: 'NFC Self-Service System for Restaurants',
      es: 'Sistema de autoservicio NFC para restaurantes',
    },
    desc: {
      en: 'Web dashboard and mobile app for NFC cards: customers add orders at dispensers and pay on the way out; the business tracks each card, KPIs and historical reports.',
      es: 'Dashboard web y app móvil para tarjetas NFC: el cliente suma pedidos en dispensadores y paga al salir; el negocio controla cada tarjeta, KPIs y reportes históricos.',
    },
    stack: ['Angular', 'NativeScript (Angular)', 'C#', '.NET'],
    sample: false,
  },
  {
    type: 'web',
    title: {
      en: 'Del Mercao – Market Delivery App',
      es: 'Del Mercao – App de delivery de mercados',
    },
    desc: {
      en: 'Delivery from traditional markets, with fresher produce than supermarkets, live order tracking and chat with the courier, the vendor and support.',
      es: 'Delivery desde mercados tradicionales, con productos más frescos que el supermercado, seguimiento en vivo y chat con el repartidor, el vendedor y soporte.',
    },
    stack: ['NativeScript (Angular)', 'C#', '.NET'],
    sample: false,
  },
  {
    type: 'landing',
    title: { en: 'Landing Pages and Portfolio', es: 'Landing pages y portafolio' },
    desc: {
      en: 'Landing pages for independent clients with scalable architecture, original design (no generic AI templates) and content each client can update.',
      es: 'Landing pages para clientes independientes con arquitectura escalable, diseño original (sin plantillas genéricas de IA) y contenido que cada cliente puede editar.',
    },
    stack: ['Angular', 'C#', '.NET'],
    sample: false,
  },
  {
    type: 'web',
    title: {
      en: 'Inventory and Asset Management ERP',
      es: 'ERP de gestión de inventario y activos',
    },
    desc: {
      en: 'KPI dashboards, sales tracking, role-based security, login and route guards. Deployed on Azure; today it is the company’s main system.',
      es: 'Dashboards de KPIs, seguimiento de ventas, seguridad por roles, login y route guards. Desplegado en Azure; hoy es el sistema principal de la empresa.',
    },
    stack: ['Angular', 'C#/.NET', 'SQL Server', 'Azure'],
    sample: false,
  },
  {
    type: 'web',
    title: {
      en: '3-D Secure 2 (3DS2) Payment Authentication',
      es: 'Autenticación de pagos 3-D Secure 2 (3DS2)',
    },
    desc: {
      en: 'Stripe 3DS2 on a global association’s billing page, covering challenges, failures and retries without duplicate charges, plus SEPA and BACS direct debit fixes.',
      es: '3DS2 con Stripe en la página de pagos de una asociación global: challenges, fallos y reintentos sin cobros duplicados, más correcciones de débito directo SEPA y BACS.',
    },
    stack: ['C#/.NET', 'ASP.NET Web Forms', 'JavaScript', 'Stripe', 'SQL Server'],
    sample: false,
  },
  {
    type: 'ai',
    title: { en: 'AI-Assisted Development Toolkit', es: 'Toolkit de desarrollo asistido por IA' },
    desc: {
      en: 'Claude Code connected to Azure DevOps through MCP, skills that document tasks and create work items from emails or screenshots, and an agent bridge with Codex.',
      es: 'Claude Code conectado a Azure DevOps por MCP, skills que documentan tareas y crean work items desde correos o capturas, y un puente de agentes con Codex.',
    },
    stack: ['Claude Code', 'OpenAI Codex', 'MCP', 'Azure DevOps'],
    sample: false,
  },
  {
    type: 'ai',
    title: {
      en: 'Azure DevOps Automations with n8n',
      es: 'Automatizaciones de Azure DevOps con n8n',
    },
    desc: {
      en: 'Workflows that write wiki pages for finished tasks, carry unfinished work to the next sprint, send ETA reminders and run chat automations and dashboards.',
      es: 'Workflows que escriben la wiki de las tareas terminadas, pasan el trabajo pendiente al siguiente sprint, envían recordatorios de ETA y manejan chats y dashboards.',
    },
    stack: ['n8n', 'Azure DevOps REST API', 'JavaScript'],
    sample: false,
  },
  {
    type: 'web',
    title: {
      en: 'Chapter Portal for a National Trade Association',
      es: 'Portal de capítulos para una asociación nacional',
    },
    desc: {
      en: 'Modals, reports, data tables, multi-step wizards and platform extensions with custom C# and the netFORUM toolkit.',
      es: 'Modales, reportes, tablas, wizards de varios pasos y extensiones de la plataforma con C# a medida y el toolkit de netFORUM.',
    },
    stack: ['C#/.NET', 'ASP.NET Web Forms', 'SQL Server', 'JavaScript', 'netFORUM'],
    sample: false,
  },
  {
    type: 'ai',
    title: {
      en: 'RAG Embeddings Pipeline with Ollama and n8n',
      es: 'Pipeline de embeddings RAG con Ollama y n8n',
    },
    desc: {
      en: 'A local Ollama model behind an authenticated tunnel feeds n8n, which stores 768-dimension vectors in Supabase for semantic search.',
      es: 'Un modelo local de Ollama detrás de un túnel autenticado alimenta n8n, que guarda vectores de 768 dimensiones en Supabase para búsqueda semántica.',
    },
    stack: ['Ollama', 'n8n', 'Supabase', 'Vector embeddings'],
    sample: false,
  },
];
