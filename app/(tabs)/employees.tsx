import { View } from 'react-native';
import { Text } from '@/components/ui/text';

export default function EmployeesScreen() {
  return (
    <View className="flex-1 p-4 bg-background">
      <Text className="text-2xl font-bold">Employees</Text>
    </View>
  );
}