import i18n from '../i18n';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { Button, HelperText } from 'react-native-paper';

import { subirCaratula, urlCaratula } from '../services/caratulas';
import { Juego } from '../types/types';

export default function Caratula({ juego }: { juego: Juego }) {
  const [uri, setUri] = useState<string>();
  const [error, setError] = useState('');
  const [subiendo, setSubiendo] = useState(false);

  useEffect(() => {
    if (juego.caratula_path) urlCaratula(juego.caratula_path).then(setUri);
  }, [juego.caratula_path]);

  async function hacerFoto() {
    setError('');
    try {
      const permiso = await ImagePicker.requestCameraPermissionsAsync();
      if (!permiso.granted) return setError(i18n.t('Sin permiso de cámara. Actívalo en los ajustes.'));

      const foto = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.5,
      });
      if (foto.canceled) return;

      setSubiendo(true);
      await subirCaratula(juego.id, foto.assets[0].uri);
      setUri(foto.assets[0].uri);
    } catch {
      setError(i18n.t('No se ha podido guardar la foto. Revisa tu conexión.'));
    } finally {
      setSubiendo(false);
    }
  }

  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      {uri && (
        <Image
          source={{ uri }}
          style={{ width: 150, height: 200, borderRadius: 8 }}
          accessible
          accessibilityLabel={i18n.t('Carátula de {{titulo}}', { titulo: juego.titulo })}
        />
      )}
      <Button mode="outlined" icon="camera" onPress={hacerFoto} loading={subiendo} disabled={subiendo}>
        {uri ? i18n.t('Cambiar foto') : i18n.t('Hacer foto')}
      </Button>
      {error !== '' && <HelperText type="error">{error}</HelperText>}
    </View>
  );
}