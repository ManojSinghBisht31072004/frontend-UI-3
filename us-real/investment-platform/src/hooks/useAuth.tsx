import { createContext, useContext, useState, ReactNode } from 'react';
import { InvestorUser } from '@/types/investment';
import { getStoredUser, isSupabaseConfigured, saveStoredUser } from '@/services/authService';

interface AuthContextValue {
  user: InvestorUser | null;
  supabaseReady: boolean;
  signIn: (email: string, name?: string) => void;
  signUp: (payload: {
    name: string;
    email: string;
    strategy: InvestorUser['strategy'];
    targetMarkets: string[];
  }) => void;
  updateProfile: (updates: Partial<Pick<InvestorUser, 'name' | 'strategy' | 'targetMarkets'>>) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<InvestorUser | null>(() => getStoredUser());
  const supabaseReady = isSupabaseConfigured();

  const signIn = (email: string, name?: string) => {
    const existing = getStoredUser();
    const cleanEmail = email.trim().toLowerCase();
    const displayName =
      name?.trim() ||
      existing?.name ||
      cleanEmail
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const nextUser: InvestorUser = {
      id: existing?.id ?? `inv-${Date.now()}`,
      name: displayName || 'Investor Account',
      email: cleanEmail,
      strategy: existing?.strategy ?? 'Buy & Hold',
      targetMarkets: existing?.targetMarkets ?? ['Austin, TX', 'Charlotte, NC', 'Columbus, OH'],
      authMode: supabaseReady ? 'supabase-configured' : 'demo-local',
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };
    saveStoredUser(nextUser);
    setUser(nextUser);
  };

  const signUp = (payload: {
    name: string;
    email: string;
    strategy: InvestorUser['strategy'];
    targetMarkets: string[];
  }) => {
    const nextUser: InvestorUser = {
      id: `inv-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      strategy: payload.strategy,
      targetMarkets: payload.targetMarkets.length > 0 ? payload.targetMarkets : ['Charlotte, NC'],
      authMode: supabaseReady ? 'supabase-configured' : 'demo-local',
      createdAt: new Date().toISOString(),
    };
    saveStoredUser(nextUser);
    setUser(nextUser);
  };

  const updateProfile = (
    updates: Partial<Pick<InvestorUser, 'name' | 'strategy' | 'targetMarkets'>>
  ) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      saveStoredUser(updated);
      return updated;
    });
  };

  const signOut = () => {
    saveStoredUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, supabaseReady, signIn, signUp, updateProfile, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
