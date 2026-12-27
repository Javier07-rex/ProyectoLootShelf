import i18n from '../i18n';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

type Pedir = () => PromiseLike<{ data: unknown[] | null; error: unknown }>;

// Carga una lista y controla la carga y los errores
export function useLista<T>(pedir: Pedir) {
  const [datos, setDatos] = useState<T[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const recargar = useCallback(async () => {
    setCargando(true);
    const respuesta = await pedir();
    setError(respuesta.error ? i18n.t('No se han podido cargar los datos. Revisa tu conexión.') : '');
    if (respuesta.data) setDatos(respuesta.data as T[]);
    setCargando(false);
  }, [pedir]);

  // Vuelve a cargar cada vez que la pantalla se ve de nuevo
  useFocusEffect(
    useCallback(() => {
      recargar();
    }, [recargar])
  );

  return { datos, cargando, error, recargar };
}
