import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { Link } from 'expo-router';
import { View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View className="items-center justify-center flex-1 gap-6 p-6 bg-background">
      <Text className="text-4xl font-bold">StaffSync</Text>
      <Text className="text-center text-muted-foreground">
        Employee Time Tracker for Small Businesses
      </Text>

      <View className="w-full gap-4 mt-8">
        <Link href="/(auth)/login" asChild>
          <Button className="w-full">
            <Text>Login</Text>
          </Button>
        </Link>

        <Link href="/(auth)/register" asChild>
          <Button variant="outline" className="w-full">
            <Text>Create Account</Text>
          </Button>
        </Link>
      </View>
    </View>
  );
}
