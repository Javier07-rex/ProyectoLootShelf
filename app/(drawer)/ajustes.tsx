import i18n from '../../src/i18n';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { Button, HelperText, SegmentedButtons, Switch, Text, useTheme } from 'react-native-paper';

import Fondo from '../../src/components/Fondo';
import Personalizar from '../../src/components/Personalizar';
import { cambiarIdioma } from '../../src/i18n';
import { biometriaActivada, guardarBiometria, hayBiometria, pedirHuella } from '../../src/services/biometria';
import { supabase } from '../../src/services/supabase';
import { useSesion } from '../../src/store/useSesion';

export default function Ajustes() {
  const { t, i18n } = useTranslation();
  const sesion = useSesion((estado) => estado.sesion);
  const [huella, setHuella] = useState(false);
  const tema = useTheme();
  const [error, setError] = useState('');

  useEffect(() => {
    biometriaActivada().then(setHuella);
  }, []);

  async function cambiarHuella(activar: boolean) {
    setError('');
    if (activar) {
      if (!(await hayBiometria())) return setError(i18n.t('No hay ninguna huella registrada en el móvil.'));
      if (!(await pedirHuella())) return; // se ha cancelado
    }
    await guardarBiometria(activar);
    setHuella(activar);
  }

  async function cerrarSesion() {
    setError('');
    const { error: fallo } = await supabase.auth.signOut();
    if (fallo) setError(i18n.t('No se ha podido cerrar la sesión. Revisa tu conexión.'));
  }

  return (
    <Fondo>
    <ScrollView contentContainerStyle={{ margin: 12, padding: 16, gap: 12, borderRadius: 16, backgroundColor: tema.colors.surface }}>
      <Text variant="bodyLarge">{t('Sesión iniciada como {{email}}', { email: sesion?.user.email })}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text variant="bodyLarge">{t('Desbloquear con huella')}</Text>
        <Switch value={huella} onValueChange={cambiarHuella} accessibilityLabel={t('Desbloquear con huella')} />
      </View>
      <Personalizar />
      <Text variant="bodyLarge">{t('Idioma')}</Text>
      <SegmentedButtons
        value={i18n.language}
        onValueChange={cambiarIdioma}
        buttons={[{ value: 'es', label: 'Español' }, { value: 'en', label: 'English' }]}
      />
      {error !== '' && <HelperText type="error">{t(error)}</HelperText>}
      <Button mode="outlined" icon="logout" onPress={cerrarSesion}>
        {t('Cerrar sesión')}
      </Button>
    </ScrollView>
    </Fondo>
  );
}