import { useFocusEffect } from "expo-router";
import { Accelerometer } from "expo-sensors";
import { useCallback, useRef } from "react";

export function useAgitar(alAgitar: () => void) {
  const ultima = useRef(0);
  useFocusEffect(
    useCallback(() => {
      Accelerometer.setUpdateInterval(100);
      const escucha = Accelerometer.addListener(({ x, y, z }) => {
        const fuerza = Math.sqrt(x * x + y * y + z * z); // en reposo vale 1
        if (fuerza > 1.8 && Date.now() - ultima.current > 1500) {
          ultima.current = Date.now();
          alAgitar();
        }
      });
      return () => escucha.remove(); // deja de escuchar al salir
    }, [alAgitar]),
  );
}
