export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
  },
  COMPANIES: '/api/companies',
  QUESTIONS: '/api/questions',
  USERS: {
    JOURNEY_STEPS: (email: string) => `/api/users/${email}/journey-steps`,
  },
} as const;
