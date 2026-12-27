import { useCallback } from "react";

import { supabase } from "../services/supabase";
import { useLista } from "./useLista";

// Carga una sola fila por su id. Sin id (crear) no pide nada
export function useFila<T>(tabla: string, id?: string) {
  const pedir = useCallback(
    async () =>
      id
        ? await supabase.from(tabla).select("*").eq("id", id)
        : { data: [], error: null },
    [tabla, id],
  );
  const { datos, cargando, error } = useLista<T>(pedir);
  return { fila: datos[0], cargando, error };
}
