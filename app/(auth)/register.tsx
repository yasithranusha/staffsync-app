import { View, TextInput, ActivityIndicator, ScrollView } from 'react-native';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    shopName: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function updateField(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleRegister() {
    if (!formData.name || !formData.email || !formData.password || !formData.shopName) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register(formData);
      router.replace('/(tabs)');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="p-6">
        <View className="py-8">
          <Text className="mb-2 text-3xl font-bold">Create Account</Text>
          <Text className="mb-8 text-muted-foreground">Sign up to get started</Text>

          {error ? (
            <View className="p-3 mb-4 bg-red-100 rounded-lg">
              <Text className="text-red-800">{error}</Text>
            </View>
          ) : null}

          <View className="gap-4">
            <View>
              <Text className="mb-2 font-medium">Full Name *</Text>
              <TextInput
                className="px-4 py-3 border rounded-lg border-input bg-background"
                placeholder="John Doe"
                value={formData.name}
                onChangeText={(value) => updateField('name', value)}
                editable={!loading}
              />
            </View>

            <View>
              <Text className="mb-2 font-medium">Shop Name *</Text>
              <TextInput
                className="px-4 py-3 border rounded-lg border-input bg-background"
                placeholder="My Shop"
                value={formData.shopName}
                onChangeText={(value) => updateField('shopName', value)}
                editable={!loading}
              />
            </View>

            <View>
              <Text className="mb-2 font-medium">Email *</Text>
              <TextInput
                className="px-4 py-3 border rounded-lg border-input bg-background"
                placeholder="you@example.com"
                value={formData.email}
                onChangeText={(value) => updateField('email', value)}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!loading}
              />
            </View>

            <View>
              <Text className="mb-2 font-medium">Phone (Optional)</Text>
              <TextInput
                className="px-4 py-3 border rounded-lg border-input bg-background"
                placeholder="+1 234 567 8900"
                value={formData.phone}
                onChangeText={(value) => updateField('phone', value)}
                keyboardType="phone-pad"
                editable={!loading}
              />
            </View>

            <View>
              <Text className="mb-2 font-medium">Password *</Text>
              <TextInput
                className="px-4 py-3 border rounded-lg border-input bg-background"
                placeholder="••••••••"
                value={formData.password}
                onChangeText={(value) => updateField('password', value)}
                secureTextEntry
                editable={!loading}
              />
              <Text className="mt-1 text-xs text-muted-foreground">At least 8 characters</Text>
            </View>

            <Button className="mt-4" onPress={handleRegister} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text>Create Account</Text>}
            </Button>

            <View className="flex-row justify-center mt-4">
              <Text className="text-muted-foreground">Already have an account? </Text>
              <Link href="/(auth)/login">
                <Text className="font-semibold text-primary">Login</Text>
              </Link>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
