import { useEffect } from "react";

import { supabase } from "../services/supabase";

// Llama a alCambiar cada vez que cambia la tabla
export function useTiempoReal(tabla: string, alCambiar: () => void) {
  useEffect(() => {
    // Nombre único, para no reutilizar un canal que se está cerrando
    const canal = supabase
      .channel(`${tabla}-${Date.now()}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: tabla },
        () => alCambiar(),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(canal);
    };
  }, [tabla, alCambiar]);
}
