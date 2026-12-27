import i18n from '../i18n';
import { AuthError } from '@supabase/supabase-js';

// Traduce los errores de Supabase a mensajes para el usuario
export function mensajeError(error: AuthError): string {
  switch (error.code) {
    case 'invalid_credentials':
      return i18n.t('Email o contraseña incorrectos.');
    case 'user_already_exists':
      return i18n.t('Ese email ya está registrado.');
    case 'weak_password':
      return i18n.t('La contraseña es demasiado débil.');
    case 'email_address_invalid':
    case 'validation_failed':
      return i18n.t('El email no es válido.');
    case 'email_not_confirmed':
      return i18n.t('Confirma tu email antes de entrar.');
    case 'over_request_rate_limit':
      return i18n.t('Demasiados intentos. Espera un momento.');
    default:
      return i18n.t('No se ha podido completar. Revisa tu conexión e inténtalo de nuevo.');
  }
}
