import type { Study } from "./types";

export const workforceStudy: Study = {
  organization: "St. Norbert College",
  subtitle:
    "Automating employee-to-user synchronization through optimized data acquisition, adaptive entity reconciliation, and reliable enterprise integration.",
  metrics: [
    { value: "Automated", label: "Workforce synchronization" },
    { value: "Custom Java", label: "Reconciliation engine" },
    { value: "DIS", label: "Optimized data acquisition" },
  ],
  sections: [
    {
      id: "overview",
      title: "Executive summary",
      heading: "Connecting the workforce.",
      paragraphs: [
        "I designed and developed an enterprise integration that automatically synchronizes Workday employee records with users in an IT service management platform.",
        "The solution combines Workday's Data Initialization Service (DIS), modular Studio orchestration, custom Java reconciliation, configuration-driven transformations and authenticated REST communication supporting JSON and multipart file delivery.",
      ],
      cards: [
        {
          title: "Workforce synchronization",
          detail:
            "Automate employee data delivery across independently managed platforms.",
        },
        {
          title: "Adaptive reconciliation",
          detail:
            "Resolve inconsistent location and room representations using destination reference data.",
        },
        {
          title: "Optimized acquisition",
          detail:
            "Use DIS and reusable normalized room candidates to reduce unnecessary processing.",
        },
        {
          title: "Operational visibility",
          detail:
            "Provide structured exception reporting and execution diagnostics.",
        },
      ],
    },
    {
      id: "context",
      title: "Background & context",
      heading: "One workforce. Two independent systems.",
      paragraphs: [
        "Workday is the source of employee information, while the ticketing application maintains user records supporting internal service management.",
        "Each platform maintains its own reference data. Synchronization requires reconciling different representations of locations, rooms and required employee attributes.",
      ],
    },
    {
      id: "problem",
      title: "The problem",
      heading: "Data transport is only half the problem.",
      paragraphs: [
        "A direct transfer cannot reliably resolve semantic differences or meet the destination's import requirements.",
      ],
      cards: [
        {
          title: "Inconsistent naming",
          detail:
            "Locations may use extended names, aliases or spelling variations.",
        },
        {
          title: "Incompatible room identifiers",
          detail:
            "Source values can contain prefixes, punctuation or additional information.",
        },
        {
          title: "Incomplete records",
          detail:
            "Missing required attributes must be identified before submission.",
        },
        {
          title: "Destination-specific protocol",
          detail:
            "The import requires a binary spreadsheet submitted as multipart/form-data.",
        },
      ],
    },
    {
      id: "objectives",
      title: "Objectives & constraints",
      heading: "Designing for sustainable automation.",
      paragraphs: [
        "Automate synchronization while preserving data integrity and keeping configuration and operational support maintainable.",
      ],
      points: [
        "Use DIS to reduce data retrieval overhead.",
        "Reconcile destination reference values without exhaustive static mappings.",
        "Exclude employees missing required fields and report unresolved locations.",
        "Generate and validate a destination-compatible import artifact.",
        "Support authenticated JSON and multipart requests through reusable HTTP execution.",
      ],
    },
    {
      id: "architecture",
      title: "System architecture",
      heading: "Modular integration architecture.",
      paragraphs: [
        "Studio coordinates the lifecycle, retrieves destination reference data and consumes workforce documents initialized through DIS. Custom Java components reconcile employee records before transformation and delivery.",
      ],
      diagram: {
        title: "Enterprise workforce data flow",
        rows: [
          [
            { label: "Workday HCM", detail: "Workforce data via DIS" },
            {
              label: "ITSM REST API",
              detail: "Authentication and locations / rooms",
            },
          ],
          [
            {
              label: "Workday Studio",
              detail: "Configuration and orchestration",
            },
          ],
          [
            {
              label: "Custom Java reconciliation",
              detail: "Location matching · room resolution · record validation",
            },
          ],
          [
            {
              label: "XSLT / Excel generation",
              detail: "CSV transformation and validated XLSX artifact",
            },
            { label: "Diagnostics", detail: "Warnings and record counts" },
          ],
          [
            {
              label: "Authenticated REST delivery",
              detail: "Bearer token · multipart/form-data",
            },
          ],
          [{ label: "ITSM user records", detail: "Employee import" }],
        ],
        note: "Conceptual data flow. Authentication and reference retrieval precede reconciliation; delivery success is not proof of downstream import completion.",
      },
    },
    {
      id: "workflow",
      title: "Integration workflow",
      heading: "Inside the integration assembly.",
      paragraphs: [
        "The main process delegates to specialized local flows for template processing, authentication, destination reference retrieval, DIS document processing, file generation and user import.",
        "The interactive reconstruction preserves the major mediation groups, routing branches and error paths without exposing production expressions or environment configuration.",
      ],
      figure: "assembly",
      cards: [
        {
          title: "Modular local flows",
          detail: "Separate distinct processing responsibilities.",
        },
        {
          title: "Shared HTTP execution",
          detail: "Reuse transport for JSON and multipart requests.",
        },
        {
          title: "Conditional notifications",
          detail:
            "Report unresolved locations and excluded employee records separately.",
        },
        {
          title: "Targeted error handling",
          detail:
            "Associate diagnostics with the originating processing stage.",
        },
      ],
    },
    {
      id: "decisions",
      title: "Engineering decisions & trade-offs",
      heading: "Designed with intent.",
      paragraphs: [
        "The architecture balances execution efficiency, flexibility, data integrity and maintainability.",
      ],
      decisions: [
        {
          title: "Optimize retrieval with DIS",
          choice:
            "Consume workforce documents made available during initialization instead of performing an additional workforce retrieval in the assembly.",
          tradeoff:
            "Dependence on the Workday integration lifecycle; performance improvement is not quantified.",
        },
        {
          title: "Dynamic reconciliation over static mappings",
          choice:
            "Retrieve authoritative destination reference data and apply custom matching.",
          tradeoff:
            "Additional algorithmic complexity and validation requirements.",
        },
        {
          title: "Configuration-driven imports",
          choice:
            "Extract headers and defaults from an attached spreadsheet template.",
          tradeoff: "Template parsing and validation are required.",
        },
        {
          title: "Prioritize reliable associations",
          choice:
            "Evaluate exact coverage, approximate similarity, specificity and ambiguity; exclude missing required-field records.",
          tradeoff: "Uncertain associations may require manual review.",
        },
        {
          title: "Reusable, protocol-aware API execution",
          choice:
            "Separate JSON and multipart request preparation from shared HTTP transport.",
          tradeoff:
            "Additional orchestration boundaries in exchange for reduced duplication.",
        },
      ],
    },
    {
      id: "implementation",
      title: "Technical implementation",
      heading: "Custom software within enterprise orchestration.",
      paragraphs: [
        "Nine Java classes organize processing components, matching utilities and diagnostic reporting. Studio manages local routing, document retrieval and communication; Java handles reference indexing, location and room reconciliation and required-field checks.",
        "XML and XSLT transformation produce CSV content, which is converted into an Excel import artifact. Configurable headers and defaults drive the output.",
      ],
    },
    {
      id: "matching",
      title: "Entity reconciliation",
      heading: "Intelligent entity reconciliation.",
      paragraphs: [
        "Equivalent locations may differ in word ordering, spelling and formal naming information. The matching engine establishes exact word matches before considering remaining approximate pairs, and evaluates aliases separately.",
        "Coverage uses the smaller word count as its denominator. Candidate specificity and ambiguity are evaluated to avoid accepting an incorrect association simply because a short name matches completely.",
      ],
      figure: "matching",
    },
    {
      id: "rooms",
      title: "Room reconciliation",
      heading: "Resolving location-specific room identifiers.",
      paragraphs: [
        "After resolving a destination location, the integration evaluates room identifiers within that location. Normalized room candidates can be reused across employee records, avoiding repeated normalization work.",
        "The more specific contained room identifier is preferred over a shorter partial identifier, while preserving the authoritative destination value.",
      ],
      figure: "rooms",
    },
    {
      id: "validation",
      title: "Data validation",
      heading: "Preventing invalid imports.",
      paragraphs: [
        "Validation separates template requirements from employee-specific required attributes. Missing location associations are reported separately from required-field failures.",
      ],
      cards: [
        {
          title: "Template validation",
          detail: "Verify that the template contains its required header row.",
        },
        {
          title: "Record validation",
          detail:
            "Exclude employees missing required data and retain diagnostics.",
        },
        {
          title: "Unresolved locations",
          detail: "Report associations needing manual review.",
        },
        {
          title: "Artifact validation",
          detail:
            "Verify that the generated spreadsheet is nonempty and has the expected MIME type.",
        },
      ],
    },
    {
      id: "api",
      title: "API communication",
      heading: "Beyond JSON-based REST requests.",
      paragraphs: [
        "Authentication and reference retrieval use JSON requests. Employee import constructs an authenticated multipart/form-data request containing the generated binary XLSX file, dynamic filename and part metadata.",
        "Request construction remains separate from the reusable HTTP execution component. This allows multiple payload formats to share transport logic.",
      ],
      figure: "multipart",
    },
    {
      id: "security",
      title: "Security & reliability",
      heading: "Designed for operational support.",
      paragraphs: [
        "Configured integration attributes supply connection information and credentials. Bearer authorization protects subsequent API operations. Component-specific error routes and a global handler provide execution diagnostics.",
      ],
      points: [
        "Credential and endpoint configuration",
        "Authenticated REST communication",
        "Targeted request, response and transformation error handling",
        "Global exception reporting",
      ],
    },
    {
      id: "operations",
      title: "Deployment & operations",
      heading: "Making execution observable.",
      paragraphs: [
        "The integration executes in Workday's integration environment. Event messages and generated artifacts provide visibility into source counts, records ready for import, unresolved locations, excluded records and API delivery status.",
      ],
      points: [
        "Total workers retrieved",
        "Workers ready for import",
        "Missing location associations",
        "Excluded employees and missing required fields",
        "API submission status",
      ],
    },
    {
      id: "impact",
      title: "Impact & outcomes",
      heading: "A maintainable synchronization pipeline.",
      paragraphs: [
        "The integration provides automated employee import processing, dynamic organizational data reconciliation and actionable operational diagnostics. No measured runtime savings or matching accuracy rates are asserted.",
      ],
      cards: [
        {
          title: "Automation",
          detail: "Automated employee-to-user import processing.",
        },
        {
          title: "Maintainability",
          detail: "Configurable templates and reusable components.",
        },
        {
          title: "Data integrity",
          detail: "Defensive validation and ambiguity-aware matching.",
        },
        {
          title: "Visibility",
          detail: "Actionable exception and execution reporting.",
        },
      ],
    },
    {
      id: "future",
      title: "Lessons & future evolution",
      heading: "Engineering beyond the immediate requirement.",
      paragraphs: [
        "Enterprise integration requires understanding data semantics, execution efficiency and uncertainty—not simply connectivity.",
        "Potential enhancements include broader automated test coverage, benchmark-driven performance analysis, historical data-quality reporting and evaluating incremental synchronization where supported.",
      ],
    },
  ],
};
