/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  uid: string;
  displayName: string | null;
  photoURL: string | null;
  xp: number;
  level: number;
  streak: number;
  hearts: number;
  lastActive: string;
  completedLessons: string[];
}

export enum Division {
  IDENTIFICATION = "IDENTIFICATION",
  ENVIRONMENT = "ENVIRONMENT",
  DATA = "DATA",
  PROCEDURE = "PROCEDURE",
  GENERAL = "GENERAL"
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  division: Division;
  xpReward: number;
  locked?: boolean;
}

export interface Exercise {
  id: string;
  type: "multiple-choice" | "fill-in-the-blank" | "code-match";
  question: string;
  options?: string[];
  answer: string | string[];
  explanation: string;
  codeSnippet?: string;
}
