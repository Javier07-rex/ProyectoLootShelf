import i18n from '../../../src/i18n';
import { Tabs } from 'expo-router/js-tabs';

import { icono } from '../../../src/components/icono';

export default function Pestanas() {
  return (
    // Sin cabecera propia: ya la pone el menú lateral
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: i18n.t('Juegos'), tabBarIcon: icono('gamepad-variant') }} />
      <Tabs.Screen name="partidas" options={{ title: i18n.t('Partidas'), tabBarIcon: icono('timer-outline') }} />
      <Tabs.Screen name="prestamos" options={{ title: i18n.t('Préstamos'), tabBarIcon: icono('swap-horizontal') }} />
    </Tabs>
  );
}
