
export enum Difficulty {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

export enum Domain {
  FOUNDATIONS = 'SQL Bootcamp (Start Here)',
  ECOMMERCE = 'E-Commerce Analytics',
  FINANCE = 'Finance & Fintech',
  SPORTS = 'Sports Analytics',
}

export type Language = 'en' | 'zh';

export interface Column {
  name: string;
  type: string;
  desc: string;
}

export interface TableSchema {
  tableName: string;
  columns: Column[];
  sampleDataDescription: string;
  sampleRows: Record<string, string | number | null>[]; // Updated to allow nulls
}

export interface ChartConfig {
  type: 'bar' | 'line';
  xKey: string;
  yKey: string;
  label: string; // Label for the Y axis
}

export interface Level {
  id: number;
  domain: Domain;
  title: string;
  title_zh: string;
  difficulty: Difficulty;
  
  // The "Story"
  scenario: string;
  scenario_zh: string;
  
  // The "Why"
  practicalApplication: string;
  practicalApplication_zh: string;

  description: string; // Specific task instructions
  description_zh: string;
  
  goal: string;
  goal_zh: string;
  
  schema: TableSchema;
  initialCode: string;
  concept: string;
  concept_zh: string;

  chartConfig?: ChartConfig; // Optional visualization config
}

export interface SqlResult {
  success: boolean;
  isGoalMet: boolean;
  data: Record<string, any>[];
  columns: string[];
  message: string;
  explanation: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  title_zh: string;
  content: string;
  content_zh: string;
  syntax: string;
  example: string;
}

export interface Badge {
  id: string;
  name: { en: string; zh: string };
  description: { en: string; zh: string };
  icon: string;
  levelRequired: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  isUser: boolean;
  avatar: string;
}
