import type { BilingualText } from '../types/platform.ts';

export interface ChapterStory {
  title: BilingualText;
  context: BilingualText;
  turningPoint: BilingualText;
  lesson: BilingualText;
}

export interface SelfConnectionMap {
  notice: BilingualText;
  accept: BilingualText;
  understand: BilingualText;
  grow: BilingualText;
}

export interface DailyTool {
  name: BilingualText;
  whenToUse: BilingualText;
  script: BilingualText;
}

export interface ChapterDepthContent {
  chapterId: string;
  innerDialogue: {
    high: BilingualText[];
    balanced: BilingualText[];
    developing: BilingualText[];
  };
  scienceLens: BilingualText[];
  everydayMetaphor: BilingualText;
  realStory: ChapterStory;
  selfConnectionMap: SelfConnectionMap;
  cautionsAndAlerts: BilingualText[];
  encouragementLetter: BilingualText;
  dailyTools: DailyTool[];
  quoteReflections: BilingualText[];
}

export interface QuestionInsight {
  effectiveLevel: 'high' | 'balanced' | 'developing' | 'skipped' | 'unanswered';
  conclusion: string;
  consequence: string;
  solution: string;
  caution?: string;
}
