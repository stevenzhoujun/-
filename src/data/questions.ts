import { Question, Difficulty, GrammarCategory } from "../types";

export const questions: Question[] = [
  {
    id: "1",
    sentence: "______ tired, she still finished the report.",
    options: ["Felt", "To feel", "Feeling", "Having felt"],
    correctAnswer: "Feeling",
    explanation: {
      rule: "现在分词作状语，表示伴随或原因。主语she与feel是主动关系，故用Feeling。",
      example: "Hearing the news, they jumped with joy.",
      commonPitfall: "误用过去分词Felt，过去分词通常表示被动或完成。"
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.NonFiniteVerbs
  },
  {
    id: "2",
    sentence: "The boy ______ is playing football is my brother.",
    options: ["which", "who", "whom", "whose"],
    correctAnswer: "who",
    explanation: {
      rule: "定语从句引导词。先行词是人（The boy），且在从句中作主语，用who。",
      example: "The girl who won the race is my friend.",
      commonPitfall: "误用which，which用于指代物。"
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.AttributiveClause
  },
  {
    id: "3",
    sentence: "I won't go to the party ______ I am invited.",
    options: ["if", "because", "since", "unless"],
    correctAnswer: "unless",
    explanation: {
      rule: "unless 意为“除非”，相当于 if...not。句意：除非我被邀请，否则我不会去参加聚会。",
      example: "You will fail unless you work hard.",
      commonPitfall: "误用if，if表示“如果”，逻辑不通。"
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.AdverbialClause
  },
  {
    id: "4",
    sentence: "The book ______ I bought yesterday is very interesting.",
    options: ["that", "who", "whom", "where"],
    correctAnswer: "that",
    explanation: {
      rule: "定语从句引导词。先行词是物（The book），在从句中作宾语，可用that或which。",
      example: "The cake that I made is delicious.",
      commonPitfall: "误用where，where引导地点状语从句或指代地点的定语从句。"
    },
    difficulty: Difficulty.Beginner,
    category: GrammarCategory.AttributiveClause
  },
  {
    id: "5",
    sentence: "______ the homework, he went out to play.",
    options: ["Finished", "To finish", "Having finished", "Finish"],
    correctAnswer: "Having finished",
    explanation: {
      rule: "现在分词的完成式作状语，强调动作发生在主句动作之前。",
      example: "Having seen the film, I don't want to see it again.",
      commonPitfall: "误用To finish，不定式作状语通常表示目的。"
    },
    difficulty: Difficulty.Advanced,
    category: GrammarCategory.NonFiniteVerbs
  },
  {
    id: "6",
    sentence: "This is the factory ______ his father works.",
    options: ["which", "where", "that", "who"],
    correctAnswer: "where",
    explanation: {
      rule: "定语从句。先行词是地点（factory），从句中缺少地点状语，用where。",
      example: "This is the house where I was born.",
      commonPitfall: "误用which，如果从句是 'which his father visited'，则用which作宾语。"
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.AttributiveClause
  },
  {
    id: "7",
    sentence: "I don't know ______ he will come or not.",
    options: ["if", "that", "what", "whether"],
    correctAnswer: "whether",
    explanation: {
      rule: "名词性从句。与or not连用时，通常只用whether而不用if。",
      example: "I wonder whether it will rain or not.",
      commonPitfall: "误用if，虽然if也可表示“是否”，但通常不与or not直接连用。"
    },
    difficulty: Difficulty.Intermediate,
    category: GrammarCategory.NounClause
  },
  {
    id: "8",
    sentence: "Weather ______, we will go for a picnic.",
    options: ["permitted", "permitting", "permits", "to permit"],
    correctAnswer: "permitting",
    explanation: {
      rule: "独立主格结构。Weather与permit是主动关系，用现在分词。",
      example: "Time permitting, we'll visit the Great Wall.",
      commonPitfall: "误用permitted，过去分词表示被动。"
    },
    difficulty: Difficulty.Advanced,
    category: GrammarCategory.AbsoluteConstruction
  }
];
