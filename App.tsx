import 'react-native-gesture-handler';
import React, { useCallback, useEffect } from 'react';
import { I18nManager, Text, TextInput } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { AppProvider } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

// ── Force RTL globally ──────────────────────────────────────────────────────
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

// ── Keep splash visible while fonts load ────────────────────────────────────
SplashScreen.preventAutoHideAsync();

// ── Global defaults: Cairo font + RTL on every <Text> / <TextInput> ────────
// NOTE: We use textAlign:'auto' (NOT 'right') because with I18nManager.forceRTL(true)
// the values 'left'/'right' are semantically flipped — 'right' becomes the visual LEFT.
// 'auto' follows the text's natural writing direction: Arabic → RTL → aligns to the RIGHT. ✓
const applyDefaultFont = () => {
  if (!(Text as any).defaultProps) (Text as any).defaultProps = {};
  (Text as any).defaultProps.style = {
    fontFamily: 'Cairo-Regular',
    textAlign: 'auto' as any,
    writingDirection: 'rtl' as any,
  };

  if (!(TextInput as any).defaultProps) (TextInput as any).defaultProps = {};
  (TextInput as any).defaultProps.style = {
    fontFamily: 'Cairo-Regular',
    textAlign: 'auto' as any,
    writingDirection: 'rtl' as any,
  };
};

export default function App() {
  const [fontsLoaded] = useFonts({
    'Cairo-ExtraLight': require('./assets/font/Cairo/Cairo-ExtraLight.ttf'),
    'Cairo-Light': require('./assets/font/Cairo/Cairo-Light.ttf'),
    'Cairo-Regular': require('./assets/font/Cairo/Cairo-Regular.ttf'),
    'Cairo-Medium': require('./assets/font/Cairo/Cairo-Medium.ttf'),
    'Cairo-SemiBold': require('./assets/font/Cairo/Cairo-SemiBold.ttf'),
    'Cairo-Bold': require('./assets/font/Cairo/Cairo-Bold.ttf'),
    'Cairo-ExtraBold': require('./assets/font/Cairo/Cairo-ExtraBold.ttf'),
    'Cairo-Black': require('./assets/font/Cairo/Cairo-Black.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      applyDefaultFont();
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <AppNavigator />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
