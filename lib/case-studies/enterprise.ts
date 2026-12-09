import type { Study } from "./types";

export const enterpriseApiStudy: Study = {
  organization: "St. Norbert College",
  subtitle:
    "Architecting a secure, resilient institutional backend with reusable application services, distributed state and operational visibility.",
  metrics: [
    {
      value: "Java 25",
      label: "Current build runtime",
    },
    {
      value: "Testing",
      label: "Current portfolio status",
    },
    {
      value: "End-to-end",
      label: "Engineering ownership",
    },
  ],
  sections: [
    {
      id: "overview",
      title: "Executive summary",
      heading: "A centralized foundation for enterprise applications.",
      paragraphs: [
        "I proposed, architected and developed a shared enterprise API to standardize secure access to institutional data and reusable backend capabilities. The application combines selected data services, identity-aware administration, distributed sessions, resilience and operational tooling.",
        "The current repository includes working-tree changes. The case study describes implemented and configured capabilities, not a verified production release.",
      ],
      cards: [
        {
          title: "Reusable services",
          detail: "Consolidate recurring backend functionality.",
        },
        {
          title: "Identity-aware security",
          detail: "Separate public, browser and integration access.",
        },
        {
          title: "Distributed state",
          detail: "Externalize sessions, caching and selected abuse controls.",
        },
        {
          title: "Operational visibility",
          detail: "Expose job history, cache metadata and notifications.",
        },
      ],
    },
    {
      id: "context",
      title: "Background & context",
      heading: "Connecting institutional data with modern applications.",
      paragraphs: [
        "The institutional environment includes Workday, Banner, Oracle and other applications, with more than 500 integrations across the broader ecosystem. This is not a count of integrations served by the API.",
        "A shared service boundary complements existing enterprise systems and separates consumers from underlying data and application responsibilities.",
      ],
    },
    {
      id: "problem",
      title: "The problem",
      heading: "More than an API endpoint.",
      paragraphs: [
        "A shared backend must accommodate different consumers and trust models while managing institutional dependencies and application-owned state.",
      ],
      cards: [
        {
          title: "Fragmented capabilities",
          detail: "Avoid repeating common data access and security patterns.",
        },
        {
          title: "Dependency availability",
          detail: "Handle upstream data failures explicitly.",
        },
        {
          title: "Different trust models",
          detail:
            "Public, administrative and automated clients need distinct boundaries.",
        },
        {
          title: "Operational complexity",
          detail:
            "Make refreshes, jobs and persistence failures understandable.",
        },
      ],
    },
    {
      id: "objectives",
      title: "Objectives & constraints",
      heading: "A foundation that can evolve.",
      paragraphs: [
        "Design for reusable services without introducing unnecessary deployment boundaries.",
      ],
      table: {
        headers: ["Area", "Engineering approach"],
        rows: [
          ["Reuse", "Feature-oriented modules and shared infrastructure."],
          [
            "Security",
            "Separate security chains and administrative authorization.",
          ],
          [
            "Data integrity",
            "Validated DTOs, relational constraints and migrations.",
          ],
          [
            "Resilience",
            "Cache-backed reads, retry and circuit-breaker support.",
          ],
          [
            "Shared state",
            "Redis-backed sessions and distributed cache state.",
          ],
          [
            "Operations",
            "Structured logging, metrics and management capabilities.",
          ],
        ],
      },
    },
    {
      id: "architecture",
      title: "System architecture",
      heading: "Clear boundaries. Shared capabilities.",
      paragraphs: [
        "The application is a single feature-oriented Spring Boot backend, not a microservices system. Controllers, services, repositories and shared infrastructure establish internal responsibility boundaries.",
      ],
      diagram: {
        title: "Enterprise application architecture",
        rows: [
          [
            {
              label: "Public clients",
              detail: "Course catalog",
            },
            {
              label: "Browser clients",
              detail: "Authenticated administration",
            },
            {
              label: "Integration clients",
              detail: "Stateless access",
            },
          ],
          [
            {
              label: "Spring Security",
              detail:
                "Public access · Okta OIDC sessions · JWT integration security",
            },
          ],
          [
            {
              label: "Spring Boot / Java 25",
              detail:
                "Feature-oriented application · validation · auditing · exception handling",
            },
          ],
          [
            {
              label: "Course catalog",
              detail: "Institutional data",
            },
            {
              label: "Administration",
              detail: "Email groups and addresses",
            },
            {
              label: "Operations",
              detail: "Sessions, caches, jobs and notifications",
            },
            {
              label: "Integrations",
              detail: "Controlled secrets access",
            },
          ],
          [
            {
              label: "PostgreSQL",
              detail: "Application persistence",
            },
            {
              label: "Oracle",
              detail: "Institutional catalog",
            },
            {
              label: "Redis",
              detail: "Distributed runtime state",
            },
            {
              label: "Bitwarden",
              detail: "Secrets management",
            },
          ],
        ],
        note: "Logical responsibility layers, not a literal network topology.",
      },
    },
    {
      id: "modules",
      title: "Application design",
      heading: "Feature-oriented modular architecture.",
      paragraphs: [
        "Feature packages separate application responsibilities while shared configuration, security and common utilities support consistent implementation.",
      ],
      technicalFigure: "modules",
    },
    {
      id: "decisions",
      title: "Engineering decisions & trade-offs",
      heading: "Designed with architectural intent.",
      paragraphs: [
        "These trade-offs explain the selected design, without implying a formal evaluation of every alternative.",
      ],
      decisions: [
        {
          title: "Modular application over premature microservices",
          choice:
            "Keep related capabilities in one deployable application with feature boundaries.",
          tradeoff:
            "Shared deployment lifecycle versus reduced coordination complexity.",
        },
        {
          title: "Distinct data ownership",
          choice:
            "Use Oracle for institutional data and PostgreSQL for application resources.",
          tradeoff:
            "Multiple datasource configurations require additional maintenance.",
        },
        {
          title: "Externalized runtime state",
          choice:
            "Use Redis for sessions, caches and selected rate-limit state.",
          tradeoff: "Redis becomes a runtime dependency.",
        },
        {
          title: "Cache-backed catalog",
          choice: "Refresh cached data with retry and circuit-breaker support.",
          tradeoff: "Availability and freshness are separate properties.",
        },
        {
          title: "Separate security chains",
          choice:
            "Distinguish browser sessions, public access and stateless integration authentication.",
          tradeoff:
            "Additional configuration requires careful boundary maintenance.",
        },
        {
          title: "Recovery coordination",
          choice:
            "Use persistence and outbox components for blocklist changes.",
          tradeoff:
            "Degraded-mode durability and consistency require explicit consideration.",
        },
      ],
    },
    {
      id: "authentication",
      title: "Authentication & authorization",
      heading: "Different consumers. Different trust models.",
      paragraphs: [
        "Browser login uses Okta OAuth2/OIDC and server-side sessions. Administrative mutations require authorization and applicable CSRF protection. A separate stateless JWT chain supports a specific automated integration. Selected course catalog reads are public.",
      ],
      diagram: {
        title: "Stateful and stateless authentication",
        rows: [
          [
            {
              label: "Browser client",
              detail: "Interactive login",
            },
            {
              label: "Integration client",
              detail: "Signed token",
            },
          ],
          [
            {
              label: "Okta OIDC",
              detail: "Identity provider",
            },
            {
              label: "JWT validation",
              detail: "Independent stateless chain",
            },
          ],
          [
            {
              label: "Session security",
              detail: "Redis · CSRF · authorization",
            },
            {
              label: "Integration security",
              detail: "Token and resource validation",
            },
          ],
          [
            {
              label: "Application services",
              detail: "Authorized feature operations",
            },
          ],
        ],
        note: "Conceptual access paths; exact policies and endpoints omitted.",
      },
    },
    {
      id: "sessions",
      title: "Distributed session management",
      heading: "State that is not tied to one application instance.",
      paragraphs: [
        "Redis backs server-side sessions. Session services track activity, report expiration status, extend and revoke visible sessions. Logout invalidates the session and clears authentication.",
      ],
      diagram: {
        title: "Shared session architecture",
        rows: [
          [
            {
              label: "Authenticated browser",
              detail: "Session cookie",
            },
          ],
          [
            {
              label: "Application instance A",
              detail: "Session-aware requests",
            },
            {
              label: "Application instance B",
              detail: "Session-aware requests",
            },
          ],
          [
            {
              label: "Redis session store",
              detail: "Shared authentication state",
            },
          ],
          [
            {
              label: "Activity",
              detail: "Track usage",
            },
            {
              label: "Expiration",
              detail: "Session status",
            },
            {
              label: "Revocation",
              detail: "Invalidate visible sessions",
            },
          ],
        ],
        note: "Illustrative replica-aware session architecture; not a live topology.",
      },
    },
    {
      id: "caching",
      title: "Caching & resilience",
      heading: "Designing around upstream failures.",
      paragraphs: [
        "Course reads use cached catalog data backed by Oracle. Startup preload and scheduled refresh use retry and circuit-breaker behavior. A failed or empty refresh can retain last-known-good data; an empty fallback is possible when no cached data exists.",
        "Cache metadata distinguishes ready, stale, unavailable and empty states. Availability and freshness are different properties.",
      ],
      technicalFigure: "cache",
    },
    {
      id: "data",
      title: "Data architecture",
      heading: "Purpose-built persistence responsibilities.",
      paragraphs: [
        "PostgreSQL holds application-owned resources including email groups, blocklist operations, notifications and scheduled jobs. Oracle supplies course data; Redis maintains sessions, caches and selected rate-limit state.",
      ],
      diagram: {
        title: "Data ownership",
        rows: [
          [
            {
              label: "Application resources",
              detail: "Administrative and operational data",
            },
            {
              label: "Course catalog",
              detail: "Institutional reads",
            },
            {
              label: "Runtime state",
              detail: "Sessions and caches",
            },
          ],
          [
            {
              label: "PostgreSQL",
              detail: "JPA · Flyway",
            },
            {
              label: "Oracle",
              detail: "Secondary datasource",
            },
            {
              label: "Redis",
              detail: "Shared state",
            },
          ],
        ],
        note: "Logical data roles; no institutional schemas or records shown.",
      },
      table: {
        headers: ["Area", "Engineering approach"],
        rows: [
          ["PostgreSQL", "Application-owned relational persistence."],
          ["Oracle", "Institutional catalog data."],
          ["Redis", "Sessions, caches and targeted rate-limit state."],
          ["Flyway", "Versioned migrations and constraints."],
          ["Spring Data JPA", "Repository abstraction."],
        ],
      },
    },
    {
      id: "recovery",
      title: "Abuse prevention & recovery",
      heading: "Coordinating security state through failures.",
      paragraphs: [
        "Request-abuse components track relevant failures and temporary or permanent block states. Administrative blocklist mutations update cached and persisted state and are audited. PostgreSQL persistence and outbox components support recovery and synchronization.",
        "The documented file-backed fallback is local to each container and is neither shared across replicas nor durable across pod replacement.",
      ],
      diagram: {
        title: "Blocklist persistence and recovery",
        rows: [
          [
            {
              label: "Abuse detection",
              detail: "Tracked request events",
            },
            {
              label: "Administration",
              detail: "Authorized mutations",
            },
          ],
          [
            {
              label: "Blocklist service",
              detail: "Coordinate cached and persisted state",
            },
          ],
          [
            {
              label: "Redis",
              detail: "Cached block state",
            },
            {
              label: "PostgreSQL",
              detail: "Persisted blocklist and outbox",
            },
          ],
          [
            {
              label: "Availability monitor",
              detail: "Detect recovery",
            },
            {
              label: "Synchronization",
              detail: "Reload and reconcile",
            },
          ],
        ],
        note: "Conceptual flow; thresholds, filters and internal configuration omitted.",
      },
    },
    {
      id: "integrations",
      title: "Enterprise integrations",
      heading: "Controlled machine-to-machine access.",
      paragraphs: [
        "A dedicated stateless JWT security path supports a specific automated integration with centralized secrets management. Resource identifiers are validated and secret responses are marked non-cacheable. This is not a general-purpose integration gateway.",
      ],
      diagram: {
        title: "Machine integration flow",
        rows: [
          [
            {
              label: "Integration client",
              detail: "Signed authentication token",
            },
          ],
          [
            {
              label: "Independent security chain",
              detail: "Authenticate and authorize",
            },
          ],
          [
            {
              label: "Request validation",
              detail: "Validate resource identifier",
            },
          ],
          [
            {
              label: "Secrets management",
              detail: "Controlled external retrieval",
            },
          ],
          [
            {
              label: "Response",
              detail: "Non-cacheable result",
            },
          ],
        ],
        note: "No actual endpoints, secret identifiers or tokens included.",
      },
    },
    {
      id: "operations",
      title: "Operational management",
      heading: "Operations as an application capability.",
      paragraphs: [
        "Administrative endpoints expose cache inspection, clearing, scheduled-job definitions and history, notifications, per-user read state and refresh coordination. The dashboard aggregates current-user information with cache metadata.",
      ],
      cards: [
        {
          title: "Cache status",
          detail: "Inspect refresh state and metadata.",
        },
        {
          title: "Scheduled jobs",
          detail: "Persist and expose execution history.",
        },
        {
          title: "Notifications",
          detail: "Record operational events and read state.",
        },
        {
          title: "Refresh coordination",
          detail: "Restricted application refresh operations.",
        },
      ],
      diagram: {
        title: "Operational management",
        rows: [
          [
            {
              label: "Administrative application",
              detail: "Authorized access",
            },
          ],
          [
            {
              label: "Operations API",
              detail: "Overview and management",
            },
          ],
          [
            {
              label: "Job history",
              detail: "Execution metadata",
            },
            {
              label: "Notifications",
              detail: "Operational events",
            },
            {
              label: "Cache status",
              detail: "Refresh metadata",
            },
            {
              label: "Refresh coordination",
              detail: "Scheduled and manual actions",
            },
          ],
          [
            {
              label: "Operational persistence",
              detail: "Application database and cache metadata",
            },
          ],
        ],
        note: "Logical operational capabilities.",
      },
    },
    {
      id: "security",
      title: "Security & reliability",
      heading: "Cross-cutting engineering protections.",
      paragraphs: [
        "The application separates public, session, machine and management security boundaries. CORS and CSRF policies, structured errors, pseudonymized identifiers and audit calls support application protection. Bucket4j limits a defined class of unauthorized responses, not every request.",
      ],
      cards: [
        {
          title: "Access boundaries",
          detail: "Security-chain-specific authentication and authorization.",
        },
        {
          title: "Validation",
          detail: "DTO validation and structured errors.",
        },
        {
          title: "Audit and logging",
          detail: "Relevant administrative changes and diagnostic context.",
        },
        {
          title: "Resilience",
          detail: "Retry, circuit breakers and persistence coordination.",
        },
      ],
    },
    {
      id: "deployment",
      title: "Deployment & CI/CD",
      heading: "Application delivery as an architectural concern.",
      paragraphs: [
        "Container packaging and configured CI/CD include dependency verification, tests, dependency analysis, image scanning and commit-based GitOps promotion. Infrastructure and deployment details are covered in the companion case study.",
      ],
      related: {
        slug: "cloud-native-platform",
        title: "Cloud-Native Engineering Platform",
        detail:
          "Explore Kubernetes, controlled promotion and infrastructure engineering.",
      },
    },
    {
      id: "testing",
      title: "Testing & quality assurance",
      heading: "Build quality into the delivery process.",
      paragraphs: [
        "Repository tests cover course services, caching, security, persistence, sessions, operations and integrations. Commented-out controller tests are not executable coverage. No test pass rates or scan results were established by the source review.",
      ],
      table: {
        headers: ["Area", "Engineering approach"],
        rows: [
          [
            "Application tests",
            "JUnit and Spring Boot / Security test support.",
          ],
          ["Dependency integrity", "Gradle dependency verification."],
          ["Dependency analysis", "OWASP analysis."],
          ["Container security", "Trivy image scanning."],
          ["Health", "Configured workload probes."],
        ],
      },
    },
    {
      id: "impact",
      title: "Impact & outcomes",
      heading: "A reusable enterprise backend foundation.",
      paragraphs: [
        "The API remains in testing based on the existing portfolio status. Implemented capabilities include reusable service boundaries, multiple security strategies, distributed state, resilience and operational visibility. Production adoption, quantified savings and availability are not asserted.",
      ],
    },
    {
      id: "future",
      title: "Lessons & future evolution",
      heading: "Architecture is an ongoing engineering process.",
      paragraphs: [
        "Potential improvements include stronger shared recovery durability, failure-injection testing, measurable service objectives and refinement of feature boundaries. Apache Kafka and data warehouse ingestion remain proposed architectural directions, not implemented capabilities.",
      ],
      diagram: {
        title: "Future architecture · proposed",
        rows: [
          [
            {
              label: "Enterprise systems",
              detail: "Potential event sources",
            },
          ],
          [
            {
              label: "Enterprise API",
              detail: "Synchronous services",
            },
          ],
          [
            {
              label: "Apache Kafka",
              detail: "Proposed event streaming",
            },
          ],
          [
            {
              label: "Warehouse ingestion",
              detail: "Future analytics pipeline",
            },
            {
              label: "Event consumers",
              detail: "Future asynchronous processing",
            },
          ],
        ],
        note: "Proposed direction only.",
      },
    },
  ],
};

