import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useTheme } from "../context/ThemeContext";

export default function Home() {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.logo, { color: theme.text }]}>
        🛰️ AgroSat Monitor
      </Text>

      <Text style={[styles.texto, { color: theme.subtext }]}>
        Monitoramento agrícola por satélite para otimizar a produção e reduzir riscos.
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/dashboard")}
      >
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
  },
  texto: {
    textAlign: "center",
    marginVertical: 20,
  },
  botao: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    width: 200,
  },
  botaoTexto: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});