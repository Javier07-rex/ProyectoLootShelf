export type Estado = "pendiente" | "jugando" | "completado";

export type Plataforma = { id: string; nombre: string };

export type Juego = {
  id: string;
  titulo: string;
  estado: Estado;
  plataforma_id: string;
  plataformas?: { nombre: string } | null; // viene de la tabla relacionada
  caratula_path?: string | null;
};

export type Partida = {
  id: string;
  juego_id: string;
  fecha: string;
  minutos: number;
  notas: string | null;
  juegos?: { titulo: string; caratula_path: string | null } | null;
};

export type Prestamo = {
  id: string;
  juego_id: string;
  persona: string;
  fecha_prestamo: string;
  fecha_devolucion: string | null; // null = sigue prestado
  juegos?: { titulo: string; caratula_path: string | null } | null;
};
