export type Project = {
  slug: string;
  title: string;
  category:
    | "Backend"
    | "Platform"
    | "Full Stack"
    | "Integration"
    | "Applied AI";
  status: "Production" | "Professional" | "In Development" | "Testing Phase";
  featured?: boolean;
  summary: string;
  role: string;
  stack: string[];
  impact: string;
  challenge: string;
  approach: string[];
  architecture?: { label: string; detail: string }[];
  decisions: { title: string; detail: string }[];
  outcomes: string[];
};

export const projects: Project[] = [
  {
    slug: "enterprise-api-platform",
    title: "Centralized Enterprise API Platform",
    category: "Backend",
    status: "Testing Phase",
    featured: true,
    summary:
      "A shared enterprise backend with identity-aware security, distributed sessions, resilient data access and operational management.",
    role: "Proposal, architecture, development and testing",
    stack: [
      "Java 25",
      "Spring Boot 4.1.1",
      "PostgreSQL",
      "Oracle",
      "Redis",
      "Okta",
    ],
    impact: "Reusable enterprise services",
    challenge:
      "Enterprise applications need consistent access to data without duplicating integration and security logic across consumers.",
    approach: [
      "Proposed and developed a centralized REST API platform.",
      "Established authentication, authorization and centralized secrets management.",
      "Designed the service for maintainability and reuse across enterprise applications.",
    ],
    architecture: [
      {
        label: "Enterprise consumers",
        detail: "Applications and integrations",
      },
      {
        label: "API platform",
        detail: "Spring Boot · authenticated REST services",
      },
      { label: "Data services", detail: "PostgreSQL · Oracle · Redis" },
    ],
    decisions: [
      {
        title: "Shared service boundary",
        detail:
          "Centralize reusable access patterns while keeping consumer-specific requirements separate.",
      },
      {
        title: "Security by design",
        detail:
          "Treat identity, authorization and secret handling as core platform concerns.",
      },
    ],
    outcomes: [
      "Established a shared API foundation for testing.",
      "Designed reusable service access patterns.",
    ],
  },
  {
    slug: "cloud-native-platform",
    title: "Cloud-Native Engineering Platform",
    category: "Platform",
    status: "Production",
    featured: true,
    summary:
      "Declarative infrastructure and automated delivery workflows for enterprise applications.",
    role: "Infrastructure design and engineering workflow implementation",
    stack: [
      "RKE2",
      "Kubernetes",
      "Argo CD",
      "GitHub Actions",
      "Docker",
      "GHCR",
      "Trivy",
    ],
    impact: "Automated application delivery",
    challenge:
      "Application delivery requires repeatable environments, controlled changes and reliable deployment practices.",
    approach: [
      "Established RKE2 Kubernetes infrastructure and Argo CD.",
      "Introduced GitHub branch protection, pull requests and environment approvals.",
      "Implemented automated testing, vulnerability scanning and deployment validation.",
    ],
    architecture: [
      { label: "Source control", detail: "GitHub · reviewed changes" },
      { label: "CI pipeline", detail: "Testing · scanning · builds" },
      { label: "Declarative delivery", detail: "Argo CD · RKE2 environments" },
    ],
    decisions: [
      {
        title: "Declarative configuration",
        detail:
          "Represent desired application state in version-controlled configuration.",
      },
      {
        title: "Controlled automation",
        detail:
          "Combine automated delivery with review and environment approval boundaries.",
      },
    ],
    outcomes: [
      "Enabled environment isolation and declarative deployments.",
      "Automated application lifecycle management.",
    ],
  },
  {
    slug: "enterprise-workforce-synchronization",
    title: "Enterprise Workforce Synchronization",
    category: "Integration",
    status: "Production",
    featured: true,
    summary:
      "Automated Workday employee-to-ITSM user synchronization with optimized data acquisition, custom entity reconciliation and multipart REST delivery.",
    role: "Architecture, design and development",
    stack: [
      "Workday Studio",
      "Java",
      "DIS",
      "REST APIs",
      "XSLT",
      "Multipart HTTP",
    ],
    impact: "Automated workforce synchronization",
    challenge:
      "Independently managed systems represent workforce locations and room identifiers differently and require a destination-compatible import file.",
    approach: [
      "Acquire workforce data through DIS.",
      "Reconcile locations and rooms using custom Java processing.",
      "Generate and validate an XLSX import and submit it using multipart/form-data.",
    ],
    decisions: [
      {
        title: "Exact-first reconciliation",
        detail:
          "Prioritize exact word matches and normalize coverage against the shorter name.",
      },
      {
        title: "Shared HTTP execution",
        detail: "Reuse transport for JSON and multipart requests.",
      },
    ],
    outcomes: [
      "Automated employee-to-user import processing.",
      "Structured diagnostics for unresolved locations and invalid records.",
    ],
  },
  {
    slug: "reusable-web-framework",
    title: "Reusable Component Framework",
    category: "Full Stack",
    status: "Professional",
    featured: false,
    summary:
      "A reusable website framework and component library that improved delivery efficiency.",
    role: "Framework architecture and full-stack development",
    stack: ["Component Architecture", "JavaScript", "CMS"],
    impact: "3 → 1 typical project developers",
    challenge:
      "Repeated website implementation work increased the staffing required for typical projects.",
    approach: [
      "Architected and developed a reusable website framework and component library.",
      "Established shared implementation patterns for recurring website requirements.",
    ],
    architecture: [
      { label: "Shared framework", detail: "Reusable implementation patterns" },
      { label: "Component library", detail: "Common interface elements" },
      { label: "Client websites", detail: "Project-specific customization" },
    ],
    decisions: [
      {
        title: "Reuse over repetition",
        detail:
          "Invest in shared components where recurring requirements justify the abstraction.",
      },
    ],
    outcomes: [
      "Reduced typical project staffing requirements from three developers to one.",
      "Improved delivery and engineering efficiency.",
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
