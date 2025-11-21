import { storage, SyncQueueItem } from './storage';
import { backend, backendConfig } from './backend';

const MAX_RETRIES = 3;

export const syncQueue = {
  async addToQueue(item: SyncQueueItem) {
    await storage.addToSyncQueue(item);
    return item;
  },

  async processQueue(): Promise<{ success: number; failed: number }> {
    const queue = await storage.getSyncQueue();
    let success = 0;
    let failed = 0;

    for (const item of queue) {
      try {
        await this.processItem(item);
        await storage.removeSyncItem(item.id);
        success++;
      } catch (error) {
        console.error(`Failed to sync item ${item.id}:`, error);

        if (item.retries >= MAX_RETRIES) {
          await storage.removeSyncItem(item.id);
          failed++;
        } else {
          const queue = await storage.getSyncQueue();
          const updated = queue.map((q) =>
            q.id === item.id ? { ...q, retries: q.retries + 1 } : q
          );
          await storage.clearSyncQueue();
          for (const q of updated) {
            await storage.addToSyncQueue(q);
          }
        }
      }
    }

    return { success, failed };
  },

  async processItem(item: SyncQueueItem) {
    // Future: Process sync items when other collections are added
    console.log('Processing sync item:', item);
  },

  async getQueueCount(): Promise<number> {
    const queue = await storage.getSyncQueue();
    return queue.length;
  },

  generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },
};
