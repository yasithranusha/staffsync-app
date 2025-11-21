import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Stack, SplashScreen } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { AuthProvider } from '@/context/AuthContext';
import { useOfflineSync } from '@/hooks/useOfflineSync';
import { View } from 'react-native';
import { Text } from '@/components/ui/text';
import { SafeAreaProvider } from 'react-native-safe-area-context';
export { ErrorBoundary } from 'expo-router';

// Keep splash screen visible while we load
SplashScreen.preventAutoHideAsync();

function SyncIndicator() {
  try {
    const { isOnline, syncing, queueCount } = useOfflineSync();

    if (!isOnline && queueCount > 0) {
      return (
        <View className="p-2 bg-yellow-500">
          <Text className="text-sm text-center text-white">
            Offline - {queueCount} item(s) pending sync
          </Text>
        </View>
      );
    }

    if (syncing) {
      return (
        <View className="p-2 bg-blue-500">
          <Text className="text-sm text-center text-white">Syncing...</Text>
        </View>
      );
    }

    return null;
  } catch (error) {
    console.error('SyncIndicator error:', error);
    return null;
  }
}

function RootLayoutNav() {
  return (
    <>
      <SyncIndicator />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    <SafeAreaProvider>
      <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
        <AuthProvider>
          <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
          <RootLayoutNav />
          <PortalHost />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
