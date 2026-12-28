import { File } from "expo-file-system";

import { useSesion } from "../store/useSesion";
import { supabase } from "./supabase";

const carpeta = () => supabase.storage.from("caratulas");

// Cada usuario usa su carpeta; la política de Storage lo exige
function rutaCaratula(juegoId: string) {
  return `${useSesion.getState().sesion?.user.id}/${juegoId}.jpg`;
}

export async function subirCaratula(juegoId: string, uri: string, tipo = "image/jpeg") {
  const ruta = rutaCaratula(juegoId);
  const bytes = await new File(uri).arrayBuffer();
  const subida = await carpeta().upload(ruta, bytes, {
    contentType: tipo,
    upsert: true,
  });
  if (subida.error) throw subida.error;
  const guardado = await supabase
    .from("juegos")
    .update({ caratula_path: ruta })
    .eq("id", juegoId);
  if (guardado.error) throw guardado.error;
}

export async function urlCaratula(ruta: string) {
  const { data } = await carpeta().createSignedUrl(ruta, 3600); // válida 1 hora
  return data?.signedUrl;
}

export async function urlsCaratulas(rutas: string[]) {
  const { data } = await carpeta().createSignedUrls(rutas, 3600);
  return Object.fromEntries((data ?? []).flatMap((d) => (d.path && d.signedUrl ? [[d.path, d.signedUrl]] : [])));
}

export const borrarCaratula = (juegoId: string) =>
  carpeta().remove([rutaCaratula(juegoId)]);
