import { create } from 'zustand';
import type { User } from '../types';
import { DEFAULT_USER } from '../types';

interface AuthState {
  user: User;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: DEFAULT_USER,
  isAuthenticated: false,
  setUser: (user: User) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: DEFAULT_USER, isAuthenticated: false }),
}));
