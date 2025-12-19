import { Stack } from 'expo-router';
import ProtectedRoute from '../components/ProtectedRoute';

export default function RootLayout() {
  return (
    <ProtectedRoute>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(notes)" />
      </Stack>
    </ProtectedRoute>
  );
}