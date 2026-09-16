// Public copy derived from docs/career-2; evidence snapshot August 12-13, 2026.
export const experience = [
  {
    "id": "preppie_2026",
    "company": "Preppie",
    "role": "Startup Software Engineer / Backend & Integration",
    "period": "2026-05 - 2026-06",
    "bullets": [
      "Backend/product work across cart lifecycle, capture/import, recipe discovery, meal-plan validation and related shared contracts.",
      "Hardened PostgreSQL/Supabase application-owned schema contracts, RLS/grants, constraints and FK/index hygiene.",
      "Added repository verification, trunk safeguards, environment isolation, fail-closed readiness and migration/release gates.",
      "Added a guarded logical database-recovery path, twice-daily restore configuration, restore rehearsal tooling and runbooks.",
      "Collaborative product team at Knox College Startup Term; my scope was backend, integrations and release reliability."
    ],
    "featured": true
  },
  {
    "id": "coaktiva_automation_2025",
    "company": "Coaktiva S.A.",
    "role": "Software Engineer — Automation & AI Integration",
    "period": "2025-06 - 2025-09",
    "bullets": [
      "Built stateful automation integrating WhatsApp, OpenAI, Google services and n8n for customer-operations workflows.",
      "Kept document validation and operator handoff paths explicitly human-reviewable rather than fully autonomous.",
      "The public repository is a sanitized reference implementation, not the original employer system."
    ],
    "featured": true
  },
  {
    "id": "streetstashed_2026",
    "company": "StreetStashed",
    "role": "Software Engineer Intern",
    "period": "2026-01 - 2026-03",
    "bullets": [
      "Diagnosed Next.js/Tailwind/configuration failures and proposed focused fixes through PRs.",
      "Traced Marketplace navigation behavior to an intercepting route under a parallel-route modal boundary.",
      "These proposals were open/unmerged at the August 12, 2026 audit; they are not presented as deployed fixes."
    ],
    "featured": true
  },
  {
    "id": "cimax_contract_2023",
    "company": "Cimax",
    "role": "Full-Stack Developer — Contract",
    "period": "2023-03 - 2023-06",
    "bullets": [
      "Built the 2023 MERN operations application, including MongoDB schemas, validation, queries and order/scheduling/billing workflows."
    ],
    "featured": true
  },
  {
    "id": "coaktiva_growth_2026",
    "company": "Coaktiva S.A.",
    "role": "Growth Systems & Automation Lead",
    "period": "2026-06 - ongoing as of Aug 12, 2026",
    "bullets": [
      "Builds and operates lead-intake, qualification, reporting, WhatsApp acquisition and internal handoff workflows.",
      "Role recorded as active on August 12, 2026."
    ],
    "featured": false
  },
  {
    "id": "coaktiva_systems_2023",
    "company": "Coaktiva S.A.",
    "role": "Software Engineer / IT Systems",
    "period": "2023-05 - 2023-09",
    "bullets": [
      "Built recurring ingestion/cleanup flows from inconsistent Excel data into MongoDB and documented operator workflows.",
      "Worked on Linux/OVH/Proxmox infrastructure and recovery/operator documentation."
    ],
    "featured": false
  },
  {
    "id": "facs_research_2026",
    "company": "Knox College",
    "role": "Research Assistant — Facial Expression Coding",
    "period": "2026-02 - 2026-05",
    "bullets": [
      "Standardized behavioral observations from experimental video using defined FACS-style coding rules."
    ],
    "featured": false
  }
];

export type Experience = typeof experience[number];
