import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser, UserRole } from '@/schemas';

interface LoginPayload {
  identifier: string;
  name?: string;
  phone?: string;
  role?: UserRole;
}

interface SignupPayload {
  name?: string;
  email: string;
  phone?: string;
  role?: UserRole;
}

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: (payload: LoginPayload) => void;
  signup: (payload: SignupPayload) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      login: ({ identifier, name, phone, role = 'user' }) =>
        set({
          isAuthenticated: true,
          user: {
            name: name || 'عميل رصيد',
            email: identifier,
            phone: phone || '',
            role,
            loggedInAt: new Date().toISOString(),
          },
        }),

      signup: ({ name, email, phone, role = 'user' }) =>
        set({
          isAuthenticated: true,
          user: {
            name: name || 'عميل رصيد',
            email,
            phone: phone || '',
            role,
            loggedInAt: new Date().toISOString(),
          },
        }),

      logout: () =>
        set({
          isAuthenticated: false,
          user: null,
        }),
    }),
    {
      name: 'raseed-auth-storage',
    }
  )
);
