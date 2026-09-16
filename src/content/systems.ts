// Public copy derived from docs/career-2; evidence snapshot August 12-13, 2026.
export const systems = [
  {
    "id": "preppie",
    "slug": "preppie",
    "title": "Preppie",
    "category": "Collaborative product",
    "hook": "Backend and integration work for recipe, meal-plan and cart workflows.",
    "problem": "Backend and integration work for recipe, meal-plan and cart workflows.",
    "system": "Backend/product work across cart lifecycle, capture/import, recipe discovery, meal-plan validation and related shared contracts.",
    "impact": "Release gates, database contracts and recovery paths in a shared product.",
    "stack": [
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "SQL",
      "Git/GitHub",
      "Railway",
      "Vercel"
    ],
    "repoUrl": "https://github.com/AxiomaSystems/Chef",
    "featured": true,
    "detail": {
      "overview": "Release gates, database contracts and recovery paths in a shared product.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Backend/product work across cart lifecycle, capture/import, recipe discovery, meal-plan validation and related shared contracts.",
            "Hardened PostgreSQL/Supabase application-owned schema contracts, RLS/grants, constraints and FK/index hygiene.",
            "Added repository verification, trunk safeguards, environment isolation, fail-closed readiness and migration/release gates.",
            "Added a guarded logical database-recovery path, twice-daily restore configuration, restore rehearsal tooling and runbooks."
          ]
        },
        {
          "title": "Shared ownership",
          "paragraphs": [
            "Piero authored substantial backend/integration/reliability work; product ownership is collaborative."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "AxiomaSystems/Chef/pull/44",
          "url": "https://github.com/AxiomaSystems/Chef/pull/44"
        },
        {
          "label": "AxiomaSystems/Chef/pull/61",
          "url": "https://github.com/AxiomaSystems/Chef/pull/61"
        },
        {
          "label": "AxiomaSystems/Chef/pull/125",
          "url": "https://github.com/AxiomaSystems/Chef/pull/125"
        },
        {
          "label": "AxiomaSystems/Chef/pull/127",
          "url": "https://github.com/AxiomaSystems/Chef/pull/127"
        },
        {
          "label": "AxiomaSystems/Chef/pull/128",
          "url": "https://github.com/AxiomaSystems/Chef/pull/128"
        },
        {
          "label": "AxiomaSystems/Chef/pull/129",
          "url": "https://github.com/AxiomaSystems/Chef/pull/129"
        },
        {
          "label": "AxiomaSystems/Chef/pull/131",
          "url": "https://github.com/AxiomaSystems/Chef/pull/131"
        }
      ]
    },
    "evidenceRefs": [
      "EV_PREPPIE_PR_AGGREGATE_20260812",
      "EV_PREPPIE_PR_44_CART_LIFECYCLE",
      "EV_PREPPIE_PR_61_POSTGRES_HARDENING",
      "EV_PREPPIE_PR_125_TRUNK_SAFEGUARDS",
      "EV_PREPPIE_PR_127_ENV_ISOLATION",
      "EV_PREPPIE_PR_128_READINESS",
      "EV_PREPPIE_PR_129_DB_RELEASES",
      "EV_PREPPIE_PR_131_DB_RECOVERY"
    ]
  },
  {
    "id": "coaktiva-automation",
    "slug": "coaktiva-automation",
    "title": "Coaktiva S.A.",
    "category": "Sanitized reference",
    "hook": "Customer-operations automation connecting WhatsApp, n8n, OpenAI and Google services.",
    "problem": "Customer-operations automation connecting WhatsApp, n8n, OpenAI and Google services.",
    "system": "Built stateful automation integrating WhatsApp, OpenAI, Google services and n8n for customer-operations workflows.",
    "impact": "Document validation and operator handoff remain human-reviewable.",
    "stack": [
      "n8n",
      "WhatsApp Cloud API",
      "OpenAI API",
      "Google Sheets",
      "Google Drive",
      "Gmail",
      "webhooks"
    ],
    "repoUrl": "https://github.com/postigodev/customer-ops-document-validation",
    "featured": true,
    "detail": {
      "overview": "Document validation and operator handoff remain human-reviewable.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Built stateful automation integrating WhatsApp, OpenAI, Google services and n8n for customer-operations workflows.",
            "Kept document validation and operator handoff paths explicitly human-reviewable rather than fully autonomous."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "postigodev/customer-ops-document-validation",
          "url": "https://github.com/postigodev/customer-ops-document-validation"
        }
      ]
    },
    "evidenceRefs": [
      "EV_COAKTIVA_2025_SOLE_DEV_CONTEXT",
      "EV_COAKTIVA_2025_SANITIZED_REPO"
    ]
  },
  {
    "id": "cimax-modernization",
    "slug": "cimax-modernization",
    "title": "Cimax — Sanitized Modernization",
    "category": "Public modernization",
    "hook": "Query, cache and request-lifecycle work on a sanitized operations API.",
    "problem": "Query, cache and request-lifecycle work on a sanitized operations API.",
    "system": "Moved filtering/search/pagination and bulk delete work toward MongoDB queries/deleteMany.",
    "impact": "2026 modernization; separate from the original 2023 contract.",
    "stack": [
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Docker",
      "OpenAPI",
      "k6"
    ],
    "repoUrl": "https://github.com/postigodev/cimax-platform",
    "featured": true,
    "detail": {
      "overview": "2026 modernization; separate from the original 2023 contract.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Moved filtering/search/pagination and bulk delete work toward MongoDB queries/deleteMany.",
            "Added Redis read caching with explicit write invalidation and cache hit/miss/bypass instrumentation.",
            "Added Mongo-backed request idempotency using canonical request hashes, conflict states and completed-response replay.",
            "Added ordered up-only MongoDB migrations with applied tracking and a stale-aware lock.",
            "Added a BullMQ order-event worker with retry/backoff behavior and durable AuditEvent persistence.",
            "Added viewer/operator/admin API-key roles, health checks and Prometheus-style request/cache metrics."
          ]
        }
      ],
      "artifacts": []
    },
    "evidenceRefs": [
      "EV_CIMAX_2026_CI_21_TESTS",
      "EV_CIMAX_2026_QUERY_REFACTOR",
      "EV_CIMAX_2026_REDIS_CACHE",
      "EV_CIMAX_2026_MONGO_IDEMPOTENCY",
      "EV_CIMAX_2026_MIGRATIONS",
      "EV_CIMAX_2026_BULLMQ_AUDIT",
      "EV_CIMAX_2026_AUTH_METRICS"
    ]
  },
  {
    "id": "koba",
    "slug": "koba",
    "title": "Koba",
    "category": "Rust developer tool",
    "hook": "Git workflow assistance with explicit read, recommend, preview and apply boundaries.",
    "problem": "Git workflow assistance with explicit read, recommend, preview and apply boundaries.",
    "system": "Designed a read/recommend/preview/apply safety model that keeps staging, commits, pushes and history rewrites under explicit user control.",
    "impact": "Staging, commits, pushes and history edits require explicit mutation boundaries.",
    "stack": [
      "Rust",
      "Git/GitHub",
      "CI/CD",
      "Scoop"
    ],
    "repoUrl": "https://github.com/postigodev/koba",
    "featured": true,
    "detail": {
      "overview": "Staging, commits, pushes and history edits require explicit mutation boundaries.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Designed a read/recommend/preview/apply safety model that keeps staging, commits, pushes and history rewrites under explicit user control.",
            "Built structured Git status parsing and shared working-tree analysis used across commit/check/PR planning commands.",
            "Published v0.1.7 with multi-platform binaries, checksums and Scoop distribution."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "postigodev/koba/releases/tag/v0.1.7",
          "url": "https://github.com/postigodev/koba/releases/tag/v0.1.7"
        }
      ]
    },
    "evidenceRefs": [
      "EV_KOBA_RELEASE_017",
      "EV_KOBA_SAFETY_MODEL_SOURCE",
      "EV_KOBA_WORKTREE_ANALYSIS_SOURCE"
    ]
  },
  {
    "id": "dm2text",
    "slug": "dm2text",
    "title": "DM2Text",
    "category": "Browser extension",
    "hook": "Copy ordered Instagram conversation context across a virtualized DOM.",
    "problem": "Copy ordered Instagram conversation context across a virtualized DOM.",
    "system": "Reconstructs ordered Instagram DM context across virtualized DOM windows while preserving an exact user-selected endpoint.",
    "impact": "Preserves the exact selected endpoint and keeps core transcript processing local.",
    "stack": [
      "TypeScript",
      "WXT",
      "Chrome Manifest V3",
      "Vitest"
    ],
    "repoUrl": "https://github.com/postigodev/dm2text",
    "featured": true,
    "detail": {
      "overview": "Preserves the exact selected endpoint and keeps core transcript processing local.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Reconstructs ordered Instagram DM context across virtualized DOM windows while preserving an exact user-selected endpoint.",
            "Keeps the core capture/transcript flow local without persistent conversation storage or intentional network transmission.",
            "Added automated tests and size budgets for the production extension bundle."
          ]
        },
        {
          "title": "Capture and transcript artifacts",
          "paragraphs": [
            "Product screenshots document the copy-context action and bounded-count dialog. The transcript-format documentation includes an anonymized output example."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "postigodev/dm2text/releases/tag/v0.1.0",
          "url": "https://github.com/postigodev/dm2text/releases/tag/v0.1.0"
        },
        {
          "label": "postigodev/dm2text/releases/tag/v0.1.1",
          "url": "https://github.com/postigodev/dm2text/releases/tag/v0.1.1"
        },
        {
          "label": "postigodev/dm2text/tree/main/docs/assets",
          "url": "https://github.com/postigodev/dm2text/tree/main/docs/assets"
        },
        {
          "label": "postigodev/dm2text#transcript-format",
          "url": "https://github.com/postigodev/dm2text#transcript-format"
        }
      ]
    },
    "evidenceRefs": [
      "EV_DM2TEXT_RELEASE_010",
      "EV_DM2TEXT_RELEASE_011",
      "EV_DM2TEXT_PRODUCT_SCREENSHOTS",
      "EV_DM2TEXT_TRANSCRIPT_FORMAT_DOCS",
      "EV_DM2TEXT_VIRTUALIZED_DOM_SOURCE",
      "EV_DM2TEXT_LOCAL_ONLY_BOUNDARY",
      "EV_DM2TEXT_CI_119_TESTS",
      "EV_DM2TEXT_BUILD_SIZE_SNAPSHOT"
    ]
  },
  {
    "id": "trama",
    "slug": "trama",
    "title": "Trama",
    "category": "Desktop prototype",
    "hook": "A listening companion with event-derived state and explainable recommendations.",
    "problem": "A listening companion with event-derived state and explainable recommendations.",
    "system": "Derives listening-session state from persisted playback and feedback event history rather than only the current UI snapshot.",
    "impact": "SQLite persistence and opt-in Spotify queue automation with duplicate protection and cooldowns.",
    "stack": [
      "TypeScript",
      "Rust",
      "Tauri",
      "SQLite",
      "Spotify Web API",
      "OAuth",
      "Windows media APIs"
    ],
    "repoUrl": "https://github.com/postigodev/trama",
    "featured": false,
    "detail": {
      "overview": "SQLite persistence and opt-in Spotify queue automation with duplicate protection and cooldowns.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Derives listening-session state from persisted playback and feedback event history rather than only the current UI snapshot.",
            "Ranks candidates with a transparent heuristic breakdown plus human-readable reasons and warnings.",
            "Uses Rust/Windows media-session APIs and translates playback snapshots into confidence-scored listening events.",
            "Implemented local SQLite persistence behind typed TypeScript repositories through Tauri IPC.",
            "Implemented opt-in Spotify queue automation with progress gating, duplicate protection, decision persistence and failure cooldown."
          ]
        }
      ],
      "artifacts": []
    },
    "evidenceRefs": [
      "EV_TRAMA_REPO_STATE_SNAPSHOT_20260812",
      "EV_TRAMA_EVENT_SESSION_SOURCE",
      "EV_TRAMA_RANKING_SOURCE",
      "EV_TRAMA_WINDOWS_MEDIA_SOURCE",
      "EV_TRAMA_SQLITE_PERSISTENCE_SOURCE",
      "EV_TRAMA_AUTOPILOT_SOURCE"
    ]
  },
  {
    "id": "sendo",
    "slug": "sendo",
    "title": "Sendo",
    "category": "Windows desktop utility",
    "hook": "Spotify Connect and Fire TV control through a local Rust/Tauri application.",
    "problem": "Spotify Connect and Fire TV control through a local Rust/Tauri application.",
    "system": "Coordinates Fire TV ADB/TCP control with Spotify Connect in a Rust/Tauri Windows utility.",
    "impact": "Exact playback-target identity, OAuth lifecycle and bounded ADB subprocesses.",
    "stack": [
      "Rust",
      "Tauri",
      "Spotify Web API/Connect",
      "ADB/TCP",
      "OAuth"
    ],
    "repoUrl": "https://github.com/postigodev/sendo",
    "featured": false,
    "detail": {
      "overview": "Exact playback-target identity, OAuth lifecycle and bounded ADB subprocesses.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Coordinates Fire TV ADB/TCP control with Spotify Connect in a Rust/Tauri Windows utility.",
            "Requires an exact Spotify playback target identity and refuses ambiguous device matches.",
            "Implemented Spotify OAuth token lifecycle and bounded ADB subprocess handling.",
            "Maintains the public project and merged external contributor PRs."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "postigodev/sendo/releases/tag/v0.1.0",
          "url": "https://github.com/postigodev/sendo/releases/tag/v0.1.0"
        }
      ]
    },
    "evidenceRefs": [
      "EV_SENDO_RELEASE_010",
      "EV_SENDO_EXTERNAL_PR_AGGREGATE_20260812",
      "EV_SENDO_CONTROL_PLANES_SOURCE",
      "EV_SENDO_TARGET_IDENTITY_SOURCE",
      "EV_SENDO_OAUTH_SOURCE",
      "EV_SENDO_SUBPROCESS_SOURCE"
    ]
  },
  {
    "id": "tierzo",
    "slug": "tierzo",
    "title": "Tierzo",
    "category": "Ranking workspace",
    "hook": "Editable rankings with stable item identity across regeneration and file intake.",
    "problem": "Editable rankings with stable item identity across regeneration and file intake.",
    "system": "Introduced opaque workspace-local item IDs and reconciliation so compatible rankings survive reorder, rename, duplicates, additions/removals and regeneration.",
    "impact": "Explicit artifact lifecycle, stale-response protection and bounded TXT/CSV/XLSX intake.",
    "stack": [
      "TypeScript",
      "Python",
      "FastAPI",
      "Next.js",
      "OpenAI API",
      "TMDb",
      "Vercel",
      "Railway"
    ],
    "repoUrl": "https://github.com/postigodev/tierzo",
    "featured": false,
    "detail": {
      "overview": "Explicit artifact lifecycle, stale-response protection and bounded TXT/CSV/XLSX intake.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Introduced opaque workspace-local item IDs and reconciliation so compatible rankings survive reorder, rename, duplicates, additions/removals and regeneration.",
            "Modeled explicit job/pack lifecycle states, distinguished lost from expired and protected the browser from stale async responses.",
            "Exposed provider capability/degraded-mode contracts with deterministic fallback where valid.",
            "Added bounded TXT/CSV/XLSX intake through the existing stable-identity/reconciliation path."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "postigodev/tierzo/pull/12",
          "url": "https://github.com/postigodev/tierzo/pull/12"
        },
        {
          "label": "postigodev/tierzo/pull/13",
          "url": "https://github.com/postigodev/tierzo/pull/13"
        },
        {
          "label": "postigodev/tierzo/pull/15",
          "url": "https://github.com/postigodev/tierzo/pull/15"
        },
        {
          "label": "postigodev/tierzo/pull/16",
          "url": "https://github.com/postigodev/tierzo/pull/16"
        }
      ]
    },
    "evidenceRefs": [
      "EV_TIERZO_DEPLOYMENT_SNAPSHOT_20260812",
      "EV_TIERZO_NO_GHA_SNAPSHOT_20260812",
      "EV_TIERZO_PR12_STABLE_IDENTITY",
      "EV_TIERZO_PR13_EPHEMERAL_LIFECYCLE",
      "EV_TIERZO_PR15_CAPABILITIES",
      "EV_TIERZO_PR16_FILE_INTAKE"
    ]
  },
  {
    "id": "aeris",
    "slug": "aeris",
    "title": "Aeris",
    "category": "Team hackathon project",
    "hook": "Environmental context and recommendation orchestration around vision detections.",
    "problem": "Environmental context and recommendation orchestration around vision detections.",
    "system": "Integrated processed CASTNET data with live weather, air-quality and alert APIs into a normalized context layer with independent source fallbacks and cache.",
    "impact": "My scope: backend, provider fallback and runtime integration; primary YOLO training belongs to Galgallo.",
    "stack": [
      "Python",
      "FastAPI",
      "Open-Meteo",
      "weather.gov",
      "Gemini API",
      "Anthropic API",
      "YOLO runtime",
      "React"
    ],
    "repoUrl": "https://github.com/LambSystems/aeris",
    "featured": false,
    "detail": {
      "overview": "My scope: backend, provider fallback and runtime integration; primary YOLO training belongs to Galgallo.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Integrated processed CASTNET data with live weather, air-quality and alert APIs into a normalized context layer with independent source fallbacks and cache.",
            "Added recommendation caching, provider/source metadata and deterministic fallback around Gemini/Anthropic recommendations.",
            "Integrated the Python/YOLO runtime with FastAPI/React through structured latest-detection state."
          ]
        },
        {
          "title": "Team and timing",
          "paragraphs": [
            "Piero contributed backend orchestration and integration. Galgallo led YOLO training; Shuja shared AI, prompting and integration work. Post-hackathon hardening is separate from the submission."
          ]
        }
      ],
      "artifacts": []
    },
    "evidenceRefs": [
      "EV_AERIS_HACKATHON_CUTOFF",
      "EV_AERIS_TEAM_YOLO_TRAINING_ATTRIBUTION",
      "EV_AERIS_AWARD_PROJECT_DOCS",
      "EV_AERIS_PIERO_ENV_CONTEXT_COMMIT",
      "EV_AERIS_PIERO_LLM_FALLBACK_COMMIT",
      "EV_AERIS_PIERO_VISION_BRIDGE_COMMITS"
    ]
  },
  {
    "id": "urbanlens",
    "slug": "urbanlens",
    "title": "UrbanLens",
    "category": "Team hackathon prototype",
    "hook": "Map-based heat investigation with deterministic ranking and bounded model reasoning.",
    "problem": "Map-based heat investigation with deterministic ranking and bounded model reasoning.",
    "system": "Worked on analysis contracts, capture/API alignment, provider paths and repository hardening.",
    "impact": "My scope: contracts, scoring, provider paths and repository hardening. Thermal output is relative, not calibrated temperature.",
    "stack": [
      "Python",
      "FastAPI",
      "Pydantic",
      "Next.js",
      "React",
      "Google Maps",
      "ThermalGen",
      "LLM providers"
    ],
    "repoUrl": "https://github.com/LambSystems/urbanlens",
    "featured": false,
    "detail": {
      "overview": "My scope: contracts, scoring, provider paths and repository hardening. Thermal output is relative, not calibrated temperature.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Worked on analysis contracts, capture/API alignment, provider paths and repository hardening.",
            "Worked within a design where hotspot ranking remains deterministic/auditable while model-backed reasoning is bounded to explanation/planning over stored analysis.",
            "Authored an RGB/LLM hotspot surface-classification PR that was closed without merge.",
            "Authored a merged repo-cleanup PR for notebook outputs and language stats."
          ]
        },
        {
          "title": "Prototype limits",
          "paragraphs": [
            "ThermalGen adaptation and model work belong to the team. The RGB/LLM surface-classification experiment was closed without merge and is not shipped functionality."
          ]
        }
      ],
      "artifacts": [
        {
          "label": "LambSystems/urbanlens/pull/3",
          "url": "https://github.com/LambSystems/urbanlens/pull/3"
        },
        {
          "label": "LambSystems/urbanlens/pull/4",
          "url": "https://github.com/LambSystems/urbanlens/pull/4"
        }
      ]
    },
    "evidenceRefs": [
      "EV_URBANLENS_PIPELINE_DOCS",
      "EV_URBANLENS_TEAM_CONTRIBUTIONS_DOC",
      "EV_URBANLENS_RELATIVE_THERMAL_LIMITATION",
      "EV_URBANLENS_DETERMINISTIC_AI_BOUNDARY",
      "EV_URBANLENS_PR3_CLOSED_UNMERGED",
      "EV_URBANLENS_PR4_MERGED"
    ]
  },
  {
    "id": "brumaire",
    "slug": "brumaire",
    "title": "Brumaire",
    "category": "Browser media prototype",
    "hook": "Local MP4 extension through compatible H.264/AAC packet remuxing.",
    "problem": "Local MP4 extension through compatible H.264/AAC packet remuxing.",
    "system": "Built a browser-local H.264/AAC MP4 extension path that remuxes compatible video packets instead of transcoding video.",
    "impact": "Audio fallback and generated-output verification; mobile validation remained pending at the source snapshot.",
    "stack": [
      "TypeScript",
      "React",
      "Mediabunny",
      "WebCodecs/browser media APIs",
      "MP4/H.264/AAC processing"
    ],
    "repoUrl": "https://github.com/postigodev/brumaire",
    "featured": false,
    "detail": {
      "overview": "Audio fallback and generated-output verification; mobile validation remained pending at the source snapshot.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Built a browser-local H.264/AAC MP4 extension path that remuxes compatible video packets instead of transcoding video.",
            "Classifies AAC timing paths and uses audio-only decode/re-encode fallback when priming/timeline offsets require it.",
            "Re-inspects generated media and compares packet/timeline properties against a planned verification ledger.",
            "Added explicit handling/tests for browser/container duration mismatch, short video tails, shifted AAC timelines, capability failures and cancellation."
          ]
        }
      ],
      "artifacts": []
    },
    "evidenceRefs": [
      "EV_BRUMAIRE_REPO_STATE_SNAPSHOT_20260812",
      "EV_BRUMAIRE_STALE_PUBLIC_COPY",
      "EV_BRUMAIRE_REMUX_TESTS_SOURCE",
      "EV_BRUMAIRE_AUDIO_CAPABILITIES_SOURCE",
      "EV_BRUMAIRE_PACKET_VERIFICATION_SOURCE",
      "EV_BRUMAIRE_ERROR_MODEL_SOURCE"
    ]
  },
  {
    "id": "vidpeek",
    "slug": "vidpeek",
    "title": "VidPeek",
    "category": "Media library and CLI",
    "hook": "Typed FFmpeg/FFprobe workflows for frame extraction and scene-change sampling.",
    "problem": "Typed FFmpeg/FFprobe workflows for frame extraction and scene-change sampling.",
    "system": "Built a typed Node.js library/CLI around FFmpeg/FFprobe using spawn argument arrays, structured errors and isolated temp-file lifecycle.",
    "impact": "Package-ready at the source snapshot; publication was not verified.",
    "stack": [
      "TypeScript",
      "Node.js",
      "FFmpeg",
      "FFprobe",
      "Zod"
    ],
    "repoUrl": "https://github.com/postigodev/vidpeek",
    "featured": false,
    "detail": {
      "overview": "Package-ready at the source snapshot; publication was not verified.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Built a typed Node.js library/CLI around FFmpeg/FFprobe using spawn argument arrays, structured errors and isolated temp-file lifecycle.",
            "Implemented scene-change sampling that ranks detected cuts by score/spacing and falls back to deterministic temporal coverage."
          ]
        }
      ],
      "artifacts": []
    },
    "evidenceRefs": [
      "EV_VIDPEEK_CI_34_TESTS_20260812",
      "EV_VIDPEEK_PACKAGE_MANIFEST_100",
      "EV_VIDPEEK_NO_RELEASE_SNAPSHOT_20260812",
      "EV_VIDPEEK_SUBPROCESS_SOURCE",
      "EV_VIDPEEK_SCENE_CHANGE_SOURCE"
    ]
  },
  {
    "id": "hilfer",
    "slug": "hilfer",
    "title": "Hilfer",
    "category": "Automation worker",
    "hook": "A run-once Python worker connecting Finnhub market data to Google Sheets.",
    "problem": "A run-once Python worker connecting Finnhub market data to Google Sheets.",
    "system": "Built a run-once Python worker that refreshes Google Sheets market data from Finnhub with per-symbol failure isolation.",
    "impact": "Writes are bounded to Market_Data A:M; configured hosting does not establish an active scheduled deployment.",
    "stack": [
      "Python",
      "Google Sheets API",
      "Finnhub API",
      "Railway"
    ],
    "repoUrl": "https://github.com/postigodev/hilfer",
    "featured": false,
    "detail": {
      "overview": "Writes are bounded to Market_Data A:M; configured hosting does not establish an active scheduled deployment.",
      "sections": [
        {
          "title": "Engineering contributions",
          "paragraphs": [
            "Built a run-once Python worker that refreshes Google Sheets market data from Finnhub with per-symbol failure isolation.",
            "Constrains generated spreadsheet mutation to the Market_Data A:M output range."
          ]
        }
      ],
      "artifacts": []
    },
    "evidenceRefs": [
      "EV_HILFER_RAILPACK_CONFIG",
      "EV_HILFER_DEPLOYMENT_STATUS_SNAPSHOT_20260812",
      "EV_HILFER_WORKER_SOURCE",
      "EV_HILFER_BOUNDED_WRITE_SOURCE"
    ]
  }
];

export type System = typeof systems[number];
