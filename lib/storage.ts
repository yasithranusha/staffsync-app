import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: '@staffsync/user',
  SESSION: '@staffsync/session',
  SESSION_TIMESTAMP: '@staffsync/session_timestamp',
  SYNC_QUEUE: '@staffsync/sync_queue',
} as const;

export const storage = {
  // User & Session
  async setUser(user: any) {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  async getUser() {
    const user = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  async setSession(session: any) {
    const timestamp = Date.now();
    await AsyncStorage.multiSet([
      [STORAGE_KEYS.SESSION, JSON.stringify(session)],
      [STORAGE_KEYS.SESSION_TIMESTAMP, timestamp.toString()],
    ]);
  },

  async getSession() {
    const session = await AsyncStorage.getItem(STORAGE_KEYS.SESSION);
    return session ? JSON.parse(session) : null;
  },

  async getSessionTimestamp(): Promise<number | null> {
    const timestamp = await AsyncStorage.getItem(STORAGE_KEYS.SESSION_TIMESTAMP);
    return timestamp ? parseInt(timestamp, 10) : null;
  },

  async isSessionExpired(): Promise<boolean> {
    const timestamp = await this.getSessionTimestamp();
    if (!timestamp) return true;

    const SESSION_VALID_PERIOD = 24 * 60 * 60 * 1000;
    const now = Date.now();
    return now - timestamp > SESSION_VALID_PERIOD;
  },

  async updateSessionTimestamp() {
    await AsyncStorage.setItem(STORAGE_KEYS.SESSION_TIMESTAMP, Date.now().toString());
  },

  async clearAuth() {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER,
      STORAGE_KEYS.SESSION,
      STORAGE_KEYS.SESSION_TIMESTAMP,
    ]);
  },

  // Sync Queue
  async addToSyncQueue(item: SyncQueueItem) {
    const queue = await this.getSyncQueue();
    queue.push(item);
    await AsyncStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(queue));
  },

  async getSyncQueue(): Promise<SyncQueueItem[]> {
    const queue = await AsyncStorage.getItem(STORAGE_KEYS.SYNC_QUEUE);
    return queue ? JSON.parse(queue) : [];
  },

  async clearSyncQueue() {
    await AsyncStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify([]));
  },

  async removeSyncItem(id: string) {
    const queue = await this.getSyncQueue();
    const filtered = queue.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(filtered));
  },
};

export interface SyncQueueItem {
  id: string;
  type: 'attendance' | 'employee';
  action: 'create' | 'update' | 'delete';
  data: any;
  timestamp: number;
  retries: number;
}
