import { create } from 'zustand';
import { User, DEFAULT_USER, PanelId } from '../types';

// ── Stored session shape ───────────────────────────────────────
interface StoredSession {
  user: User;
  userId: number;       // backend DB id — needed for User-Id header in future API calls
  companyId: number;    // backend company id
}

const SESSION_KEY = 'adobelicence_session';

const loadSession = (): StoredSession | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
};

// ── Store shape ────────────────────────────────────────────────
interface AppState {
  user: User;
  userId: number;
  companyId: number;
  isAuthenticated: boolean;
  authError: string | null;
  activePanel: PanelId;

  setUser: (user: User, userId: number, companyId: number) => void;
  setAuthError: (error: string | null) => void;
  setActivePanel: (panel: PanelId) => void;
  logout: () => void;
}

const session = loadSession();

export const useAppStore = create<AppState>((set) => ({
  user:            session?.user     ?? DEFAULT_USER,
  userId:          session?.userId   ?? 0,
  companyId:       session?.companyId ?? 0,
  isAuthenticated: session !== null,
  authError:       null,
  activePanel:     'dashboard',

  setUser: (user, userId, companyId) => {
    const stored: StoredSession = { user, userId, companyId };
    localStorage.setItem(SESSION_KEY, JSON.stringify(stored));
    set({ user, userId, companyId, isAuthenticated: true });
  },

  setAuthError: (authError) => set({ authError }),

  setActivePanel: (activePanel) => set({ activePanel }),

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
    set({
      user: DEFAULT_USER,
      userId: 0,
      companyId: 0,
      isAuthenticated: false,
      activePanel: 'dashboard',
      authError: null,
    });
  },
}));
