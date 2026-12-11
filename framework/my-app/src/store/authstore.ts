import { create } from 'zustand';

interface AuthState {
  email: string;
  password: string;
  keepSignedIn: boolean;
  isAuthenticated: boolean;
  error: string | null;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setKeepSignedIn: (keep: boolean) => void;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  email: '',
  password: '',
  keepSignedIn: false,
  isAuthenticated: false,
  error: null,
  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  setKeepSignedIn: (keepSignedIn) => set({ keepSignedIn }),
  login: () => {
    set((state) => {
      // Захардкоженная проверка (как в нативной части)
      if (state.email === 'admin@mail.ru' && state.password === '123456') {
        if (state.keepSignedIn) {
          localStorage.setItem('savedEmail', state.email);
        }
        return { isAuthenticated: true, error: null };
      } else {
        return { error: 'Неверный логин или пароль', isAuthenticated: false };
      }
    });
  },
  logout: () => set({ isAuthenticated: false, email: '', password: '' }),
}));
