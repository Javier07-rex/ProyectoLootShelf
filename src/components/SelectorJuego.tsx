import i18n from '../i18n';
import { View } from 'react-native';
import { ActivityIndicator, Chip, Text } from 'react-native-paper';

import { useLista } from '../hooks/useLista';
import { pedirJuegos } from '../services/consultas';
import { Juego } from '../types/types';

type Props = { valor: string; cambiar: (id: string) => void };

export default function SelectorJuego({ valor, cambiar }: Props) {
  const { datos, cargando, error } = useLista<Juego>(pedirJuegos);

  if (cargando) return <ActivityIndicator accessibilityLabel={i18n.t('Cargando juegos')} />;
  if (datos.length === 0) return <Text>{error || i18n.t('Primero añade un juego.')}</Text>;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {datos.map((juego) => (
        <Chip key={juego.id} selected={juego.id === valor} onPress={() => cambiar(juego.id)}>
          {juego.titulo}
        </Chip>
      ))}
    </View>
  );
}
