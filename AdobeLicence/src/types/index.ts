// ─── App Navigation ──────────────────────────────────────────────
export type PageId = 'auth' | 'landing' | 'app';
export type PanelId = 'dashboard' | 'chat';

// ─── User ────────────────────────────────────────────────────────
export interface User {
  id: number;
  name: string;
  email: string;
  company: string;
  initials: string;
  customerType: string | null;
  status: string;
  isActive: boolean;
  isFirstLogin: boolean;
  selectPlan: string | null;
  checkout: string | null;
  invoice: string | null;
  activation: string | null;
  requirement: string | null;
  answers: QuestionAnswerDto[];
}

export const DEFAULT_USER: User = {
  id: 0,
  name: 'Guest',
  email: '',
  company: '',
  initials: 'GU',
  customerType: null,
  status: 'Active',
  isActive: true,
  isFirstLogin: true,
  selectPlan: null,
  checkout: null,
  invoice: null,
  activation: null,
  requirement: null,
  answers: [],
};

export const deriveUserFromEmail = (email: string): User => {
  const namePart = email.split('@')[0] || 'User';
  return {
    ...DEFAULT_USER,
    name: namePart,
    email,
    initials: namePart.slice(0, 2).toUpperCase(),
  };
};

// ─── API Response ─────────────────────────────────────────────────
export interface AuthResponse {
  id: number;
  userName: string;
  userEmail: string;
  companyName: string;
  customerType: string | null;
  status: string;
  isActive: boolean;
  isFirstLogin: boolean;
  selectPlan: string | null;
  checkout: string | null;
  invoice: string | null;
  activation: string | null;
  requirement: string | null;
  answers: QuestionAnswerDto[];
}

export interface CompanyOption {
  id: number;
  companyName: string;
}

export interface QuestionDto {
  id: number;
  questionText: string;
  displayOrder: number;
}

export interface QuestionAnswerDto {
  questionId: number;
  answer: string | null;
}

// ─── Chat ────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  time: string;
}
