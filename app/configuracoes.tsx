import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext";
import { listarFazendas, removerFazenda } from "../services/storage";

export default function Configuracoes() {
  const { darkMode, toggleTheme, theme } = useTheme();
  const [fazendas, setFazendas] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const dados = await listarFazendas();
        setFazendas(dados);
      }
      carregar();
    }, [])
  );

  return (
    // Aplicamos a cor de fundo dinâmica aqui
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.titulo, { color: theme.text }]}>⚙️ Configurações</Text>
        <Text style={[styles.subtitulo, { color: theme.subtext }]}>Gerencie suas fazendas e sistema</Text>
      </View>

      {/* Card Aparência */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitulo, { color: theme.text }]}>🎨 Aparência</Text>
        <View style={styles.linha}>
          <Text style={{ color: theme.text }}>Modo Escuro</Text>
          <Switch value={darkMode} onValueChange={toggleTheme} />
        </View>
      </View>

      {/* Card Sistema */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitulo, { color: theme.text }]}>📡 Sistema</Text>
        <Text style={[styles.info, { color: theme.subtext }]}>🚜 Total de fazendas: {fazendas.length}</Text>
      </View>

      {/* Card Fazendas */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.cardTitulo, { color: theme.text }]}>🚜 Fazendas Cadastradas</Text>
        {fazendas.length === 0 ? (
          <Text style={[styles.info, { color: theme.subtext }]}>Nenhuma fazenda cadastrada.</Text>
        ) : (
          fazendas.map((fazenda) => (
            <View key={String(fazenda.id)} style={[styles.fazendaCard, { backgroundColor: darkMode ? "#1A2745" : "#E5E7EB" }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.nomeFazenda, { color: theme.text }]}>{fazenda.fazenda}</Text>
                <Text style={{ color: "#FACC15", fontSize: 12 }}>ID: {String(fazenda.id)}</Text>
                <Text style={[styles.info, { color: theme.subtext }]}>🌾 {fazenda.cultura}</Text>
                <Text style={[styles.info, { color: theme.subtext }]}>📏 {fazenda.area} ha</Text>
              </View>

              <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={async () => {
                  await removerFazenda(fazenda.id);
                  setFazendas((prev) => prev.filter((f) => f.id !== fazenda.id));
                  Alert.alert("Sucesso", "Fazenda removida.");
                }}
              >
                <Text style={styles.textoBotao}>Excluir</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { marginBottom: 20 },
  titulo: { fontSize: 28, fontWeight: "bold" },
  subtitulo: { },
  card: { borderRadius: 18, padding: 20, marginBottom: 15 },
  cardTitulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  linha: { flexDirection: "row", justifyContent: "space-between" },
  info: { marginTop: 4 },
  fazendaCard: { padding: 15, borderRadius: 12, marginTop: 10, flexDirection: "row" },
  nomeFazenda: { fontSize: 16, fontWeight: "bold" },
  botaoExcluir: { backgroundColor: "#DC2626", padding: 10, borderRadius: 10, height: 40, alignSelf: "center" },
  textoBotao: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});