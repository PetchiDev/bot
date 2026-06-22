export type PageId = 'auth' | 'landing' | 'app';
export type LandingView = 'home' | 'software';
export type PanelId = 'dashboard' | 'chat';

// ── Backend DTO Types (defined first — used by User below) ────────

export interface QuestionAnswerDto {
  questionId: number;
  answer: string | null;
}

export interface QuestionDto {
  id: number;
  questionText: string;
  displayOrder: number;
}

export interface CompanyOption {
  id: number;
  companyName: string;
}

// ── App Domain Types ───────────────────────────────────────────────

export interface User {
  id?: number;
  name: string;
  email: string;
  company: string;
  initials: string;
  // Optional backend fields — populated after login/register
  customerType?: string | null;
  status?: string;
  isActive?: boolean;
  isFirstLogin?: boolean;
  selectPlan?: string | null;
  checkout?: string | null;
  invoice?: string | null;
  activation?: string | null;
  requirement?: string | null;
  answers?: QuestionAnswerDto[];
}

export interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  time: string;
}

/** Matches the AuthResponse record from the .NET backend */
export interface AuthResponse {
  id: number;
  userName: string;
  userEmail: string;
  companyName: string;
  companyId: number | null;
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

// ── Helpers ────────────────────────────────────────────────────────

export const DEFAULT_USER: User = {
  name: 'Guest',
  email: '',
  company: '',
  initials: 'GU',
};

export const deriveUserFromEmail = (email: string): User => {
  const namePart = email.split('@')[0] || 'User';
  return {
    name: namePart,
    email,
    company: '',
    initials: namePart.slice(0, 2).toUpperCase(),
  };
};

/** Maps an AuthResponse from the API into the local User shape used by the UI */
export const mapAuthResponseToUser = (res: AuthResponse): User => {
  const initials = res.userName
    .split(' ')
    .filter(Boolean)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || res.userEmail.slice(0, 2).toUpperCase();

  return {
    id: res.id,
    name: res.userName,
    email: res.userEmail,
    company: res.companyName,
    initials,
    customerType: res.customerType,
    status: res.status,
    isActive: res.isActive,
    isFirstLogin: res.isFirstLogin,
    selectPlan: res.selectPlan,
    checkout: res.checkout,
    invoice: res.invoice,
    activation: res.activation,
    requirement: res.requirement,
    answers: res.answers,
  };
};
