import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import InfoCard from "../components/InfoCard";

export default function Dashboard() {
  const { theme } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.logo, { color: theme.text }]}>🛰️ AgroSat Monitor</Text>
        <Text style={[styles.subtitle, { color: theme.subtext }]}>
          Monitoramento agrícola com dados de satélite
        </Text>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.text }]}>Indicadores</Text>

      {/* DICA: Certifique-se que dentro de InfoCard você esteja usando theme.card 
         para o fundo e theme.text para o título/valor.
      */}
      <InfoCard titulo="NDVI Médio" valor="0.82" />
      <InfoCard titulo="Temperatura" valor="28°C" />
      <InfoCard titulo="Umidade" valor="65%" />
      <InfoCard titulo="Risco Climático" valor="Baixo" />

      <View style={[styles.resumo, { backgroundColor: theme.card }]}>
        <Text style={[styles.resumoTitulo, { color: theme.text }]}>📡 Status do Satélite</Text>
        <Text style={[styles.resumoTexto, { color: theme.subtext }]}>
          As áreas monitoradas apresentam boa saúde vegetal e condições favoráveis para produção.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { alignItems: "center", marginBottom: 20 },
  logo: { fontSize: 28, fontWeight: "bold" },
  subtitle: { textAlign: "center", marginTop: 10 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  resumo: { borderRadius: 16, padding: 20, marginTop: 10 },
  resumoTitulo: { fontSize: 18, fontWeight: "bold" },
  resumoTexto: { marginTop: 10, lineHeight: 22 },
});