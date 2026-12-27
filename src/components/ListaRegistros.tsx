import i18n from '../i18n';
import { router } from 'expo-router';
import { FlatList, View } from 'react-native';
import { FAB, HelperText, List } from 'react-native-paper';

import EstadoVacio from './EstadoVacio';

type Props<T> = {
  lista: { datos: T[]; cargando: boolean; error: string; recargar: () => void };
  ruta: '/partida' | '/prestamo';
  vacio: string;
  titulo: (fila: T) => string; // cómo pintar cada fila
  detalle: (fila: T) => string;
};

export default function ListaRegistros<T extends { id: string }>(props: Props<T>) {
  const { lista, ruta, vacio, titulo, detalle } = props;

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={lista.datos}
        keyExtractor={(fila) => fila.id}
        refreshing={lista.cargando}
        onRefresh={lista.recargar}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 96 }}
        ListHeaderComponent={lista.error ? <HelperText type="error">{lista.error}</HelperText> : undefined}
        ListEmptyComponent={
          lista.cargando || lista.error ? undefined : <EstadoVacio titulo={i18n.t('Nada todavía')} mensaje={vacio} />
        }
        renderItem={({ item }) => (
          <List.Item
            title={titulo(item)}
            description={detalle(item)}
            onPress={() => router.push({ pathname: ruta, params: { id: item.id } })}
          />
        )}
      />
      <FAB
        icon="plus"
        accessibilityLabel={i18n.t('Añadir')}
        style={{ position: 'absolute', right: 16, bottom: 16 }}
        onPress={() => router.push(ruta)}
      />
    </View>
  );
}
