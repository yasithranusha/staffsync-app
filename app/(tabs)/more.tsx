import { View, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';

export default function MoreScreen() {
  const { user, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      router.replace('/(auth)/welcome');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="gap-4 p-4">
        <Text className="text-2xl font-bold">Settings</Text>

        <View className="gap-4 p-4 mt-4 border rounded-lg border-border">
          <Text className="text-lg font-semibold">Account</Text>
          <View className="gap-2">
            <Text className="text-sm">
              <Text className="font-medium">Name:</Text> {user?.name}
            </Text>
            <Text className="text-sm">
              <Text className="font-medium">Email:</Text> {user?.email}
            </Text>
            <Text className="text-sm">
              <Text className="font-medium">Shop:</Text> {user?.shopName}
            </Text>
          </View>
        </View>

        <Button 
          variant="destructive" 
          onPress={handleLogout}
          className="mt-4"
        >
          <Text>Logout</Text>
        </Button>
      </View>
    </ScrollView>
  );
}