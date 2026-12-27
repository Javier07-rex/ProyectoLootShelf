import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button, HelperText, Text, useTheme } from 'react-native-paper';

import i18n from '../i18n';
import { useEstilo } from '../store/useEstilo';
import { colores, NombreColor } from '../theme/theme';

export default function Personalizar() {
  const tema = useTheme();
  const { color, fondo, setColor, setFondo } = useEstilo();
  const [error, setError] = useState('');

  async function elegirFondo() {
    setError('');
    try {
      const foto = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
      if (foto.canceled) return;
      // Copiamos la imagen: la de la galería es temporal y podría borrarse
      const copia = new File(Paths.document, `fondo-${Date.now()}.jpg`);
      await new File(foto.assets[0].uri).copy(copia);
      setFondo(copia.uri);
    } catch {
      setError(i18n.t('No se ha podido usar esa imagen.'));
    }
  }

  return (
    <View style={{ gap: 12 }}>
      <Text variant="titleMedium">{i18n.t('Color de la app')}</Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {(Object.keys(colores) as NombreColor[]).map((nombre) => (
          <Pressable
            key={nombre}
            onPress={() => setColor(nombre)}
            accessibilityRole="radio"
            accessibilityState={{ checked: nombre === color }}
            accessibilityLabel={i18n.t(nombre)}
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: colores[nombre][0],
              borderWidth: nombre === color ? 4 : 0,
              borderColor: tema.colors.onSurface,
            }}
          />
        ))}
      </View>
      <Button mode="contained" icon="image" onPress={elegirFondo}>
        {i18n.t('Elegir fondo')}
      </Button>
      {fondo && <Button onPress={() => setFondo(null)}>{i18n.t('Quitar fondo')}</Button>}
      {error !== '' && <HelperText type="error">{error}</HelperText>}
    </View>
  );
}
