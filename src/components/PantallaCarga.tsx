import { Image, View } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import i18n from '../i18n';

export default function PantallaCarga() {
  return (
    // Mismo color que el splash nativo, para que no haya salto
    <View
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1F5C57' }}
      accessible
      accessibilityLabel={i18n.t('Cargando LootShelf')}
    >
      <Animated.View entering={ZoomIn.duration(600)}>
        <Image source={require('../../assets/images/splash-icon.png')} style={{ width: 260, height: 260 }} />
      </Animated.View>
      <Animated.View entering={FadeIn.delay(400)}>
        <Text variant="headlineLarge" style={{ color: '#FFFFFF' }}>LootShelf</Text>
      </Animated.View>
    </View>
  );
}
