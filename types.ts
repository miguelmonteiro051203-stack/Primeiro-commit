export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export enum CalculatorMode {
  STANDARD = 'STANDARD',
  AI_SOLVER = 'AI_SOLVER'
}

export interface AIResponse {
  answer: string;
  explanation: string;
}

export type ThemeColor = 'orange' | 'cyan' | 'purple';
