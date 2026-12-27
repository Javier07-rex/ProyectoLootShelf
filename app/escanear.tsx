import i18n from '../src/i18n';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { View } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function Escanear() {
  const [permiso, pedirPermiso] = useCameraPermissions();
  const [aviso, setAviso] = useState(i18n.t('Apunta al QR de un juego'));
  const leido = useRef(false); // evita abrir la ficha varias veces

  if (!permiso) return null;
  if (!permiso.granted) {
    return (
      <View style={{ padding: 24, gap: 12 }}>
        <Text>{i18n.t('Necesito la cámara para leer el QR. Si no sale la ventana, actívala en los ajustes.')}</Text>
        <Button mode="contained" onPress={pedirPermiso}>{i18n.t('Dar permiso')}</Button>
      </View>
    );
  }

  function leer({ data }: { data: string }) {
    if (leido.current) return;
    if (!data.startsWith('lootshelf:')) return setAviso(i18n.t('Ese QR no es de LootShelf'));
    leido.current = true;
    router.replace({ pathname: '/juego/[id]', params: { id: data.replace('lootshelf:', '') } });
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView style={{ flex: 1 }} barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={leer} />
      <Text style={{ padding: 16, textAlign: 'center' }}>{aviso}</Text>
    </View>
  );
}