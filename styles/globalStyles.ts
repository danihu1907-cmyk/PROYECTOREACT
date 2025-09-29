import { StyleSheet } from "react-native";

export const colors = {
  // FONDO PARA TEMA CLARO Y OSCURO
  darkBackground: "#1A202C",
  lightBackground: "#F8F9FA",

  // TEXTO PARA TEMA CLARO Y OSCURO
  darkText: "#F7FAFC",
  lightText: "#2D3748",

  // PLACEHOLDER PARA TEMA CLARO Y OSCURO
  darkPlaceholder: "#A0AEC0",
  lightPlaceholder: "#718096",

  // INPUTS PARA TEMA CLARO Y OSCURO
  darkInputBackground: "#2D3748",
  lightInputBackground: "#FFFFFF",
  darkInputBorder: "#4A5568",
  lightInputBorder: "#E1E5E9",
  darkInputText: "#F7FAFC",
  ligthInputText: "#2D3748",
  darkInputPlaceholder: "#A0AEC0",
  lightInputPlaceholder: "#718096",

  // BOTONES PARA TEMA CLARO Y OSCURO
  darkButton: "#3182CE",
  lightButton: "#1B365D",
  darkButtonPressed: "#2C5AA0",
  lightButtonPressed: "#2D3748",

  // ENLACES PARA TEMA CLARO Y OSCURO
  darkLink: "#63B3ED",
  lightLink: "#4299E1",

  // BOTONES VERDE PARA TEMA CLARO Y OSCURO
  darkButtonCreate: "#38A169",
  lightButtonCreate: "#00A86B",
  darkButtonCreatePressed: "#2F855A",
  lightButtonCreatePressed: "#00956C",

  //ALERTA EXITOSA
  darkAlertSuccesful: "#2F855A",
  lightAlertSuccesful: "#38A169",
  darkTextAlertSuccesful: "#FFFF",

  //ALERTA FALLIDA
  darkAlertErr: "#7f1d1d",
  lightAlertErr: "#fef2f2",
  darkTextAlertErr: "#fecaca",
  lightTextAlertErr: "#dc2626",

  // TEXTO PARA BOTONES TEMA CLARO Y OSCURO
  buttonText: "#FFFFFF",

  //TEXTO PARA BOTON SECUNDARIO PARA TEMA CLARO Y OSCURO
  darkTextSecondary: "#A0AEC0",
  lightTextSecondary: "#718096",

  //PARRAFOS TEMA CLARO Y OSCURO
  darkParagraph: "#A0AEC0",
  lightParagraph: "#6B7280",
};

export const getGlobalStyles = (isDark: boolean) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingTop: 30,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: isDark ? colors.darkBackground : colors.lightBackground,
      paddingHorizontal: 24,
    },

    // Contenedor del formulario
    formContainer: {
      width: "100%",
      maxWidth: 400, // Ancho máximo
      paddingHorizontal: 20,
    },

    title: {
      textAlign: "center",
      fontSize: 28,
      fontWeight: "bold",
      color: isDark ? colors.darkText : colors.lightText,
      marginBottom: 16,
    },

    parrafo: {
      textAlign: "center",
      fontSize: 16,
      lineHeight: 22,
      color: "#718096",
      marginBottom: 40,
      paddingHorizontal: 8,
    },

    input: {
      borderWidth: 1,
      borderColor: isDark ? colors.darkInputBorder : colors.lightInputBorder,
      backgroundColor: isDark
        ? colors.darkInputBackground
        : colors.lightInputBackground,
      color: isDark ? colors.darkInputText : colors.ligthInputText,
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 16,
      fontSize: 16,
      marginBottom: 24,
    },

    btn: {
      borderRadius: 8,
      alignItems: "center",
      backgroundColor: isDark ? colors.darkButton : colors.lightButton,
      paddingVertical: 16,
      paddingHorizontal: 24,
      marginBottom: 40,
    },

    textBtn: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.buttonText,
    },

    link: {
      textAlign: "center",
      fontSize: 16,
      color: isDark ? colors.darkLink : colors.lightLink,
      fontWeight: "500",
    },
    alert: {
      backgroundColor: isDark
        ? colors.darkAlertSuccesful
        : colors.lightAlertSuccesful,
      padding: 16,
      borderRadius: 8,
      marginBottom: 20,
    },
    alertText: {
      color: colors.darkTextAlertSuccesful,
      textAlign: "center",
      fontSize: 14,
      fontWeight: "500",
    },
    alertErr: {
      backgroundColor: isDark ? colors.darkAlertErr : colors.lightAlertErr,
      padding: 16,
      borderRadius: 8,
      marginBottom: 20,
    },
    alertErrText: {
      color: isDark ? colors.darkTextAlertErr : colors.lightTextAlertErr,
      textAlign: "center",
      fontSize: 14,
      fontWeight: "500",
    },
    separador: {
      fontSize: 14,
      color: isDark ? colors.darkTextSecondary : colors.lightTextSecondary,
      textAlign: "center",
      marginVertical: 16,
    },
    botonSecundario: {
      width: "100%",
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: isDark
        ? colors.darkTextSecondary
        : colors.lightTextSecondary,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: "center",
      marginBottom: 32,
    },
    iconContainer: {
      width: 80,
      height: 80,
      backgroundColor: isDark ? colors.darkButton : colors.lightButton,
      borderRadius: 16,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 32,
    },

    //Texto del icono
    iconText: {
      fontSize: 36,
      fontWeight: "bold",
      color: colors.buttonText,
    },
  });
