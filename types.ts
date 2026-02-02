
export enum UserLevel {
  PRIMARY = 'Tiểu học',
  SECONDARY = 'THCS',
  HIGH_SCHOOL = 'THPT',
  UNKNOWN = 'Chưa xác định'
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export interface RoadmapItem {
  week: number;
  topic: string;
  description: string;
  status: 'locked' | 'current' | 'completed';
}

export interface UserProgress {
  level: UserLevel;
  grade: number;
  completedLessons: string[];
  testScores: { date: string; score: number; total: number }[];
  currentRoadmap: RoadmapItem[];
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
