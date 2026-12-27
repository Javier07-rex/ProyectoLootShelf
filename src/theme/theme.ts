import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

// [color para modo claro, color para modo oscuro]
export const colores = {
  Bosque: ['#1F5C57', '#8FD6CC'],
  Violeta: ['#5B3FA8', '#CBB8FF'],
  Coral: ['#A8432A', '#FFB4A1'],
  Azul: ['#1D5A9E', '#A5C8FF'],
};

export type NombreColor = keyof typeof colores;

export function crearTema(nombre: NombreColor, oscuro: boolean) {
  const base = oscuro ? MD3DarkTheme : MD3LightTheme;
  const principal = colores[nombre][oscuro ? 1 : 0];
  const encima = oscuro ? '#111111' : '#FFFFFF';
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: principal,
      onPrimary: encima,
      primaryContainer: principal, // botones flotantes
      onPrimaryContainer: encima,
      secondaryContainer: `${principal}40`, // seleccionados (40 = transparente)
      onSecondaryContainer: base.colors.onSurface,
    },
  };
}
