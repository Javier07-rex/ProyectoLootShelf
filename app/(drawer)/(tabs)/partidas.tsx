import i18n from '../../../src/i18n';
import ListaRegistros from '../../../src/components/ListaRegistros';
import { useLista } from '../../../src/hooks/useLista';
import { pedirPartidas } from '../../../src/services/consultas';
import { Partida } from '../../../src/types/types';

export default function Partidas() {
  const lista = useLista<Partida>(pedirPartidas);
  return (
    <ListaRegistros
      lista={lista}
      ruta="/partida"
      vacio={i18n.t('Pulsa + para apuntar una partida.')}
      titulo={(p) => p.juegos?.titulo ?? i18n.t('Juego')}
      detalle={(p) => `${p.minutos} min, ${p.fecha}`}
    />
  );
}