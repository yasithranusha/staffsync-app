import { backend, backendConfig } from '@/lib/backend';
import { storage } from '@/lib/storage';
import type { RegisterData, LoginData, User } from '@/types/auth.types';

export const authService = {
  async register(data: RegisterData): Promise<User> {
    let authUserId: string | null = null;

    try {
      // Create auth account
      const authUser = await backend.createAccount(data.email, data.password, data.name);
      authUserId = authUser.$id;

      // Create session
      const session = await this.login({ email: data.email, password: data.password });

      // Create shop document
      const shopDoc = await backend.createDocument(
        backendConfig.databaseId!,
        backendConfig.collections!.shops!,
        this.generateId(),
        {
          name: data.shopName,
          ownerId: authUserId,
        }
      );

      // Create user document with relationship
      const userDoc = await backend.createDocument(
        backendConfig.databaseId!,
        backendConfig.collections!.users!,
        this.generateId(),
        {
          userId: authUserId,
          email: data.email,
          name: data.name,
          shop: shopDoc.$id, // Relationship - just pass the ID
          shopName: data.shopName, // Denormalized for quick access
          phone: data.phone || '',
          role: 'owner' as const,
        }
      );

      const user = userDoc as User;
      await storage.setUser(user);
      await storage.setSession(session);

      return user;
    } catch (error: any) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  async login(data: LoginData) {
    try {
      const session = await backend.createSession(data.email, data.password);
      await storage.setSession(session);
      await storage.updateSessionTimestamp();
      return session;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const isExpired = await storage.isSessionExpired();
      if (isExpired) {
        await this.logout();
        return null;
      }

      await storage.updateSessionTimestamp();

      const cachedUser = await storage.getUser();

      try {
        const authUser = await backend.getCurrentSession();

        const response = await backend.listDocuments(
          backendConfig.databaseId!,
          backendConfig.collections!.users!,
          [`userId=${authUser.$id}`]
        );

        if (response.documents?.length === 0 && !response.users) {
          return null;
        }

        const user = (response.documents?.[0] || response.user) as User;
        await storage.setUser(user);
        return user;
      } catch (error) {
        return cachedUser;
      }
    } catch (error) {
      return null;
    }
  },
  async logout(): Promise<void> {
    try {
      await backend.deleteSession();
    } catch (error: any) {
      if (!error.message?.includes('missing scopes')) {
        console.error('Logout error:', error);
      }
    } finally {
      // Always clear local storage
      await storage.clearAuth();
    }
  },

  generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },
};
