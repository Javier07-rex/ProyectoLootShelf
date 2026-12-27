import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';

// Vienen del archivo .env
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const clave = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !clave) {
  throw new Error('Faltan las variables de Supabase en el archivo .env');
}

export const supabase = createClient(url, clave, {
  auth: {
    storage: AsyncStorage, // aquí se guarda la sesión en el móvil
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // solo sirve en web
  },
});

// Renueva la sesión solo mientras la app está en pantalla
AppState.addEventListener('change', (estado) => {
  if (estado === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});
