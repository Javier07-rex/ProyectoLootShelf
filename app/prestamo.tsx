import i18n from '../src/i18n';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { ActivityIndicator, Button, HelperText, Switch, Text, TextInput } from 'react-native-paper';

import { confirmarBorrado } from '../src/components/confirmarBorrado';
import EstadoVacio from '../src/components/EstadoVacio';
import SelectorJuego from '../src/components/SelectorJuego';
import { useFila } from '../src/hooks/useFila';
import { mensajeBD } from '../src/services/errorBD';
import { supabase } from '../src/services/supabase';
import { Prestamo } from '../src/types/types';

// Fecha de hoy del móvil en formato AAAA-MM-DD
function hoy() {
  const f = new Date();
  const mes = String(f.getMonth() + 1).padStart(2, '0');
  const dia = String(f.getDate()).padStart(2, '0');
  return `${f.getFullYear()}-${mes}-${dia}`;
}

export default function PantallaPrestamo() {
  const { id } = useLocalSearchParams<{ id?: string }>(); // sin id = nuevo
  const { fila, cargando, error } = useFila<Prestamo>('prestamos', id);

  if (cargando) return <ActivityIndicator style={{ flex: 1 }} accessibilityLabel={i18n.t('Cargando')} />;
  if (id && !fila) return <EstadoVacio titulo={i18n.t('No encontrado')} mensaje={error || i18n.t('Puede que se haya borrado.')} />;
  return <Formulario prestamo={fila} />;
}

function Formulario({ prestamo }: { prestamo?: Prestamo }) {
  const [juegoId, setJuegoId] = useState(prestamo?.juego_id ?? '');
  const [persona, setPersona] = useState(prestamo?.persona ?? '');
  const [devuelto, setDevuelto] = useState(Boolean(prestamo?.fecha_devolucion));
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  async function guardar() {
    if (!juegoId || !persona.trim()) return setError(i18n.t('Elige un juego y escribe a quién se lo dejas.'));
    setGuardando(true);
    const datos = {
      juego_id: juegoId,
      persona: persona.trim(),
      fecha_devolucion: devuelto ? (prestamo?.fecha_devolucion ?? hoy()) : null,
    };
    const respuesta = prestamo
      ? await supabase.from('prestamos').update(datos).eq('id', prestamo.id)
      : await supabase.from('prestamos').insert(datos);
    setGuardando(false);
    if (!respuesta.error) return router.back();
    // 23505: lo bloquea el índice "un préstamo activo por juego"
    setError(respuesta.error.code === '23505' ? i18n.t('Ese juego ya está prestado.') : mensajeBD(respuesta.error));
  }

  async function borrar(id: string) {
    const respuesta = await supabase.from('prestamos').delete().eq('id', id);
    if (respuesta.error) setError(mensajeBD(respuesta.error));
    else router.back();
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      <SelectorJuego valor={juegoId} cambiar={setJuegoId} />
      <TextInput mode="outlined" label={i18n.t('¿A quién?')} value={persona} onChangeText={setPersona} />
      {prestamo && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text variant="bodyLarge">{i18n.t('Devuelto')}</Text>
          <Switch value={devuelto} onValueChange={setDevuelto} accessibilityLabel={i18n.t('Devuelto')} />
        </View>
      )}
      {error !== '' && <HelperText type="error">{error}</HelperText>}
      <Button mode="contained" onPress={guardar} loading={guardando} disabled={guardando}>
        {i18n.t('Guardar')}
      </Button>
      {prestamo && (
        <Button icon="delete" onPress={() => confirmarBorrado(i18n.t('este préstamo'), () => borrar(prestamo.id))}>
          {i18n.t('Borrar préstamo')}
        </Button>
      )}
    </ScrollView>
  );
}
