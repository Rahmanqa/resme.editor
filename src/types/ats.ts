export type AtsSeverity = 'critical' | 'warning' | 'pass';

export interface AtsCheckItem {
  id: string;
  category: 'sections' | 'impact' | 'verbs' | 'length' | 'contact' | 'keywords';
  severity: AtsSeverity;
  title: string;
  detail: string;
  fix: string;
}

export interface AtsReport {
  estimatedScore: number;
  disclaimer: string;
  wordCount: number;
  checks: AtsCheckItem[];
  keywordAnalysis?: {
    matched: string[];
    missing: string[];
    matchRate: number;
  };
}
