/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MBTIType =
  | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP'
  | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';

export type InterestField = 'IT' | 'Art' | 'Business' | 'Education' | 'Science' | 'Medical';

export interface MBTIPersonality {
  type: MBTIType;
  nickname: string; // e.g. "용의주도한 전략가"
  englishNickname: string; // e.g. "Architect"
  badgeColor: string; // tailwind color prefix, e.g. "indigo"
  description: string; // Summary of personality
  dictum: string; // A representative quote
  traits: {
    energy: number;     // I (0) vs E (100)
    information: number; // N (0) vs S (100)
    decision: number;    // F (0) vs T (100)
    structure: number;   // P (0) vs J (100)
  };
  strengths: string[];
  weaknesses: string[];
  tips: string[];
}

export interface CareerRecommendation {
  title: string;          // Career name (e.g. "AI 리서처")
  description: string;    // What they do and why it fits
  majors: string[];       // Related university majors
  salaryRange: string;    // Display text of salary (e.g., "평균 5,800만 원 (초임 4,200만 원)")
  salaryValue: number;    // Numeric value for rendering comparative bars (e.g. 5800)
  satisfaction: number;   // Out of 100
  growthPotential: '매우 높음' | '높음' | '보통' | '안정적';
  keySkills: string[];    // Core competencies/skills
}
