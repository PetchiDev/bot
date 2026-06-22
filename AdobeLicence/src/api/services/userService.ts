import apiClient from '../client';
import { API_ENDPOINTS } from '../endpoints';

export interface UserJourneyStep {
  id: string;
  label: string;
  state: 'done' | 'current' | 'upcoming' | 'red';
  stepNumber: number;
  rawValue?: string;
}

export const getUserJourneySteps = async (email: string): Promise<UserJourneyStep[]> => {
  const { data } = await apiClient.get(API_ENDPOINTS.USERS.JOURNEY_STEPS(email));
  return data;
};
