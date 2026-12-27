import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

type Props = { titulo: string; mensaje: string; children?: ReactNode };

export default function EstadoVacio({ titulo, mensaje, children }: Props) {
  return (
    <View style={estilos.caja}>
      <Text variant="titleLarge" accessibilityRole="header">{titulo}</Text>
      <Text variant="bodyMedium">{mensaje}</Text>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { flex: 1, padding: 24, gap: 12, alignItems: 'center', justifyContent: 'center' },
});
