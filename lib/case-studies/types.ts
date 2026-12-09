export type StudySection = {
  heading?: string;
  technicalFigure?: "modules" | "cache" | "rollout";
  related?: { slug: string; title: string; detail: string };
  table?: { headers: string[]; rows: string[][] };
  cards?: { title: string; detail: string }[];
  figure?: "assembly" | "matching" | "rooms" | "multipart";
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
  decisions?: { title: string; choice: string; tradeoff: string }[];
  diagram?: {
    title: string;
    rows: { label: string; detail: string }[][];
    note: string;
  };
  example?: { title: string; lines: string[] };
};
export type Study = {
  organization: string;
  subtitle: string;
  metrics: { value: string; label: string }[];
  sections: StudySection[];
};
