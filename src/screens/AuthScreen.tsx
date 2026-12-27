import i18n from '../i18n';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { Button, HelperText, Text, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { mensajeError } from '../services/errores';
import { supabase } from '../services/supabase';

type Props = { modo: 'login' | 'registro' };

export default function AuthScreen({ modo }: Props) {
  const tema = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const esRegistro = modo === 'registro';

  async function enviar() {
    const datos = { email: email.trim(), password };
    if (!datos.email.includes('@') || password.length < 6) {
      setError(i18n.t('Escribe un email válido y una contraseña de 6 caracteres o más.'));
      return;
    }

    setError('');
    setEnviando(true);
    try {
      const respuesta = esRegistro
        ? await supabase.auth.signUp(datos)
        : await supabase.auth.signInWithPassword(datos);

      if (respuesta.error) setError(mensajeError(respuesta.error));
      else if (!respuesta.data.session) setError(i18n.t('Revisa tu correo para confirmar la cuenta.'));
      // Si hay sesión no navegamos a mano: _layout.tsx cambia de pantalla
    } catch {
      setError(i18n.t('Ha ocurrido un error inesperado. Inténtalo de nuevo.'));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <SafeAreaView style={[estilos.pantalla, { backgroundColor: tema.colors.background }]}>
      <Text variant="headlineLarge" accessibilityRole="header" style={{ color: tema.colors.primary }}>
        {esRegistro ? i18n.t('Crear cuenta') : 'LootShelf'}
      </Text>
      <TextInput
        mode="outlined"
        label={i18n.t('Email')}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <TextInput
        mode="outlined"
        label={i18n.t('Contraseña')}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {error !== '' && <HelperText type="error">{error}</HelperText>}
      <Button mode="contained" onPress={enviar} loading={enviando} disabled={enviando}>
        {esRegistro ? i18n.t('Registrarme') : i18n.t('Entrar')}
      </Button>
      <Button
        onPress={() => router.replace(esRegistro ? '/login' : '/registro')}
        disabled={enviando}
      >
        {esRegistro ? i18n.t('Ya tengo cuenta') : i18n.t('Crear una cuenta')}
      </Button>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, padding: 16, paddingTop: 48, gap: 12 },
});
