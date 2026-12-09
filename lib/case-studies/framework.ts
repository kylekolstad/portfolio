import type { Study } from "./types";

export const reusableFrameworkStudy: Study = {
  organization: "Envano",
  subtitle:
    "Reusable software architecture that reduced repeated development effort across client websites.",
  metrics: [
    { value: "3 → 1", label: "Typical project developers" },
    { value: "67%", label: "Reduction in typical staffing" },
    { value: "Full stack", label: "Engineering scope" },
  ],
  sections: [
    {
      id: "overview",
      title: "Executive summary",
      paragraphs: [
        "I architected and developed a reusable website framework and component library to improve delivery efficiency across client projects. The framework consolidated recurring implementation patterns so developers could focus more on client-specific requirements.",
        "Typical project staffing requirements decreased from three developers to one. This is a staffing comparison, not a measured reduction in total development hours or project cost.",
      ],
    },
    {
      id: "context",
      title: "Background & problem",
      paragraphs: [
        "Agency projects differ in branding, content and business requirements, yet frequently share foundational website capabilities. Independently implementing similar functionality consumes engineering capacity and can introduce inconsistent patterns.",
        "The opportunity was to make recurring development work reusable while preserving the flexibility needed for individual client solutions.",
      ],
      points: [
        "Reduce repeated foundational implementation.",
        "Establish consistent development patterns.",
        "Preserve client-specific customization.",
        "Improve developer capacity for differentiated functionality.",
      ],
    },
    {
      id: "architecture",
      title: "Framework architecture",
      paragraphs: [
        "The framework separates shared implementation patterns from individual client solutions. A reusable component library provides a common foundation that can be composed and extended for different projects.",
        "The diagram represents conceptual responsibilities rather than an exact historical component inventory.",
      ],
      diagram: {
        title: "Shared framework and client composition",
        rows: [
          [
            { label: "Client A", detail: "Custom website" },
            { label: "Client B", detail: "Custom website" },
            { label: "Client C", detail: "Custom website" },
          ],
          [
            {
              label: "Project-specific implementation",
              detail: "Branding · content · custom features",
            },
          ],
          [
            {
              label: "Reusable framework",
              detail: "Shared implementation patterns",
            },
            {
              label: "Component library",
              detail: "Common interface capabilities",
            },
          ],
          [
            {
              label: "CMS / application foundation",
              detail: "Content and backend capabilities",
            },
          ],
        ],
        note: "Conceptual architecture; specific historical modules and configuration mechanisms are not asserted.",
      },
    },
    {
      id: "implementation",
      title: "Engineering approach",
      paragraphs: [
        "I focused on reusable website implementation patterns and component-driven development. The architectural value comes from identifying recurring requirements that can be shared without forcing unrelated client needs into a single abstraction.",
        "Separating shared functionality from project-specific implementation allows the framework to provide a starting point rather than a rigid finished product. The original module inventory and exact configuration mechanisms are not included here.",
      ],
      points: [
        "Identify recurring implementation patterns.",
        "Consolidate shared capabilities in a reusable framework.",
        "Compose client-specific solutions from common foundations.",
        "Retain flexibility for custom functionality.",
      ],
    },
    {
      id: "decisions",
      title: "Engineering decisions & trade-offs",
      paragraphs: [
        "The following trade-offs describe the principles behind reusable framework architecture.",
      ],
      decisions: [
        {
          title: "Reuse vs. independent implementation",
          choice:
            "Invest in shared patterns where requirements recur across projects.",
          tradeoff:
            "Upfront framework investment must be recovered through subsequent reuse.",
        },
        {
          title: "Abstraction vs. simplicity",
          choice: "Generalize stable recurring requirements.",
          tradeoff:
            "Premature abstraction can make simple custom requirements harder to implement.",
        },
        {
          title: "Standardization vs. flexibility",
          choice:
            "Provide reusable foundations while allowing project-specific implementation.",
          tradeoff:
            "Excessive customization can erode reuse; excessive rigidity can limit client solutions.",
        },
        {
          title: "Developer experience",
          choice:
            "Reduce repetitive setup and foundational implementation work.",
          tradeoff:
            "Shared framework maintenance remains an ongoing responsibility.",
        },
      ],
    },
    {
      id: "impact",
      title: "Business & engineering impact",
      paragraphs: [
        "The reported change from three developers to one for typical projects represents a two-thirds reduction in typical staffing requirements. This is a concrete example of architecture influencing organizational delivery capacity.",
        "The framework also improved delivery efficiency by reducing repeated implementation work. Additional cost, time and maintenance savings are not quantified because historical measurements are unavailable.",
      ],
      points: [
        "Reduced typical project staffing from three developers to one.",
        "Improved engineering and delivery efficiency.",
        "Established reusable implementation patterns for subsequent client projects.",
      ],
    },
    {
      id: "future",
      title: "Engineering lessons",
      paragraphs: [
        "Scalability is not limited to infrastructure throughput. Software architecture can also improve the scalability of an engineering organization by reducing repeated work.",
        "This project illustrates the importance of evaluating architecture in terms of maintainability, opportunity cost, developer experience and long-term business value.",
      ],
    },
  ],
};
