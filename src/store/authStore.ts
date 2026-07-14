import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id?: number;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: 'USER' | 'ADMIN';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAdmin: boolean;
  login: (user: User | null, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAdmin: false,
      login: (user, token) => set({
        user,
        token,
        isAdmin: user?.role === 'ADMIN' || false,
      }),
      logout: () => set({ user: null, token: null, isAdmin: false }),
    }),
    { name: 'auth-storage' }
  )
);