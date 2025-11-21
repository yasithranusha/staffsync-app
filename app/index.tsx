import { useAuth } from '@/context/AuthContext';
import { SplashScreen, useRouter, useSegments } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useEffect } from 'react';

export default function Index() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;
    SplashScreen.hideAsync();

    const inAuthGroup = segments[0] === '(auth)';

    if (user && inAuthGroup) {
      // User is signed in but in auth screens
      router.replace('/(tabs)');
    } else if (!user && !inAuthGroup) {
      // User is not signed in but outside auth screens
      router.replace('/(auth)/welcome');
    }
  }, [user, loading, segments]);

  // Show loading screen while checking auth
  return (
    <View className="items-center justify-center flex-1 bg-background">
      <ActivityIndicator size="large" />
    </View>
  );
}