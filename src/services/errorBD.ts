import i18n from '../i18n';
// Traduce los códigos de error de PostgreSQL
export function mensajeBD(error: { code?: string }): string {
  if (error.code === '23503') return i18n.t('No se puede borrar: tiene juegos asociados.');
  if (error.code === '23505') return i18n.t('Ese dato ya existe.');
  return i18n.t('No se ha podido completar. Revisa tu conexión.');
}
