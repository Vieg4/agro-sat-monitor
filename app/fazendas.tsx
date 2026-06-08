import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useTheme } from "../context/ThemeContext";
import { listarFazendas } from "../services/storage";

export default function Fazendas() {
  const { theme } = useTheme();
  const [fazendas, setFazendas] = useState<any[]>([]);

  // useFocusEffect é melhor que useEffect para garantir que a lista atualize
  // toda vez que você navegar de volta para esta tela.
  useFocusEffect(
    useCallback(() => {
      async function carregarDados() {
        const dados = await listarFazendas();
        setFazendas(dados);
      }
      carregarDados();
    }, [])
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.titulo, { color: theme.text }]}>
        🌱 Fazendas Cadastradas
      </Text>

      <FlatList
        data={fazendas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.nome, { color: theme.text }]}>{item.fazenda}</Text>
            <Text style={[styles.info, { color: theme.subtext }]}>🌾 Cultura: {item.cultura}</Text>
            <Text style={[styles.info, { color: theme.subtext }]}>📏 Área: {item.area} ha</Text>
            <Text style={[styles.info, { color: theme.subtext }]}>📍 Localização: {item.localizacao}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={[styles.vazio, { color: theme.subtext }]}>
            Nenhuma fazenda cadastrada.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  card: { borderRadius: 16, padding: 18, marginBottom: 15 },
  nome: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  info: { marginBottom: 5 },
  vazio: { textAlign: "center", marginTop: 50 },
});