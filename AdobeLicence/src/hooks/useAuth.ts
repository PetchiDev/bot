import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { authService, type LoginPayload, type RegisterPayload } from '../api/services/authService';
import { useAuthStore } from '../store/authStore';
import type { AuthResponse, User, QuestionDto } from '../types';
import { ROUTES } from '../constants/routes';
import { QUERY_KEYS } from '../constants/queryKeys';

const mapResponseToUser = (data: AuthResponse): User => {
  const initials = data.userName
    .split(' ')
    .filter(Boolean)
    .map((x) => x[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || data.userEmail.slice(0, 2).toUpperCase();

  return {
    id: data.id,
    name: data.userName,
    email: data.userEmail,
    company: data.companyName,
    initials,
    customerType: data.customerType,
    status: data.status,
    isActive: data.isActive,
    isFirstLogin: data.isFirstLogin,
    selectPlan: data.selectPlan,
    checkout: data.checkout,
    invoice: data.invoice,
    activation: data.activation,
    requirement: data.requirement,
    answers: data.answers || [],
  };
};

export const useLogin = () => {
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (data) => {
      setUser(mapResponseToUser(data));
      navigate(ROUTES.DASHBOARD);
    },
  });
};

export const useRegister = () => {
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (data) => {
      setUser(mapResponseToUser(data));
      navigate(ROUTES.DASHBOARD);
    },
  });
};

export const useQuestions = () => {
  return useQuery<QuestionDto[]>({
    queryKey: [QUERY_KEYS.QUESTIONS],
    queryFn: () => authService.getQuestions(),
  });
};
