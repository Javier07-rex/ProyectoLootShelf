import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { NombreColor } from '../theme/theme';

type Estilo = {
  color: NombreColor;
  fondo: string | null; // ruta de la imagen elegida
  setColor: (color: NombreColor) => void;
  setFondo: (fondo: string | null) => void;
};

// persist guarda el estado en AsyncStorage y lo recupera al abrir la app
export const useEstilo = create<Estilo>()(
  persist(
    (set) => ({
      color: 'Bosque',
      fondo: null,
      setColor: (color) => set({ color }),
      setFondo: (fondo) => set({ fondo }),
    }),
    { name: 'estilo', storage: createJSONStorage(() => AsyncStorage) }
  )
);
