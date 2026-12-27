import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Image, Pressable, View } from 'react-native';
import { FAB, HelperText, Icon, Text, useTheme } from 'react-native-paper';
import Animated, { FadeInRight } from 'react-native-reanimated';

import i18n from '../i18n';
import { urlsCaratulas } from '../services/caratulas';
import EstadoVacio from './EstadoVacio';
import Fondo from './Fondo';

type Props<T> = {
  lista: { datos: T[]; cargando: boolean; error: string; recargar: () => void };
  ruta: '/partida' | '/prestamo';
  vacio: string;
  icono: string; // si el juego no tiene foto
  resumen: (filas: T[]) => string;
  portada: (fila: T) => string | null | undefined;
  titulo: (fila: T) => string;
  detalle: (fila: T) => string;
  etiqueta: (fila: T) => string;
  activo: (fila: T) => boolean; // resalta la tarjeta
};

export default function ListaRegistros<T extends { id: string }>(props: Props<T>) {
  const { lista, ruta, vacio, icono, resumen, portada, titulo, detalle, etiqueta, activo } = props;
  const tema = useTheme();
  const [portadas, setPortadas] = useState<Record<string, string>>({});

  useEffect(() => {
    // Set quita las rutas repetidas
    const rutas = [...new Set(lista.datos.flatMap((fila) => portada(fila) || []))];
    if (rutas.length > 0) urlsCaratulas(rutas).then(setPortadas);
  }, [lista.datos]);

  return (
    <Fondo>
      <FlatList
        data={lista.datos}
        keyExtractor={(fila) => fila.id}
        refreshing={lista.cargando}
        onRefresh={lista.recargar}
        contentContainerStyle={{ flexGrow: 1, gap: 12, padding: 12, paddingBottom: 96 }}
        ListHeaderComponent={
          <>
            {lista.error !== '' && <HelperText type="error">{lista.error}</HelperText>}
            {lista.datos.length > 0 && (
              <View style={{ padding: 16, borderRadius: 16, backgroundColor: tema.colors.primary }}>
                <Text variant="titleMedium" style={{ color: tema.colors.onPrimary }}>{resumen(lista.datos)}</Text>
              </View>
            )}
          </>
        }
        ListEmptyComponent={
          lista.cargando || lista.error ? undefined : <EstadoVacio titulo={i18n.t('Nada todavía')} mensaje={vacio} />
        }
        renderItem={({ item, index }) => {
          const foto = portada(item);
          const url = foto ? portadas[foto] : undefined;
          const resaltado = activo(item);
          return (
            <Animated.View entering={FadeInRight.delay(Math.min(index, 8) * 60)}>
              <Pressable
                onPress={() => router.push({ pathname: ruta, params: { id: item.id } })}
                accessibilityRole="button"
                accessibilityLabel={`${titulo(item)}, ${detalle(item)}, ${etiqueta(item)}`}
                style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.97 : 1 }] })}
              >
                <View
                  style={{
                    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10,
                    borderRadius: 16, elevation: 3, backgroundColor: tema.colors.surface,
                    borderLeftWidth: 6,
                    borderLeftColor: resaltado ? tema.colors.primary : tema.colors.outlineVariant,
                  }}
                >
                  {url ? (
                    <Image source={{ uri: url }} style={{ width: 56, height: 74, borderRadius: 8 }} />
                  ) : (
                    <View style={{ width: 56, height: 74, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: tema.colors.secondaryContainer }}>
                      <Icon source={icono} size={28} color={tema.colors.primary} />
                    </View>
                  )}
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text variant="titleMedium" numberOfLines={1}>{titulo(item)}</Text>
                    <Text variant="bodySmall" numberOfLines={2}>{detalle(item)}</Text>
                  </View>
                  <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: resaltado ? tema.colors.primary : tema.colors.surfaceVariant }}>
                    <Text variant="labelLarge" style={{ color: resaltado ? tema.colors.onPrimary : tema.colors.onSurfaceVariant }}>
                      {etiqueta(item)}
                    </Text>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          );
        }}
      />
      <FAB
        icon="plus"
        accessibilityLabel={i18n.t('Añadir')}
        style={{ position: 'absolute', right: 16, bottom: 16 }}
        onPress={() => router.push(ruta)}
      />
    </Fondo>
  );
}
