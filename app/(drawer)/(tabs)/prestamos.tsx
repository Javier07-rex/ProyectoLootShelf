import i18n from '../../../src/i18n';
import ListaRegistros from '../../../src/components/ListaRegistros';
import { useLista } from '../../../src/hooks/useLista';
import { pedirPrestamos } from '../../../src/services/consultas';
import { Prestamo } from '../../../src/types/types';
import { useTiempoReal } from '../../../src/hooks/useTiempoReal';

export default function Prestamos() {
  const lista = useLista<Prestamo>(pedirPrestamos);
  useTiempoReal('prestamos', lista.recargar);
  return (
    <ListaRegistros
      lista={lista}
      ruta="/prestamo"
      vacio={i18n.t('Pulsa + para apuntar un préstamo.')}
      titulo={(p) => p.juegos?.titulo ?? i18n.t('Juego')}
      detalle={(p) =>
        p.fecha_devolucion
          ? i18n.t('Devuelto por {{persona}} el {{fecha}}', { persona: p.persona, fecha: p.fecha_devolucion })
          : i18n.t('Prestado a {{persona}} el {{fecha}}', { persona: p.persona, fecha: p.fecha_prestamo })
      }
    />
  );
}