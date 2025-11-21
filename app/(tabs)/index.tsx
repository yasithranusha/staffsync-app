import { View, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardScreen() {
  const { user } = useAuth();

  return (
    <ScrollView className="flex-1 bg-background">
      <View className="gap-4 p-4">
        <Text className="text-3xl font-bold">Dashboard</Text>
        <Text className="text-muted-foreground">
          Welcome back, {user?.name}!
        </Text>

        <Card>
          <CardHeader>
            <CardTitle>Shop Information</CardTitle>
          </CardHeader>
          <CardContent>
            <View className="gap-2">
              <Text className="text-sm">
                <Text className="font-semibold">Shop:</Text> {user?.shopName}
              </Text>
              <Text className="text-sm">
                <Text className="font-semibold">Email:</Text> {user?.email}
              </Text>
              {user?.phone && (
                <Text className="text-sm">
                  <Text className="font-semibold">Phone:</Text> {user.phone}
                </Text>
              )}
            </View>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <Text className="text-muted-foreground">
              Employee and attendance stats coming soon...
            </Text>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
}