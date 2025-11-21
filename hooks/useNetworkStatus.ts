import { useState, useEffect } from 'react';
import * as Network from 'expo-network';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [networkType, setNetworkType] = useState<string | null>(null);

  useEffect(() => {
    checkNetwork();
    const interval = setInterval(checkNetwork, 10000);
    return () => clearInterval(interval);
  }, []);

  async function checkNetwork() {
    try {
      const networkState = await Network.getNetworkStateAsync();
      setIsOnline(networkState.isConnected ?? false);
      setNetworkType(networkState.type ?? null);
    } catch (error) {
      console.error('Network check error:', error);
      setIsOnline(false);
    }
  }

  return { isOnline, networkType, checkNetwork };
}
