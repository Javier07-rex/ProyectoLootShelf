import i18n from '../../src/i18n';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Button, HelperText, IconButton, List, TextInput, useTheme } from 'react-native-paper';

import { confirmarBorrado } from '../../src/components/confirmarBorrado';
import EstadoVacio from '../../src/components/EstadoVacio';
import Fondo from '../../src/components/Fondo';
import { useLista } from '../../src/hooks/useLista';
import { pedirPlataformas } from '../../src/services/consultas';
import { mensajeBD } from '../../src/services/errorBD';
import { supabase } from '../../src/services/supabase';
import { Plataforma } from '../../src/types/types';

export default function Plataformas() {
  const { datos, cargando, error, recargar } = useLista<Plataforma>(pedirPlataformas);
  const [nombre, setNombre] = useState('');
  const [editando, setEditando] = useState<string | null>(null); // id que se edita
  const [fallo, setFallo] = useState('');
  const [guardando, setGuardando] = useState(false);
  const tema = useTheme();

  // Se llama después de crear, editar o borrar
  function terminar(errorBD: { code?: string } | null) {
    setGuardando(false);
    if (errorBD) return setFallo(mensajeBD(errorBD));
    setNombre('');
    setEditando(null);
    setFallo('');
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

  return (
    <Fondo>
      <View style={{ padding: 16, gap: 8 }}>
        <TextInput mode="outlined" label={i18n.t('Nombre de la plataforma')} value={nombre} onChangeText={setNombre} />
        <Button mode="contained" onPress={guardar} loading={guardando} disabled={guardando}>
          {editando ? i18n.t('Guardar cambios') : i18n.t('Añadir')}
        </Button>
        {(fallo || error) !== '' && <HelperText type="error">{fallo || error}</HelperText>}
      </View>
      <FlatList
        data={datos}
        keyExtractor={(p) => p.id}
        refreshing={cargando}
        onRefresh={recargar}
        contentContainerStyle={{ flexGrow: 1 }}
        ListEmptyComponent={
          cargando || error ? undefined : (
            <EstadoVacio titulo={i18n.t('Sin plataformas')} mensaje={i18n.t('Añade tu primera consola.')} />
          )
        }
        renderItem={({ item }) => (
          <List.Item
            style={{ backgroundColor: tema.colors.surface, marginHorizontal: 12, marginTop: 8, borderRadius: 12 }}
            title={item.nombre}
            description={i18n.t('Toca para cambiar el nombre')}
            onPress={() => {
              setEditando(item.id);
              setNombre(item.nombre);
            }}
            right={() => (
              <IconButton
                icon="delete"
                accessibilityLabel={i18n.t('Borrar {{nombre}}', { nombre: item.nombre })}
                onPress={() => confirmarBorrado(item.nombre, () => borrar(item.id))}
              />
            )}
          />
        )}
      />
    </Fondo>
  );
}
