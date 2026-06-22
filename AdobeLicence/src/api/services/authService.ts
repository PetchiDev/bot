import apiClient from '../client';
import { API_ENDPOINTS } from '../endpoints';
import type { AuthResponse, CompanyOption, QuestionDto } from '../../types';

export interface RegisterPayload {
  userName: string;
  userEmail: string;
  password: string;
  companyName: string;
}

export interface LoginPayload {
  userEmail: string;
  password: string;
}

export const authService = {
  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      payload
    );
    return data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return data;
  },

  getCompanies: async (): Promise<CompanyOption[]> => {
    const { data } = await apiClient.get<CompanyOption[]>(API_ENDPOINTS.COMPANIES);
    return data;
  },

  getQuestions: async (): Promise<QuestionDto[]> => {
    const { data } = await apiClient.get<QuestionDto[]>(API_ENDPOINTS.QUESTIONS);
    return data;
  },
};
