import i18n from '../../../src/i18n';
import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { FAB, HelperText, Searchbar, Snackbar } from 'react-native-paper';

import Animated, { FadeInDown } from 'react-native-reanimated';
import Fondo from '../../../src/components/Fondo';
import TarjetaJuego from '../../../src/components/TarjetaJuego';
import { urlsCaratulas } from '../../../src/services/caratulas';
import EstadoVacio from '../../../src/components/EstadoVacio';
import { useAgitar } from '../../../src/hooks/useAgitar';
import { useLista } from '../../../src/hooks/useLista';
import { pedirJuegos } from '../../../src/services/consultas';
import { Juego } from '../../../src/types/types';

// "Pokémon" → "pokemon": sin tildes ni mayúsculas
const limpiar = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Juegos() {
  const { datos, cargando, error, recargar } = useLista<Juego>(pedirJuegos);
  const [aviso, setAviso] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const filtrados = datos.filter((j) => limpiar(j.titulo).includes(limpiar(busqueda.trim())));

  const elegirAlAzar = useCallback(() => {
    const pendientes = datos.filter((j) => j.estado === 'pendiente');
    if (pendientes.length === 0) return setAviso(i18n.t('No tienes juegos pendientes.'));
    const juego = pendientes[Math.floor(Math.random() * pendientes.length)];
    router.push({ pathname: '/juego/[id]', params: { id: juego.id } });
  }, [datos]);

  useAgitar(elegirAlAzar);

  // Enlaces temporales de todas las carátulas, pedidos de una vez
  const [portadas, setPortadas] = useState<Record<string, string>>({});
  useEffect(() => {
    const rutas = datos.flatMap((j) => (j.caratula_path ? [j.caratula_path] : []));
    if (rutas.length > 0) urlsCaratulas(rutas).then(setPortadas);
  }, [datos]);

  return (
    <Fondo>
      <Searchbar
        placeholder={i18n.t('Buscar juego')}
        value={busqueda}
        onChangeText={setBusqueda}
        style={{ marginHorizontal: 12, marginTop: 12 }}
      />
      <FlatList
        data={filtrados}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(juego) => juego.id}
        refreshing={cargando}
        onRefresh={recargar}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ flexGrow: 1, gap: 12, padding: 12, paddingBottom: 220 }}
        ListHeaderComponent={error ? <HelperText type="error">{error}</HelperText> : undefined}
        ListEmptyComponent={
          cargando || error ? undefined : (
            <EstadoVacio
              titulo={i18n.t(datos.length === 0 ? 'Tu estantería está vacía' : 'Sin resultados')}
              mensaje={i18n.t(datos.length === 0 ? 'Pulsa + para añadir un juego.' : 'No hay juegos con ese nombre.')}
            />
          )
        }
        renderItem={({ item, index }) => (
          <Animated.View style={{ width: '48.5%' }} entering={FadeInDown.delay(Math.min(index, 8) * 60)}>
            <TarjetaJuego
              juego={item}
              portada={item.caratula_path ? portadas[item.caratula_path] : undefined}
              onPress={() => router.push({ pathname: '/juego/[id]', params: { id: item.id } })}
            />
          </Animated.View>
        )}
      />
      <FAB icon="dice-5" accessibilityLabel={i18n.t('Elegir un juego pendiente al azar')}
        style={{ position: 'absolute', right: 16, bottom: 160 }} onPress={elegirAlAzar} />
      <FAB icon="qrcode-scan" accessibilityLabel={i18n.t('Escanear QR')}
        style={{ position: 'absolute', right: 16, bottom: 88 }} onPress={() => router.push('/escanear')} />
      <FAB icon="plus" accessibilityLabel={i18n.t('Añadir juego')}
        style={{ position: 'absolute', right: 16, bottom: 16 }} onPress={() => router.push('/juego/nuevo')} />
      <Snackbar visible={aviso !== ''} onDismiss={() => setAviso('')}>{aviso}</Snackbar>
    </Fondo>
  );
}