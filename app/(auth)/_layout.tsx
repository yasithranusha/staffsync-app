import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="welcome"
        options={{
          title: '',
        }}
      />
      <Stack.Screen
        name="login"
        options={{
          title: '',
        }}
      />
      <Stack.Screen
        name="register"
        options={{
          title: '',
        }}
      />
    </Stack>
  );
}
