import { useEffect, useState } from 'react';
import { useNetworkStatus } from './useNetworkStatus';
import { syncQueue } from '@/lib/syncQueue';

export function useOfflineSync() {
  const { isOnline } = useNetworkStatus();
  const [syncing, setSyncing] = useState(false);
  const [queueCount, setQueueCount] = useState(0);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);

  useEffect(() => {
    updateQueueCount();
  }, []);

  useEffect(() => {
    if (isOnline && !syncing) {
      syncOfflineData();
    }
  }, [isOnline]);

  async function updateQueueCount() {
    const count = await syncQueue.getQueueCount();
    setQueueCount(count);
  }

  async function syncOfflineData() {
    if (syncing) return;

    const count = await syncQueue.getQueueCount();
    if (count === 0) return;

    setSyncing(true);
    try {
      const result = await syncQueue.processQueue();
      console.log('Sync completed:', result);
      setLastSyncTime(new Date());
      await updateQueueCount();
    } catch (error) {
      console.error('Sync error:', error);
    } finally {
      setSyncing(false);
    }
  }

  async function addToQueue(type: 'attendance' | 'employee', data: any) {
    if (type === 'attendance') {
      await syncQueue.addAttendance(data);
    } else if (type === 'employee') {
      await syncQueue.addEmployee(data);
    }
    await updateQueueCount();
  }

  return {
    isOnline,
    syncing,
    queueCount,
    lastSyncTime,
    syncNow: syncOfflineData,
    addToQueue,
  };
}