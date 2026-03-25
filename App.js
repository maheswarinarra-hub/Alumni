import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StatusBar } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import { ThemeProvider } from './src/context/ThemeContext';
import { initDatabase, seedDatabase } from './src/database/database';
import AppNavigator from './src/navigation/AppNavigator';
import { useTheme } from "./src/context/ThemeContext";

function AppContent() {
  const { COLORS } = useTheme();
  const [dbReady, setDbReady] = useState(false);

  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase();
        await seedDatabase();
        setDbReady(true);
      } catch (error) {
        console.error('Database init error:', error);
        setDbReady(true);
      }
    };
    setup();
  }, []);

  if (!dbReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle={COLORS.background === "#121212" ? "light-content" : "dark-content"} backgroundColor={COLORS.background} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </>
  );
}

