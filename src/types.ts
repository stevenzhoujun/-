export enum Difficulty {
  Beginner = "初级",
  Intermediate = "中级",
  Advanced = "高级"
}

export enum GrammarCategory {
  NonFiniteVerbs = "非谓语动词",
  AttributiveClause = "定语从句",
  AdverbialClause = "状语从句",
  Conjunctions = "连词",
  AbsoluteConstruction = "独立主格",
  NounClause = "名词性从句"
}

export interface Question {
  id: string;
  sentence: string; // Use "______" for blanks
  options: string[];
  correctAnswer: string;
  explanation: {
    rule: string;
    example: string;
    commonPitfall: string;
  };
  difficulty: Difficulty;
  category: GrammarCategory;
}

export interface QuizState {
  currentQuestionIndex: number;
  selectedAnswers: Record<string, string>; // questionId -> selectedOption
  isSubmitted: boolean;
  score: number;
  showExplanation: boolean;
}
