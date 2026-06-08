import React from "react";
import { ScrollView, View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { useTheme } from "../context/ThemeContext";

const largura = Dimensions.get("window").width - 40;

export default function Graficos() {
  const { theme, darkMode } = useTheme();

  // Configuração do gráfico baseada no tema
  const chartConfig = {
    backgroundColor: theme.card,
    backgroundGradientFrom: theme.card,
    backgroundGradientTo: theme.card,
    decimalPlaces: 2,
    // Cor dos rótulos (textos) dependente do tema
    color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`, 
    labelColor: (opacity = 1) => darkMode ? `rgba(255,255,255,${opacity})` : `rgba(31,41,55,${opacity})`,
    style: { borderRadius: 16 },
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.titulo, { color: theme.text }]}>📈 Análise Agrícola</Text>
      <Text style={[styles.subtitulo, { color: theme.subtext }]}>Dados simulados via satélite</Text>

      {/* CARD RESUMO */}
      <View style={[styles.cardResumo, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitulo, { color: theme.text }]}>📡 Status da Região</Text>
        <Text style={[styles.cardTexto, { color: theme.subtext }]}>
          A vegetação apresenta crescimento constante e baixo risco de estresse hídrico.
        </Text>
      </View>

      {/* NDVI */}
      <View style={styles.cardGrafico}>
        <Text style={[styles.graficoTitulo, { color: theme.text }]}>🌱 Evolução do NDVI</Text>
        <LineChart
          data={{
            labels: ["Jan", "Fev", "Mar", "Abr", "Mai"],
            datasets: [{ data: [0.52, 0.60, 0.68, 0.76, 0.82] }],
          }}
          width={largura}
          height={220}
          chartConfig={{ ...chartConfig, color: (opacity = 1) => `rgba(34,197,94,${opacity})` }}
          style={{ borderRadius: 16 }}
        />
      </View>

      {/* TEMPERATURA */}
      <View style={styles.cardGrafico}>
        <Text style={[styles.graficoTitulo, { color: theme.text }]}>🌡️ Temperatura Média</Text>
        <LineChart
          data={{
            labels: ["Jan", "Fev", "Mar", "Abr", "Mai"],
            datasets: [{ data: [25, 27, 28, 29, 28] }],
          }}
          width={largura}
          height={220}
          chartConfig={{ ...chartConfig, color: (opacity = 1) => `rgba(249,115,22,${opacity})` }}
          style={{ borderRadius: 16 }}
        />
      </View>

      {/* INDICADORES */}
      <View style={styles.metricas}>
        <View style={[styles.metrica, { backgroundColor: theme.card }]}>
          <Text style={[styles.valor, { color: theme.text }]}>65%</Text>
          <Text style={[styles.label, { color: theme.subtext }]}>Umidade</Text>
        </View>
        <View style={[styles.metrica, { backgroundColor: theme.card }]}>
          <Text style={[styles.valor, { color: theme.text }]}>0.82</Text>
          <Text style={[styles.label, { color: theme.subtext }]}>NDVI</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 28, fontWeight: "bold" },
  subtitulo: { marginBottom: 20 },
  cardResumo: { borderRadius: 16, padding: 20, marginBottom: 20 },
  cardTitulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  cardTexto: { lineHeight: 22 },
  cardGrafico: { marginBottom: 25 },
  graficoTitulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  metricas: { flexDirection: "row", justifyContent: "space-between", marginBottom: 30 },
  metrica: { width: "48%", padding: 20, borderRadius: 16, alignItems: "center" },
  valor: { fontSize: 26, fontWeight: "bold" },
  label: { marginTop: 5 },
});