import ListaRegistros from '../../../src/components/ListaRegistros';
import { useLista } from '../../../src/hooks/useLista';
import i18n from '../../../src/i18n';
import { pedirPartidas } from '../../../src/services/consultas';
import { Partida } from '../../../src/types/types';

// 135 → "2 h 15 min"
function tiempo(min: number) {
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`;
}

export default function Partidas() {
  const lista = useLista<Partida>(pedirPartidas);
  return (
    <ListaRegistros
      lista={lista}
      ruta="/partida"
      icono="timer-outline"
      vacio={i18n.t('Pulsa + para apuntar una partida.')}
      resumen={(todas) => {
        const total = todas.reduce((suma, p) => suma + p.minutos, 0);
        return i18n.t('Tiempo total jugado: {{tiempo}}', { tiempo: tiempo(total) });
      }}
      portada={(p) => p.juegos?.caratula_path}
      titulo={(p) => p.juegos?.titulo ?? i18n.t('Juego')}
      detalle={(p) => (p.notas ? `${p.fecha}, ${p.notas}` : p.fecha)}
      etiqueta={(p) => tiempo(p.minutos)}
      activo={() => true}
    />
  );
}
