// Career data for the status page. Months are "YYYY-MM"; `to: null` means ongoing.

export type Job = {
  id: string;
  name: string;
  role: string;
  from: string;
  to: string | null;
  short: string;
  when: string;
  color: string;
  intro: string;
  /** One line shown on the closed details bar. */
  teaser: string;
  built: { name: string; tag: string; text: string }[];
  lines: { tag: string; text: string }[];
};

/** First month shown on the uptime bar. */
export const UPTIME_START = '2023-01';

/** Newest first. */
export const jobs: Job[] = [
  {
    id: 'clickferry',
    name: 'ClickFerry',
    role: 'full stack developer',
    from: '2024-08',
    to: null,
    short: 'Aug 2024 → now',
    when: 'Aug 2024 → ongoing · Torremolinos · ferry-ticket marketplace',
    color: 'var(--c3)',
    intro:
      'Full stack developer on a ferry-ticket marketplace: Rust microservices, around 19 ferry-operator integrations, Kubernetes. Anything that touches money tends to end up on my desk.',
    teaser: 'Invoicing · Ticket delivery · Agencies platform · Backoffice · Payments · Discount engine · Kotlin → Rust migration',
    built: [
      {
        name: 'Invoicing',
        tag: 'owner',
        text: 'Invoicing service compliant with Spain’s VeriFactu regulation. Hexagonal architecture, idempotent requests, race-free numbering. Replaced the legacy invoicer, which I then deleted.',
      },
      {
        name: 'Ticket delivery',
        tag: 'owner',
        text: 'Ticket delivery for every booking: emails, PDFs and each operator’s boarding rules.',
      },
      {
        name: 'Agencies platform',
        tag: 'built',
        text: 'B2B portal for travel agencies: accounts, credit payments, and Keycloak SSO replacing home-made passwords.',
      },
      {
        name: 'Backoffice',
        tag: 'built',
        text: 'Staff backoffice written in full-stack Rust (Dioxus).',
      },
      {
        name: 'Payments',
        tag: 'built',
        text: 'PayPal, Scalapay, Waylet and agency credit. Timeouts, retries, and exactly one charge per customer.',
      },
      {
        name: 'Discount engine',
        tag: 'built',
        text: 'Composable rule engine that replaced hand-edited discount configuration.',
      },
    ],
    lines: [
      {
        tag: 'Ongoing',
        text: 'AI-assisted migration of operator integrations from Kotlin to Rust. Ported in days, simplified for months. Generating is cheap; simplifying is the job.',
      },
      {
        tag: 'Also',
        text: 'Services wired with typed HTTP clients and RabbitMQ, infrastructure as code (OpenTofu, Helm), Postgres on CloudNativePG.',
      },
    ],
  },
  {
    id: 'mj',
    name: 'Soluciones Informáticas MJ',
    role: 'full stack developer',
    from: '2023-09',
    to: '2024-08',
    short: 'Sep 2023 → Aug 2024',
    when: 'Sep 2023 → Aug 2024 · Córdoba · client software',
    color: 'var(--c2)',
    intro: 'Sole developer on a large project for a company with establishments across Spain.',
    teaser: 'Solo ownership · calls with the client’s leadership · deadlines',
    built: [],
    lines: [
      { tag: 'Resolved', text: 'Owned the project end to end, alone: requirements, architecture, delivery.' },
      {
        tag: 'Resolved',
        text: 'Ran the calls with the client’s leadership myself. What clients say and what clients mean are two different languages.',
      },
      { tag: 'Resolved', text: 'Delivered on deadlines agreed before engineering was consulted.' },
    ],
  },
  {
    id: 'uniklinik',
    name: 'Uniklinik Köln',
    role: 'full stack developer (intern)',
    from: '2023-03',
    to: '2023-06',
    short: 'Mar → Jun 2023 · internship',
    when: 'Mar → Jun 2023 · Cologne, Germany · internship at the University Hospital',
    color: 'var(--c1)',
    intro: 'Designed and built a web application for biomedical researchers, working in English.',
    teaser: 'Flask, React, NoSQL · one known issue',
    built: [],
    lines: [
      { tag: 'Resolved', text: 'Python and Flask backend, React frontend, NoSQL database.' },
      { tag: "Won't fix", text: "Developer's German." },
    ],
  },
];

/** Commit counts from the ClickFerry monorepo, measured on 2026-12-28. */
export const stats = {
  claudeCommits: 331,
  totalCommits: 910,
  claudeSince: 'Aug 2025',
  fixCommits: 142,
};

export const links = {
  email: 'mailto:julianmenav2@gmail.com',
  github: 'https://github.com/Julianmenav',
  linkedin: 'https://www.linkedin.com/in/julian-mena-vi%C3%B1as/',
};
