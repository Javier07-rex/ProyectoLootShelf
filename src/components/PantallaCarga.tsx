import i18n from '../i18n';
import { View } from 'react-native';
import { Icon, Text, useTheme } from 'react-native-paper';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

export default function PantallaCarga() {
  const tema = useTheme();
  return (
    <View
      style={{ flex: 1, gap: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: tema.colors.background }}
      accessible
      accessibilityLabel={i18n.t('Cargando LootShelf')}
    >
      <Animated.View entering={ZoomIn.duration(600)}>
        <Icon source="bookshelf" size={96} color={tema.colors.primary} />
      </Animated.View>
      <Animated.View entering={FadeIn.delay(400)}>
        <Text variant="headlineLarge">LootShelf</Text>
      </Animated.View>
    </View>
  );
}