export const cloudNativeStudy: Study = {
  organization: "St. Norbert College",
  subtitle:
    "Declarative application delivery through containerization, Kubernetes, GitOps and controlled production promotion.",
  metrics: [
    {
      value: "RKE2",
      label: "Orchestration",
    },
    {
      value: "GitOps",
      label: "Delivery model",
    },
    {
      value: "CI/CD",
      label: "Engineering workflow",
    },
  ],
  sections: [
    {
      id: "overview",
      title: "Executive summary",
      heading: "Infrastructure as an engineering foundation.",
      paragraphs: [
        "I established RKE2 Kubernetes infrastructure, Argo CD and GitHub-based engineering workflows to support enterprise application delivery. The work spans environment isolation, governance, automated validation and declarative lifecycle management.",
      ],
      cards: [
        {
          title: "Declarative infrastructure",
          detail: "Version-controlled workload definitions.",
        },
        {
          title: "Controlled delivery",
          detail: "Commit-identified artifacts and matching configuration.",
        },
        {
          title: "Workload lifecycle",
          detail: "Replicas, probes and rolling updates.",
        },
        {
          title: "Quality controls",
          detail: "Dependency verification and vulnerability analysis.",
        },
      ],
    },
    {
      id: "context",
      title: "Background & context",
      heading: "From application development to application delivery.",
      paragraphs: [
        "The infrastructure supports the Enterprise API Platform while establishing reusable deployment patterns. Application packaging, runtime configuration and release promotion have distinct responsibilities.",
      ],
    },
    {
      id: "problem",
      title: "The problem",
      heading: "Reliable deployment requires more than a running container.",
      paragraphs: [
        "Repeatable environment configuration, release traceability, workload readiness and controlled changes must be designed together.",
      ],
    },
    {
      id: "objectives",
      title: "Objectives & constraints",
      heading: "Establishing repeatable application delivery.",
      paragraphs: [
        "Use declarative deployment and automated verification while retaining operational ownership.",
      ],
      table: {
        headers: ["Area", "Engineering approach"],
        rows: [
          ["Configuration", "Version-controlled manifests and overlays."],
          ["Release traceability", "Commit-based container images."],
          [
            "Promotion",
            "Dedicated workflow for matching configuration and artifacts.",
          ],
          ["Orchestration", "RKE2 workload lifecycle."],
          ["Security", "Dependency and container scanning."],
          ["Visibility", "Health probes, logs and metrics capabilities."],
        ],
      },
    },
    {
      id: "architecture",
      title: "System architecture",
      heading: "A declarative cloud-native runtime.",
      paragraphs: [
        "Kubernetes provides workload orchestration; Redis externalizes shared application state. Argo CD reconciles declarative configuration.",
      ],
      diagram: {
        title: "Kubernetes runtime architecture",
        rows: [
          [
            {
              label: "Application consumers",
              detail: "Public and authenticated clients",
            },
          ],
          [
            {
              label: "Application service",
              detail: "Stable workload access",
            },
          ],
          [
            {
              label: "API replica A",
              detail: "Container workload",
            },
            {
              label: "API replica B",
              detail: "Container workload",
            },
          ],
          [
            {
              label: "Redis",
              detail: "Shared state",
            },
            {
              label: "Databases",
              detail: "Persistent and institutional data",
            },
          ],
        ],
        note: "Configured target has two replicas; live topology, datastore redundancy and availability are not verified. Argo CD reconciles workload configuration separately.",
      },
    },
    {
      id: "environments",
      title: "Environment architecture",
      heading: "Separate configuration from application artifacts.",
      paragraphs: [
        "Environment isolation and version-controlled configuration preserve shared patterns while accommodating environment-specific settings. The reviewed repository establishes a production overlay, not necessarily distinct physical clusters.",
      ],
      diagram: {
        title: "Environment configuration model",
        rows: [
          [
            {
              label: "Shared Kubernetes base",
              detail: "Common workload definitions",
            },
          ],
          [
            {
              label: "Environment configuration",
              detail: "Environment-specific settings",
            },
            {
              label: "Production overlay",
              detail: "Controlled runtime configuration",
            },
          ],
          [
            {
              label: "Declarative deployment",
              detail: "Environment-specific desired state",
            },
          ],
        ],
        note: "Conceptual model, not a claim of physically separate clusters.",
      },
    },
    {
      id: "decisions",
      title: "Engineering decisions & trade-offs",
      heading: "Infrastructure designed with intent.",
      paragraphs: [
        "The selected platform balances standardization with operational complexity.",
      ],
      decisions: [
        {
          title: "Kubernetes orchestration",
          choice: "Use declarative workload lifecycle management.",
          tradeoff: "Cluster maintenance and complexity must be justified.",
        },
        {
          title: "GitOps",
          choice: "Version desired state and reconcile using Argo CD.",
          tradeoff: "Requires disciplined configuration and promotion.",
        },
        {
          title: "Commit-based promotion",
          choice: "Select a known image and matching source revision.",
          tradeoff:
            "Requires artifact retention and configuration coordination.",
        },
        {
          title: "Separate build and deployment",
          choice: "Verify artifacts before promotion.",
          tradeoff: "Additional workflow coordination.",
        },
        {
          title: "Externalized state",
          choice: "Keep shared sessions and caches outside containers.",
          tradeoff: "Adds supporting infrastructure dependencies.",
        },
        {
          title: "Container optimization",
          choice:
            "Use extracted application layers, AOT caching and non-root runtime.",
          tradeoff:
            "Build complexity increases; performance benefits need measurement.",
        },
        {
          title: "Self-hosted infrastructure",
          choice: "Retain enterprise connectivity and infrastructure control.",
          tradeoff:
            "Organization owns maintenance and availability responsibilities.",
        },
      ],
    },
    {
      id: "containers",
      title: "Container architecture",
      heading: "Packaging applications for controlled execution.",
      paragraphs: [
        "The reviewed Dockerfile uses extracted Spring Boot layers, a Java AOT cache and a non-root runtime user. Startup and image-size improvements have not been measured.",
      ],
      diagram: {
        title: "Layered application image",
        rows: [
          [
            {
              label: "Application classes",
              detail: "Application resources",
            },
          ],
          [
            {
              label: "Spring Boot loader",
              detail: "Application dependencies",
            },
          ],
          [
            {
              label: "Java runtime",
              detail: "AOT cache",
            },
          ],
          [
            {
              label: "Base environment",
              detail: "Non-root runtime",
            },
          ],
        ],
        note: "Conceptual layers, not a literal OCI manifest.",
      },
    },
    {
      id: "workflow",
      title: "CI/CD pipeline",
      heading: "Verification before promotion.",
      paragraphs: [
        "GitHub-based engineering practices include branch protection, pull requests, environment approvals and scheduled automation. The reviewed CI definitions include dependency verification, build and tests, OWASP analysis, image builds and Trivy scanning.",
      ],
      diagram: {
        title: "Continuous integration",
        rows: [
          [
            {
              label: "Source change",
              detail: "Pull request or main event",
            },
          ],
          [
            {
              label: "Dependency verification",
              detail: "Integrity checks",
            },
          ],
          [
            {
              label: "Build and tests",
              detail: "Application verification",
            },
            {
              label: "OWASP analysis",
              detail: "Dependency scanning",
            },
          ],
          [
            {
              label: "Container build",
              detail: "Application artifact",
            },
          ],
          [
            {
              label: "Trivy scan",
              detail: "Image vulnerability analysis",
            },
          ],
          [
            {
              label: "GHCR",
              detail: "Applicable main-branch artifacts",
            },
          ],
        ],
        note: "Configured stages, not proof of a particular successful run.",
      },
    },
    {
      id: "gitops",
      title: "GitOps & production promotion",
      heading: "Promote a known application artifact.",
      paragraphs: [
        "The production workflow selects a full main-branch commit SHA, checks the corresponding image, scans it and promotes matching Kubernetes configuration and image identity to the production GitOps branch. Argo CD reconciles the declared state.",
      ],
      diagram: {
        title: "Controlled production promotion",
        rows: [
          [
            {
              label: "Main branch",
              detail: "Selected commit",
            },
            {
              label: "GHCR",
              detail: "Matching image",
            },
          ],
          [
            {
              label: "Promotion workflow",
              detail: "Verify and scan image",
            },
          ],
          [
            {
              label: "Production GitOps branch",
              detail: "Matching desired configuration",
            },
          ],
          [
            {
              label: "Argo CD",
              detail: "Reconcile declared state",
            },
          ],
          [
            {
              label: "Kubernetes",
              detail: "Apply workload configuration",
            },
          ],
        ],
        note: "Generalized promotion sequence; repository identifiers and access configuration omitted.",
      },
    },
    {
      id: "lifecycle",
      title: "Workload lifecycle",
      heading: "Coordinate deployment with application readiness.",
      paragraphs: [
        "The deployment defines two replicas, rolling updates, readiness and liveness probes. These are availability-oriented controls, not a guarantee of zero downtime.",
      ],
      technicalFigure: "rollout",
      cards: [
        {
          title: "Readiness",
          detail: "Determine whether a workload should receive traffic.",
        },
        {
          title: "Liveness",
          detail: "Identify workloads that may need restart.",
        },
        {
          title: "Replicas",
          detail: "Maintain configured instance count.",
        },
        {
          title: "Rolling updates",
          detail: "Coordinate replacement of application instances.",
        },
      ],
    },
    {
      id: "security",
      title: "Infrastructure security",
      heading: "Integrating security throughout delivery.",
      paragraphs: [
        "Repository governance, centralized secrets management, environment isolation and vulnerability scanning support delivery security. The container runs without root privileges. Operational endpoint exposure requires appropriate controls.",
      ],
      cards: [
        {
          title: "Dependency verification",
          detail: "Configured integrity checks.",
        },
        {
          title: "Dependency analysis",
          detail: "OWASP analysis.",
        },
        {
          title: "Image scanning",
          detail: "Trivy vulnerability scanning.",
        },
        {
          title: "Controlled promotion",
          detail: "Dedicated production workflow.",
        },
      ],
    },
    {
      id: "operations",
      title: "Observability & operations",
      heading: "Visibility across application and runtime layers.",
      paragraphs: [
        "Actuator, Micrometer/Prometheus capabilities, structured logging and Kubernetes probes provide complementary signals. Optional monitoring examples are not enabled in the active production overlay.",
      ],
      diagram: {
        title: "Operational signals",
        rows: [
          [
            {
              label: "Application health",
              detail: "Actuator",
            },
            {
              label: "Workload health",
              detail: "Kubernetes probes",
            },
            {
              label: "Metrics",
              detail: "Micrometer / Prometheus",
            },
            {
              label: "Logs",
              detail: "Structured context",
            },
          ],
          [
            {
              label: "Operational investigation",
              detail: "Diagnose application and deployment state",
            },
          ],
        ],
        note: "Configured capabilities, not verification of a live monitoring stack.",
      },
    },
    {
      id: "companion",
      title: "Companion application",
      heading: "Infrastructure supports an application architecture.",
      paragraphs: [
        "The Enterprise API Platform case study explains the application architecture, security, distributed state and resilience mechanisms that run within this delivery foundation.",
      ],
      related: {
        slug: "enterprise-api-platform",
        title: "Centralized Enterprise API Platform",
        detail:
          "Explore application architecture, security, data and resilience.",
      },
    },
    {
      id: "impact",
      title: "Impact & outcomes",
      heading: "A foundation for controlled application delivery.",
      paragraphs: [
        "The platform established environment isolation, declarative deployments and automated lifecycle management. Repository configuration supports traceable promotion and workload lifecycle management. Deployment success rates, uptime and resource savings have not been quantified.",
      ],
    },
    {
      id: "future",
      title: "Lessons & future evolution",
      heading: "Build the platform around actual requirements.",
      paragraphs: [
        "Kubernetes is not automatically the best runtime for every workload. Direct container hosting can coexist with orchestration. Future opportunities include stronger monitoring, rollback and recovery verification, measured resource optimization, reusable application templates and proposed Kafka-based event streaming.",
      ],
    },
  ],
};
