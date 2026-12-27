import i18n from '../i18n';
import { useEffect, useState } from 'react';
import { Button, HelperText, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { pedirHuella } from '../services/biometria';
import { supabase } from '../services/supabase';

export default function Bloqueo({ alDesbloquear }: { alDesbloquear: () => void }) {
  const tema = useTheme();
  const [error, setError] = useState('');

  async function desbloquear() {
    if (await pedirHuella()) alDesbloquear();
  }

  async function salir() {
    const { error: fallo } = await supabase.auth.signOut();
    if (fallo) setError(i18n.t('No se ha podido cerrar la sesión. Revisa tu conexión.'));
  }

  // Pide la huella nada más aparecer
  useEffect(() => {
    desbloquear();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, gap: 12, justifyContent: 'center', backgroundColor: tema.colors.background }}>
      <Text variant="headlineMedium" accessibilityRole="header">{i18n.t('LootShelf está bloqueada')}</Text>
      <Button mode="contained" icon="fingerprint" onPress={desbloquear}>{i18n.t('Desbloquear')}</Button>
      <Button onPress={salir}>{i18n.t('Cerrar sesión')}</Button>
      {error !== '' && <HelperText type="error">{error}</HelperText>}
    </SafeAreaView>
  );
}