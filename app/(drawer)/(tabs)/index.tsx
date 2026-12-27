import i18n from '../../../src/i18n';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, View } from 'react-native';
import { FAB, HelperText, List, Snackbar } from 'react-native-paper';

import Animated, { FadeInDown } from 'react-native-reanimated';
import EstadoVacio from '../../../src/components/EstadoVacio';
import { useAgitar } from '../../../src/hooks/useAgitar';
import { useLista } from '../../../src/hooks/useLista';
import { pedirJuegos } from '../../../src/services/consultas';
import { Juego } from '../../../src/types/types';

export default function Juegos() {
  const { datos, cargando, error, recargar } = useLista<Juego>(pedirJuegos);
  const [aviso, setAviso] = useState('');

  const elegirAlAzar = useCallback(() => {
    const pendientes = datos.filter((j) => j.estado === 'pendiente');
    if (pendientes.length === 0) return setAviso(i18n.t('No tienes juegos pendientes.'));
    const juego = pendientes[Math.floor(Math.random() * pendientes.length)];
    router.push({ pathname: '/juego/[id]', params: { id: juego.id } });
  }, [datos]);

  useAgitar(elegirAlAzar);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={datos}
        keyExtractor={(juego) => juego.id}
        refreshing={cargando}
        onRefresh={recargar}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 200 }}
        ListHeaderComponent={error ? <HelperText type="error">{error}</HelperText> : undefined}
        ListEmptyComponent={
          cargando || error ? undefined : (
            <EstadoVacio titulo={i18n.t('Tu estantería está vacía')} mensaje={i18n.t('Pulsa + para añadir un juego.')} />
          )
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 60)}>
            <List.Item
              title={item.titulo}
              description={`${item.plataformas?.nombre}, ${i18n.t(item.estado)}`}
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
    </View>
  );
}