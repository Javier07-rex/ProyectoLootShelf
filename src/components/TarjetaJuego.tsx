import { Image, Pressable, View } from 'react-native';
import { Icon, Text, useTheme } from 'react-native-paper';

import i18n from '../i18n';
import { Juego } from '../types/types';

const iconos = { pendiente: 'clock-outline', jugando: 'play-circle', completado: 'check-circle' };

type Props = { juego: Juego; portada?: string; onPress: () => void };

export default function TarjetaJuego({ juego, portada, onPress }: Props) {
  const tema = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${juego.titulo}, ${juego.plataformas?.nombre}, ${i18n.t(juego.estado)}`}
      // Microanimación: la tarjeta se encoge al tocarla
      style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.95 : 1 }] })}
    >
      <View style={{ backgroundColor: tema.colors.surface, borderRadius: 16, overflow: 'hidden', elevation: 4 }}>
        {portada ? (
          <Image source={{ uri: portada }} style={{ width: '100%', aspectRatio: 3 / 4 }} />
        ) : (
          <View style={{ aspectRatio: 3 / 4, alignItems: 'center', justifyContent: 'center', backgroundColor: tema.colors.primary }}>
            <Icon source="gamepad-variant" size={56} color={tema.colors.onPrimary} />
          </View>
        )}
        <View style={{ padding: 10, gap: 4 }}>
          <Text variant="titleSmall" numberOfLines={1}>{juego.titulo}</Text>
          <Text variant="bodySmall" numberOfLines={1}>{juego.plataformas?.nombre}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon source={iconos[juego.estado]} size={16} color={tema.colors.primary} />
            <Text variant="labelSmall">{i18n.t(juego.estado)}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
