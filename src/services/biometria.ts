import i18n from '../i18n';
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as LocalAuthentication from "expo-local-authentication";

export async function biometriaActivada() {
  return (await AsyncStorage.getItem("biometria")) === "si";
}

export const guardarBiometria = (activa: boolean) =>
  AsyncStorage.setItem("biometria", activa ? "si" : "no");

export async function hayBiometria() {
  return (
    (await LocalAuthentication.hasHardwareAsync()) &&
    (await LocalAuthentication.isEnrolledAsync())
  );
}

export async function pedirHuella() {
  const r = await LocalAuthentication.authenticateAsync({
    promptMessage: i18n.t('Desbloquear LootShelf'),
  });
  return r.success;
}
