export interface AnalysisResult {
  prediction: string;
  accuracy: number;
  bias: string;
  summary: string;
  references: string[];
  model_status: string;
  analysis_date: string;
  confidence_score: number;
}

export interface ModelMetrics {
  accuracy: number;
  f1_score: number;
  precision: number;
  recall: number;
  last_trained: string;
  version: string;
  status: 'active' | 'training' | 'inactive';
}

export interface Article {
  id: string;
  content: string;
  url?: string;
  title: string;
  created_at: string;
  analysis_result?: AnalysisResult;
}

export interface TrainingDataItem {
  id: string;
  text: string;
  label: string;
  bias?: string;
  source: string;
  created_at: string;
}