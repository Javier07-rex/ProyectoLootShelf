import AsyncStorage from "@react-native-async-storage/async-storage";
import { getLocales } from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./en.json";

i18n.use(initReactI18next).init({
  resources: { es: { translation: {} }, en: { translation: en } },
  lng: getLocales()[0]?.languageCode === "es" ? "es" : "en", // idioma del móvil
  fallbackLng: false,
  keySeparator: false, // la clave es la frase en español
  nsSeparator: false,
  interpolation: { escapeValue: false },
});

// El idioma elegido a mano tiene prioridad
AsyncStorage.getItem("idioma").then((idioma) => {
  if (idioma) i18n.changeLanguage(idioma);
});

export function cambiarIdioma(idioma: string) {
  i18n.changeLanguage(idioma);
  AsyncStorage.setItem("idioma", idioma);
}

export default i18n;
