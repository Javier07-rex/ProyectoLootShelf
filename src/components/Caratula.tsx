import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Image, View } from 'react-native';
import { ActivityIndicator, Button, HelperText } from 'react-native-paper';

import i18n from '../i18n';
import { subirCaratula, urlCaratula } from '../services/caratulas';
import { Juego } from '../types/types';

// Las mismas opciones para la cámara y la galería
const opciones: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [3, 4],
  quality: 0.5,
};

export default function Caratula({ juego }: { juego: Juego }) {
  const [uri, setUri] = useState<string>();
  const [error, setError] = useState('');
  const [subiendo, setSubiendo] = useState(false);

  useEffect(() => {
    if (juego.caratula_path) urlCaratula(juego.caratula_path).then(setUri);
  }, [juego.caratula_path]);

  async function cambiarFoto(origen: 'camara' | 'galeria') {
    setError('');
    try {
      // La galería no necesita permiso: el usuario elige qué foto entrega
      if (origen === 'camara') {
        const permiso = await ImagePicker.requestCameraPermissionsAsync();
        if (!permiso.granted) return setError(i18n.t('Sin permiso de cámara. Actívalo en los ajustes.'));
      }
      const foto =
        origen === 'camara'
          ? await ImagePicker.launchCameraAsync(opciones)
          : await ImagePicker.launchImageLibraryAsync(opciones);
      if (foto.canceled) return;

      setSubiendo(true);
      const { uri: nueva, mimeType } = foto.assets[0];
      await subirCaratula(juego.id, nueva, mimeType);
      setUri(nueva);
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
      {subiendo && <ActivityIndicator accessibilityLabel={i18n.t('Cargando')} />}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
        <Button mode="outlined" icon="camera" onPress={() => cambiarFoto('camara')} disabled={subiendo}>
          {i18n.t('Hacer foto')}
        </Button>
        <Button mode="outlined" icon="image" onPress={() => cambiarFoto('galeria')} disabled={subiendo}>
          {i18n.t('Galería')}
        </Button>
      </View>
      {error !== '' && <HelperText type="error">{error}</HelperText>}
    </View>
  );
}
