import { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

type EstadoSesion = {
  sesion: Session | null;
  cargando: boolean; // true hasta saber si había una sesión guardada
  setSesion: (sesion: Session | null) => void;
};

export const useSesion = create<EstadoSesion>((set) => ({
  sesion: null,
  cargando: true,
  setSesion: (sesion) => set({ sesion, cargando: false }),
}));
