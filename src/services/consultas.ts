import { supabase } from './supabase';

// RLS ya filtra: solo llegan las filas del usuario
export const pedirPlataformas = () => supabase.from('plataformas').select('*').order('nombre');

export const pedirJuegos = () =>
  supabase.from('juegos').select('*, plataformas(nombre)').order('titulo');

export const pedirPartidas = () =>
  supabase.from('partidas').select('*, juegos(titulo)').order('fecha', { ascending: false });

export const pedirPrestamos = () =>
  supabase.from('prestamos').select('*, juegos(titulo)').order('fecha_prestamo', { ascending: false });
