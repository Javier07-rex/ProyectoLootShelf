import i18n from '../i18n';
import { Alert } from 'react-native';

export function confirmarBorrado(nombre: string, borrar: () => void) {
  Alert.alert(i18n.t('Borrar'), i18n.t('¿Seguro que quieres borrar «{{nombre}}»? No se puede deshacer.', { nombre: nombre }), [
    { text: i18n.t('Cancelar'), style: 'cancel' },
    { text: i18n.t('Borrar'), style: 'destructive', onPress: borrar },
  ]);
}
