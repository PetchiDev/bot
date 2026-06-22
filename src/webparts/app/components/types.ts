// Shared types used across App, Sidebar, Header and panel components

export type PageId = 'auth' | 'landing' | 'app';

export type LandingView = 'home' | 'software';

export type PanelId = 'dashboard' | 'chat';

export interface User {
  name: string;
  email: string;
  company: string;
  initials: string;
}

export interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  time: string;
}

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