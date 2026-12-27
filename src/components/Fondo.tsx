import { ReactNode } from 'react';
import { ImageBackground, View } from 'react-native';
import { useTheme } from 'react-native-paper';

import { useEstilo } from '../store/useEstilo';

export default function Fondo({ children }: { children: ReactNode }) {
  const tema = useTheme();
  const fondo = useEstilo((e) => e.fondo);

  if (!fondo) return <View style={{ flex: 1, backgroundColor: tema.colors.background }}>{children}</View>;
  return (
    <ImageBackground source={{ uri: fondo }} style={{ flex: 1 }}>
      {/* Velo para que el texto se siga leyendo */}
      <View style={{ flex: 1, backgroundColor: tema.dark ? '#00000099' : '#FFFFFF80' }}>{children}</View>
    </ImageBackground>
  );
}
