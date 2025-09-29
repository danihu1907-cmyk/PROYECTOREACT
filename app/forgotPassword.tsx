import {
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  useColorScheme,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { getGlobalStyles } from "@/styles/globalStyles";
import { useRouter } from "expo-router";
import { useState } from "react";
export default function ForgotPassword() {
  const isdark = useColorScheme() === "dark";
  const styles = getGlobalStyles(isdark);
  const [email, setEmail] = useState("");
  const [messageSent, setMessageSent] = useState(false);
  const [messageErr, setMessageErr] = useState(false);
  const router = useRouter();

  const enviarCorreo = () => {
    if (!email.trim()) {
      setMessageErr(true);
      return;
    }
    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
    }, 5000); // Se oculta después de 5 segundos
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <Text style={styles.title}>Recuperar Contraseña</Text>
          <Text style={styles.parrafo}>
            Ingresa tu correo electronico y te enviaremos un enlace para
            restablecer tu contraseña
          </Text>
          {messageSent && (
            <View style={styles.alert}>
              <Text style={styles.alertText}>
                ✅ ¡Perfecto! Se ha enviado un enlace de recuperación a tu
                correo electrónico. Revisa tu bandeja de entrada y spam.
              </Text>
            </View>
          )}
          {messageErr && (
            <View style={styles.alertErr}>
              <Text style={styles.alertErrText}>
                🐈‍⬛Por favor, ingresa tu correo electrónico para continuar.
              </Text>
            </View>
          )}
          <TextInput
            placeholder="Correo electronico"
            placeholderTextColor={isdark ? "#A0AEC0" : "#718096"}
            style={styles.input}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (text.trim()) setMessageErr(false);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Pressable style={styles.btn} onPress={() => enviarCorreo()}>
            <Text style={styles.textBtn}>Enviar enlace de recuperacion</Text>
          </Pressable>
          <Text style={styles.link} onPress={() => router.back()}>
            ⬅Volver al inicio de sesion
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
