export enum LiteracyLevel {
  New = 'new',
  Some = 'some',
  Familiar = 'familiar'
}

export interface Attachment {
  data: string;
  mimeType: string;
  name: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
  category: string;
  icon?: string;
}

export interface TestResult {
  name: string;
  value: string;
  normalRange?: string;
  status: 'Normal' | 'Attention' | 'Critical' | 'Info';
  meaning: string;
}

export interface Medication {
  name: string;
  dosage: string;
  reason: string;
  instruction: string;
}

export interface AnalysisResult {
  summary: string;
  doctorFound: string;
  testResults: TestResult[];
  medications: Medication[];
  nextSteps: {
    immediate: string[];
    shortTerm: string[];
    ongoing: string[];
  };
  warnings: {
    callImmediately: string[];
    callSoon: string[];
  };
  questions: string[];
  readingTimeOriginal: number;
  readingTimeSimplified: number;
}

export interface Template {
  id: string;
  name: string;
  content: string;
}