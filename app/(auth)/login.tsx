import { View, TextInput, ActivityIndicator } from 'react-native';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await login({ email, password });
      router.replace('/(tabs)');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 p-6 bg-background">
      <View className="justify-center flex-1">
        <Text className="mb-2 text-3xl font-bold">Welcome Back</Text>
        <Text className="mb-8 text-muted-foreground">Sign in to continue</Text>

        {error ? (
          <View className="p-3 mb-4 bg-red-100 rounded-lg">
            <Text className="text-red-800">{error}</Text>
          </View>
        ) : null}

        <View className="gap-4">
          <View>
            <Text className="mb-2 font-medium">Email</Text>
            <TextInput
              className="px-4 py-3 border rounded-lg border-input bg-background"
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              editable={!loading}
            />
          </View>

          <View>
            <Text className="mb-2 font-medium">Password</Text>
            <TextInput
              className="px-4 py-3 border rounded-lg border-input bg-background"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
            />
          </View>

          <Button className="mt-4" onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text>Login</Text>}
          </Button>

          <View className="flex-row justify-center mt-4">
            <Text className="text-muted-foreground">Don't have an account? </Text>
            <Link href="/(auth)/register">
              <Text className="font-semibold text-primary">Sign up</Text>
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}
