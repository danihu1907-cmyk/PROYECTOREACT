import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  useColorScheme,
  StyleSheet,
  Image,
  Alert,
  TextInput,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";

function ValidateLogin(usuarios: string, password: string) {
  if (usuarios === null || usuarios === ``)
    return Alert.alert("Advertencia", "Debe ingresar un nombre de usuario");
  if (password === null || password === ``)
    return Alert.alert("Advertencia", "Debe ingresar una contraseña");

  Alert.alert("Atencion", `Usuario ${usuarios} \n Contraseña: ${password}`, [
    { text: "Cancelar", style: "cancel" },
    { text: "Ok", onPress: () => console.log("OK PRESIONADO") },
  ]);
}
export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({
    usuario: "",
    password: "",
  });

  const tema = useColorScheme();
  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        backgroundColor: tema === "dark" ? "#1A202C" : "#F8F9FA",
      }}
    >
      <View style={style.reactLogo}>
        <Image source={require("@/assets/images/banner.png")} />
      </View>
      <View>
        <Text
          style={{
            color: tema === "dark" ? "#F7FAFC" : "#2D3748",
            fontSize: 28,
            textAlign: "center",
            fontWeight: "bold",
            marginBottom: 50,
          }}
        >
          Bienvenidos
        </Text>
        <TextInput
          placeholder="Nombre de usuario"
          placeholderTextColor={tema === "dark" ? "#A0AEC0" : "#718096"}
          style={[
            style.input,
            {
              color: tema === "dark" ? "#F7FAFC" : "#2D3748",
              backgroundColor: tema === "dark" ? "#2D3748" : "#FFFFFF",
              borderColor: tema === "dark" ? "#4A5568" : "#E1E5E9",
            },
          ]}
          onChangeText={(text) => setForm({ ...form, usuario: text })}
        />

        <TextInput
          placeholder="Contraseña"
          placeholderTextColor={tema === "dark" ? "#A0AEC0" : "#718096"}
          secureTextEntry={true}
          textContentType="password"
          keyboardType="default"
          style={[
            style.input,
            {
              color: tema === "dark" ? "#F7FAFC" : "#2D3748",
              backgroundColor: tema === "dark" ? "#2D3748" : "#FFFFFF",
              borderColor: tema === "dark" ? "#4A5568" : "#E1E5E9",
            },
          ]}
          onChangeText={(text) => setForm({ ...form, password: text })}
        />
        <Pressable
          style={({ pressed }) => [
            style.button,
            {
              backgroundColor: pressed
                ? tema === "dark"
                  ? "#2C5AA0"
                  : "#2D3748"
                : tema === "dark"
                ? "#3182CE"
                : "#1B365D",
            },
          ]}
          onPress={() => {
            ValidateLogin(form.usuario, form.password);
            router.push("/(tabs)");
          }}
        >
          <Text style={{ color: "white", fontSize: 18 }}>Iniciar sesión</Text>
        </Pressable>

        <Text
          style={{
            textAlign: "center",
            marginVertical: 20,
            color: tema === "dark" ? "#F7FAFC" : "#2D3748",
          }}
        >
          ¿Olvidaste tu contraseña?
          <Text
            style={{
              color: tema === "dark" ? "#63B3ED" : "#4299E1",
              fontWeight: "bold",
            }}
            onPress={() => router.push("/forgotPassword")}
          >
            Recupera tu contraseña
          </Text>
        </Text>

        <Pressable
          style={({ pressed }) => [
            style.button,
            {
              backgroundColor: pressed
                ? tema === "dark"
                  ? "#2F855A"
                  : "#00956C"
                : tema === "dark"
                ? "#38A169"
                : "#00A86B",
            },
          ]}
        >
          <Text style={{ color: "white", fontSize: 18 }}>Crear una cuenta</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  reactLogo: {
    height: 350,
    width: 500,
    bottom: 0,
    left: 0,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
  },

  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
