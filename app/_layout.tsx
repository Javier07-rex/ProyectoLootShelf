import i18n from '../src/i18n';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useTranslation } from 'react-i18next';
import Bloqueo from '../src/components/Bloqueo';
import PantallaCarga from '../src/components/PantallaCarga';
import { biometriaActivada } from '../src/services/biometria';
import { supabase } from '../src/services/supabase';
import { useSesion } from '../src/store/useSesion';
import { useEstilo } from '../src/store/useEstilo';
import { crearTema } from '../src/theme/theme';

export default function RootLayout() {
  const oscuro = useColorScheme() === 'dark';
  const color = useEstilo((e) => e.color);
  const tema = crearTema(color, oscuro);
  const { sesion, cargando, setSesion } = useSesion();
  const [bloqueada, setBloqueada] = useState<boolean | null>(null); // null = aún no lo sé
  const [pausaHecha, setPausaHecha] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const temporizador = setTimeout(() => setPausaHecha(true), 1200);
    return () => clearTimeout(temporizador);
  }, []);

  useEffect(() => {
    // Solo al arrancar: ¿hay sesión guardada y huella activada?
    Promise.all([supabase.auth.getSession(), biometriaActivada()])
      .then(([{ data }, activa]) => setBloqueada(data.session !== null && activa))
      .catch(() => setBloqueada(false));
  }, []);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((evento, nueva) => {
      if (evento === 'SIGNED_OUT') setBloqueada(false);
      setSesion(nueva);
    });
    return () => data.subscription.unsubscribe();
  }, [setSesion]);

  const base = oscuro ? DarkTheme : DefaultTheme;
  const temaNavegacion = {
    ...base,
    colors: {
      ...base.colors,
      primary: tema.colors.primary,
      background: tema.colors.background,
      card: tema.colors.surface,
      text: tema.colors.onSurface,
      border: tema.colors.outlineVariant,
    },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider theme={tema}>
          <ThemeProvider key={i18n.language} value={temaNavegacion}>
            {!pausaHecha || cargando || bloqueada === null ? (
              <PantallaCarga />
            ) : bloqueada && sesion ? (
              <Bloqueo alDesbloquear={() => setBloqueada(false)} />
            ) : (
              <Stack>
                <Stack.Protected guard={sesion !== null}>
                  <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
                  <Stack.Screen name="juego/[id]" options={{ title: t('Ficha') }} />
                  <Stack.Screen name="juego/nuevo" options={{ title: t('Nuevo juego'), presentation: 'modal' }} />
                  <Stack.Screen name="escanear" options={{ title: t('Escanear QR') }} />
                  <Stack.Screen name="partida" options={{ title: t('Partida'), presentation: 'modal' }} />
                  <Stack.Screen name="prestamo" options={{ title: t('Préstamo'), presentation: 'modal' }} />
                </Stack.Protected>
                <Stack.Protected guard={sesion === null}>
                  <Stack.Screen name="login" options={{ headerShown: false }} />
                  <Stack.Screen name="registro" options={{ headerShown: false }} />
                </Stack.Protected>
              </Stack>
            )}
            <StatusBar style="auto" />
          </ThemeProvider>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}