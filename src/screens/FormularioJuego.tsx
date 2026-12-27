import i18n from '../i18n';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { ActivityIndicator, Button, Chip, HelperText, SegmentedButtons, Text, TextInput } from 'react-native-paper';

import QRCode from 'react-native-qrcode-svg';
import Caratula from '../components/Caratula';
import { confirmarBorrado } from '../components/confirmarBorrado';
import { useLista } from '../hooks/useLista';
import { borrarCaratula } from '../services/caratulas';
import { pedirPlataformas } from '../services/consultas';
import { mensajeBD } from '../services/errorBD';
import { supabase } from '../services/supabase';
import { Estado, Juego, Plataforma } from '../types/types';

// Sin "juego" crea uno nuevo; con "juego" lo edita
export default function FormularioJuego({ juego }: { juego?: Juego }) {
  const plataformas = useLista<Plataforma>(pedirPlataformas);
  const [titulo, setTitulo] = useState(juego?.titulo ?? '');
  const [plataformaId, setPlataformaId] = useState(juego?.plataforma_id ?? '');
  const [estado, setEstado] = useState<Estado>(juego?.estado ?? 'pendiente');
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  async function guardar() {
    if (!titulo.trim() || !plataformaId) {
      return setError(i18n.t('Escribe un título y elige una plataforma.'));
    }
    setGuardando(true);
    const fila = { titulo: titulo.trim(), plataforma_id: plataformaId, estado };
    const respuesta = juego
      ? await supabase.from('juegos').update(fila).eq('id', juego.id)
      : await supabase.from('juegos').insert(fila);
    setGuardando(false);
    if (respuesta.error) setError(mensajeBD(respuesta.error));
    else router.back();
  }

  async function borrar(id: string) {
    const respuesta = await supabase.from('juegos').delete().eq('id', id);
    if (respuesta.error) return setError(mensajeBD(respuesta.error));
    await borrarCaratula(id);
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      {juego && <Caratula juego={juego} />}
      <TextInput mode="outlined" label={i18n.t('Título')} value={titulo} onChangeText={setTitulo} />

      <Text variant="titleMedium">{i18n.t('Plataforma')}</Text>
      {plataformas.cargando && <ActivityIndicator accessibilityLabel={i18n.t('Cargando plataformas')} />}
      {!plataformas.cargando && plataformas.datos.length === 0 && (
        <Text>{plataformas.error || i18n.t('Primero crea una en el menú, en Plataformas.')}</Text>
      )}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {plataformas.datos.map((p) => (
          <Chip key={p.id} selected={p.id === plataformaId} onPress={() => setPlataformaId(p.id)}>
            {p.nombre}
          </Chip>
        ))}
      </View>

      <SegmentedButtons
        value={estado}
        onValueChange={(valor) => setEstado(valor as Estado)}
        buttons={[
          { value: 'pendiente', label: i18n.t('Pendiente') },
          { value: 'jugando', label: i18n.t('Jugando') },
          { value: 'completado', label: i18n.t('Completado') },
        ]}
      />

      {error !== '' && <HelperText type="error">{error}</HelperText>}
      <Button mode="contained" onPress={guardar} loading={guardando} disabled={guardando}>
        {i18n.t('Guardar')}
      </Button>
      {juego && (
        <View
          style={{ alignSelf: 'center', padding: 12, backgroundColor: 'white' }}
          accessible
          accessibilityLabel={i18n.t('Código QR de {{titulo}}', { titulo: juego.titulo })}
        >
          <QRCode value={`lootshelf:${juego.id}`} size={160} />
        </View>
      )}
      {juego && (
        <Button icon="delete" onPress={() => confirmarBorrado(juego.titulo, () => borrar(juego.id))}>
          {i18n.t('Borrar juego')}
        </Button>
      )}
    </ScrollView>
  );
}
