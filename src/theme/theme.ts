import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

// Copiamos el tema de Paper y cambiamos solo los colores que queremos
export const temaClaro = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1F5C57',
    onPrimary: '#FFFFFF', // texto encima del color principal
  },
};

export const temaOscuro = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#8FD6CC',
    onPrimary: '#003732',
  },
};
