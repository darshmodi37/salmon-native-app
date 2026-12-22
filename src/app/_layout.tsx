import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="[slug]"
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: Colors.headerBackground },
            headerTintColor: Colors.primary,
            headerTitleStyle: { color: Colors.text },
            headerBackTitle: 'Back',
            animation: 'slide_from_right',
          }}
        />
      </Stack>
    </>
  );
}
