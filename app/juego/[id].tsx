import i18n from '../../src/i18n';
import { useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { ActivityIndicator } from 'react-native-paper';

import EstadoVacio from '../../src/components/EstadoVacio';
import { useLista } from '../../src/hooks/useLista';
import FormularioJuego from '../../src/screens/FormularioJuego';
import { supabase } from '../../src/services/supabase';
import { Juego } from '../../src/types/types';

export default function FichaJuego() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pedirJuego = useCallback(() => supabase.from('juegos').select('*').eq('id', id), [id]);
  const { datos, cargando, error } = useLista<Juego>(pedirJuego);

  if (cargando) return <ActivityIndicator style={{ flex: 1 }} accessibilityLabel={i18n.t('Cargando')} />;
  if (error) return <EstadoVacio titulo={i18n.t('Algo ha fallado')} mensaje={error} />;
  if (!datos[0]) return <EstadoVacio titulo={i18n.t('Juego no encontrado')} mensaje={i18n.t('Puede que se haya borrado.')} />;
  return <FormularioJuego juego={datos[0]} />;
}
