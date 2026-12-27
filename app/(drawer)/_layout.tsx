import i18n from '../../src/i18n';
import { Drawer } from 'expo-router/drawer';

import { icono } from '../../src/components/icono';

export default function MenuLateral() {
  return (
    <Drawer>
      <Drawer.Screen name="(tabs)" options={{ title: i18n.t('Mi estantería'), drawerIcon: icono('bookshelf') }} />
      <Drawer.Screen name="plataformas" options={{ title: i18n.t('Plataformas'), drawerIcon: icono('controller-classic') }} />
      <Drawer.Screen name="ajustes" options={{ title: i18n.t('Ajustes'), drawerIcon: icono('cog') }} />
    </Drawer>
  );
}
