import i18n from '../src/i18n';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { ActivityIndicator, Button, HelperText, TextInput } from 'react-native-paper';

import { confirmarBorrado } from '../src/components/confirmarBorrado';
import EstadoVacio from '../src/components/EstadoVacio';
import SelectorJuego from '../src/components/SelectorJuego';
import { useFila } from '../src/hooks/useFila';
import { mensajeBD } from '../src/services/errorBD';
import { supabase } from '../src/services/supabase';
import { Partida } from '../src/types/types';

export default function PantallaPartida() {
  const { id } = useLocalSearchParams<{ id?: string }>(); // sin id = nueva
  const { fila, cargando, error } = useFila<Partida>('partidas', id);

  if (cargando) return <ActivityIndicator style={{ flex: 1 }} accessibilityLabel={i18n.t('Cargando')} />;
  if (id && !fila) return <EstadoVacio titulo={i18n.t('No encontrada')} mensaje={error || i18n.t('Puede que se haya borrado.')} />;
  return <Formulario partida={fila} />;
}

function Formulario({ partida }: { partida?: Partida }) {
  const [juegoId, setJuegoId] = useState(partida?.juego_id ?? '');
  const [minutos, setMinutos] = useState(partida ? String(partida.minutos) : '');
  const [notas, setNotas] = useState(partida?.notas ?? '');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  async function guardar() {
    const numero = Number(minutos);
    if (!juegoId || !Number.isInteger(numero) || numero <= 0) {
      return setError(i18n.t('Elige un juego y escribe los minutos (mayor que 0).'));
    }
    setGuardando(true);
    const datos = { juego_id: juegoId, minutos: numero, notas: notas.trim() };
    const respuesta = partida
      ? await supabase.from('partidas').update(datos).eq('id', partida.id)
      : await supabase.from('partidas').insert(datos);
    setGuardando(false);
    if (respuesta.error) setError(mensajeBD(respuesta.error));
    else router.back();
  }

  async function borrar(id: string) {
    const respuesta = await supabase.from('partidas').delete().eq('id', id);
    if (respuesta.error) setError(mensajeBD(respuesta.error));
    else router.back();
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      <SelectorJuego valor={juegoId} cambiar={setJuegoId} />
      <TextInput mode="outlined" label={i18n.t('Minutos')} value={minutos} onChangeText={setMinutos} keyboardType="number-pad" />
      <TextInput mode="outlined" label={i18n.t('Notas (opcional)')} value={notas} onChangeText={setNotas} multiline />
      {error !== '' && <HelperText type="error">{error}</HelperText>}
      <Button mode="contained" onPress={guardar} loading={guardando} disabled={guardando}>
        {i18n.t('Guardar')}
      </Button>
      {partida && (
        <Button icon="delete" onPress={() => confirmarBorrado(i18n.t('esta partida'), () => borrar(partida.id))}>
          {i18n.t('Borrar partida')}
        </Button>
      )}
    </ScrollView>
  );
}
