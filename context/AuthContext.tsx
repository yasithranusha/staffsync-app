import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/auth.service';
import { storage } from '@/lib/storage';
import type { User, RegisterData, LoginData } from '@/types/auth.types';
import { AppState, AppStateStatus } from 'react-native';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (data: RegisterData) => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  logout: () => Promise<void>;
  // Role helpers for future use
  isOwner: boolean;
  isAdmin: boolean;
  isEmployee: boolean;
  canManageUsers: boolean;
  canManageEmployees: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, []);

  async function handleAppStateChange(nextAppState: AppStateStatus) {
    if (nextAppState === 'active') {
      const isExpired = await storage.isSessionExpired();
      if (isExpired) {
        await logout();
      } else {
        await storage.updateSessionTimestamp();
      }
    }
  }

  async function checkUser() {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function register(data: RegisterData) {
    const newUser = await authService.register(data);
    setUser(newUser);
  }

  async function login(data: LoginData) {
    await authService.login(data);
    await checkUser();
  }

  async function logout() {
    await authService.logout();
    setUser(null);
  }

  // Role-based access helpers
  const isOwner = user?.role === 'owner';
  const isAdmin = user?.role === 'admin';
  const isEmployee = user?.role === 'employee';
  const canManageUsers = isOwner; // Only owners can add users
  const canManageEmployees = isOwner || isAdmin; // Owners and admins can manage employees

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        isOwner,
        isAdmin,
        isEmployee,
        canManageUsers,
        canManageEmployees,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
