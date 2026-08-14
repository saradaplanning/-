export type ServiceId = 'launch' | 'directing' | 'sourcing' | 'renewal';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  tag: string;
  targets: string[];
  deliverables: string[];
  steps: { step: string; title: string; desc: string }[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'bag' | 'wallet' | 'lifestyle' | 'renewal';
  categoryLabel: string;
  clientType: string;
  image: string;
  summary: string;
  materials: string[];
  keyHighlight: string;
  timeline: string;
  result: string;
}

export interface InquiryForm {
  name: string;
  phone: string;
  email: string;
  brandName: string;
  serviceType: ServiceId[];
  projectStage: string;
  budgetRange: string;
  targetLaunchDate: string;
  message: string;
  agreedPrivacy: boolean;
}

export interface DiagnosticResult {
  score: number;
  stageTitle: string;
  description: string;
  recommendedService: ServiceId;
  checklist: string[];
}
