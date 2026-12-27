import { ColorValue } from 'react-native';
import { Icon } from 'react-native-paper';

// Devuelve la función que Expo Router usa para pintar un icono
export function icono(nombre: string) {
  return ({ color, size }: { color: ColorValue; size: number }) => (
    <Icon source={nombre} color={color as string} size={size} />
  );
}
