// app/_layout.tsx

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

// ✅ Importe o seu ThemeProvider customizado
import { ThemeProvider } from '../src/context/ThemeContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    // ✅ Use o seu ThemeProvider para envolver a aplicação
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="compare" options={{ headerShown: false, presentation: 'modal' }} />
        {/* Você pode adicionar outras telas aqui */}
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}