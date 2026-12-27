import { useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { Button, HelperText, Icon, IconButton, Text, TextInput, useTheme } from 'react-native-paper';
import Animated, { FadeInRight } from 'react-native-reanimated';

import { confirmarBorrado } from '../../src/components/confirmarBorrado';
import EstadoVacio from '../../src/components/EstadoVacio';
import Fondo from '../../src/components/Fondo';
import { useLista } from '../../src/hooks/useLista';
import i18n from '../../src/i18n';
import { pedirJuegos, pedirPlataformas } from '../../src/services/consultas';
import { mensajeBD } from '../../src/services/errorBD';
import { supabase } from '../../src/services/supabase';
import { Juego, Plataforma } from '../../src/types/types';

// Cada pareja: texto que se busca en el nombre e icono que le toca
const iconos: [RegExp, string][] = [
  [/playstation|\bps\d?\b/i, 'sony-playstation'],
  [/xbox/i, 'microsoft-xbox'],
  [/nintendo|switch|wii/i, 'nintendo-switch'],
  [/steam/i, 'steam'],
  [/\bpc\b|windows/i, 'monitor'],
  [/apple|app ?store|iphone/i, 'apple'],
  [/android|google|play ?store/i, 'google-play'],
];

const iconoDe = (nombre: string) => iconos.find(([patron]) => patron.test(nombre))?.[1] ?? 'controller-classic';

export default function Plataformas() {
  const { datos, cargando, error, recargar } = useLista<Plataforma>(pedirPlataformas);
  const juegos = useLista<Juego>(pedirJuegos); // para contarlos
  const [nombre, setNombre] = useState('');
  const [editando, setEditando] = useState<string | null>(null); // id que se edita
  const [fallo, setFallo] = useState('');
  const [guardando, setGuardando] = useState(false);
  const tema = useTheme();

  function limpiar() {
    setNombre('');
    setEditando(null);
    setFallo('');
  }

  // Se llama después de crear, editar o borrar
  function terminar(errorBD: { code?: string } | null) {
    setGuardando(false);
    if (errorBD) return setFallo(mensajeBD(errorBD));
    limpiar();
    recargar();
  }

  async function guardar() {
    if (!nombre.trim()) return setFallo(i18n.t('Escribe un nombre.'));
    setGuardando(true);
    const fila = { nombre: nombre.trim() };
    const respuesta = editando
      ? await supabase.from('plataformas').update(fila).eq('id', editando)
      : await supabase.from('plataformas').insert(fila);
    terminar(respuesta.error);
  }

  async function borrar(id: string) {
    const respuesta = await supabase.from('plataformas').delete().eq('id', id);
    terminar(respuesta.error);
  }

  const tarjeta = { borderRadius: 16, elevation: 3, backgroundColor: tema.colors.surface };

  return (
    <Fondo>
      <FlatList
        data={datos}
        keyExtractor={(p) => p.id}
        refreshing={cargando}
        onRefresh={() => {
          recargar();
          juegos.recargar();
        }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, gap: 12, padding: 12 }}
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <View style={{ padding: 16, borderRadius: 16, backgroundColor: tema.colors.primary }}>
              <Text variant="titleMedium" style={{ color: tema.colors.onPrimary }}>
                {i18n.t('Plataformas: {{plataformas}}, juegos: {{juegos}}', {
                  plataformas: datos.length,
                  juegos: juegos.datos.length,
                })}
              </Text>
            </View>
            <View style={[tarjeta, { padding: 12, gap: 8 }]}>
              <TextInput mode="outlined" label={i18n.t('Nombre de la plataforma')} value={nombre} onChangeText={setNombre} />
              <Button mode="contained" onPress={guardar} loading={guardando} disabled={guardando}>
                {editando ? i18n.t('Guardar cambios') : i18n.t('Añadir')}
              </Button>
              {editando && <Button onPress={limpiar}>{i18n.t('Cancelar')}</Button>}
              {(fallo || error) !== '' && <HelperText type="error">{fallo || error}</HelperText>}
            </View>
          </View>
        }
        ListEmptyComponent={
          cargando || error ? undefined : (
            <EstadoVacio titulo={i18n.t('Sin plataformas')} mensaje={i18n.t('Añade tu primera consola.')} />
          )
        }
        renderItem={({ item, index }) => {
          const total = juegos.datos.filter((j) => j.plataforma_id === item.id).length;
          const cuantos = i18n.t('Juegos: {{total}}', { total });
          return (
            <Animated.View entering={FadeInRight.delay(Math.min(index, 8) * 60)}>
              <View
                style={[tarjeta, {
                  flexDirection: 'row', alignItems: 'center', padding: 10, borderWidth: 2,
                  borderColor: editando === item.id ? tema.colors.primary : tema.colors.surface,
                }]}
              >
                <Pressable
                  onPress={() => {
                    setEditando(item.id);
                    setNombre(item.nombre);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.nombre}, ${cuantos}. ${i18n.t('Toca para cambiar el nombre')}`}
                  style={({ pressed }) => ({
                    flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, opacity: pressed ? 0.6 : 1,
                  })}
                >
                  <View style={{ width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: tema.colors.primary }}>
                    <Icon source={iconoDe(item.nombre)} size={28} color={tema.colors.onPrimary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text variant="titleMedium">{item.nombre}</Text>
                    <Text variant="bodySmall">{cuantos}</Text>
                  </View>
                </Pressable>
                <IconButton
                  icon="delete"
                  accessibilityLabel={i18n.t('Borrar {{nombre}}', { nombre: item.nombre })}
                  onPress={() => confirmarBorrado(item.nombre, () => borrar(item.id))}
                />
              </View>
            </Animated.View>
          );
        }}
      />
    </Fondo>
  );
}
