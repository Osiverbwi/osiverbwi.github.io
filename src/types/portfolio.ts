export type Language = 'id' | 'en' | 'zh';

export type LocalizedText = Record<Language, string>;
export type LocalizedList = Record<Language, string[]>;

export type DisciplineCategory =
  | 'ui-ux'
  | 'branding-print'
  | 'ecommerce-content'
  | 'noc-systems';

export interface ProjectAsset {
  id: string;
  label: LocalizedText;
  src?: string;
  alt: LocalizedText;
  aspectRatio: '16/9' | '4/3' | '1/1';
  placeholderNote: LocalizedText;
  description?: LocalizedText;
}

export interface ProjectExternalLink {
  label: LocalizedText;
  url: string | null;
}

export interface PortfolioProject {
  slug: string;
  indexNumber: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: DisciplineCategory;
  categoryLabel: LocalizedText;
  featured: boolean;
  organization: string;
  period: LocalizedText;
  role: LocalizedText;
  overview: LocalizedText;
  responsibilities: LocalizedList;
  deliverables: LocalizedList;
  tools: string[];
  assets: ProjectAsset[];
  externalLinks: ProjectExternalLink[];
}

export interface ExpertisePillar {
  id: DisciplineCategory;
  indexNumber: string;
  title: LocalizedText;
  summary: LocalizedText;
  capabilities: LocalizedList;
  tools: string[];
}

export interface ExperienceGroup {
  heading: LocalizedText;
  bullets: LocalizedList;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  groups: ExperienceGroup[];
}

export interface EducationItem {
  id: string;
  institution: string;
  program: LocalizedText;
  period: string;
  location: string;
  notes: LocalizedText;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: LocalizedText;
  validUntil?: LocalizedText;
  credentialId: string;
  recipient: string;
  competencies: LocalizedText;
  verificationUrl: string | null;
}

export interface RecognitionItem {
  id: string;
  year: string;
  title: LocalizedText;
  organization: string;
  category: LocalizedText;
  description: LocalizedText;
}
