import ListaRegistros from '../../../src/components/ListaRegistros';
import { useLista } from '../../../src/hooks/useLista';
import { useTiempoReal } from '../../../src/hooks/useTiempoReal';
import i18n from '../../../src/i18n';
import { pedirPrestamos } from '../../../src/services/consultas';
import { Prestamo } from '../../../src/types/types';

export default function Prestamos() {
  const lista = useLista<Prestamo>(pedirPrestamos);
  useTiempoReal('prestamos', lista.recargar);
  return (
    <ListaRegistros
      lista={lista}
      ruta="/prestamo"
      icono="account-arrow-right"
      vacio={i18n.t('Pulsa + para apuntar un préstamo.')}
      resumen={(todos) =>
        i18n.t('Prestados ahora: {{total}}', { total: todos.filter((p) => !p.fecha_devolucion).length })
      }
      portada={(p) => p.juegos?.caratula_path}
      titulo={(p) => p.juegos?.titulo ?? i18n.t('Juego')}
      detalle={(p) =>
        p.fecha_devolucion
          ? i18n.t('Devuelto por {{persona}} el {{fecha}}', { persona: p.persona, fecha: p.fecha_devolucion })
          : i18n.t('Prestado a {{persona}} el {{fecha}}', { persona: p.persona, fecha: p.fecha_prestamo })
      }
      etiqueta={(p) => (p.fecha_devolucion ? i18n.t('Devuelto') : i18n.t('Prestado'))}
      activo={(p) => !p.fecha_devolucion}
    />
  );
}
