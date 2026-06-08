import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { salvarFazenda } from "../services/storage";
import { useTheme } from "../context/ThemeContext"; // Importação do hook de tema

export default function Cadastro() {
  const { theme, darkMode } = useTheme(); // Acessando o tema global
  const [fazenda, setFazenda] = useState("");
  const [cultura, setCultura] = useState("");
  const [area, setArea] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  const [loading, setLoading] = useState(false);

  const salvar = async () => {
    if (!fazenda.trim() || !cultura.trim() || !area.trim() || !localizacao.trim()) {
      Alert.alert("Campos obrigatórios", "Preencha todos os campos.");
      return;
    }
    if (isNaN(Number(area))) {
      Alert.alert("Área inválida", "Informe apenas números.");
      return;
    }
    try {
      setLoading(true);
      const novaFazenda = {
        id: Date.now(),
        fazenda,
        cultura,
        area,
        localizacao,
        dataCadastro: new Date().toLocaleDateString("pt-BR"),
      };
      await salvarFazenda(novaFazenda as any);
      Alert.alert("Sucesso", "Propriedade cadastrada com sucesso!");
      setFazenda(""); setCultura(""); setArea(""); setLocalizacao("");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.header}>
        <Text style={styles.icon}>🛰️🌱</Text>
        <Text style={[styles.titulo, { color: theme.text }]}>AgroSat Monitor</Text>
        <Text style={[styles.subtitulo, { color: theme.subtext }]}>Cadastro de Propriedades</Text>
      </View>

      <View style={[styles.statusCard, { backgroundColor: theme.card, borderColor: darkMode ? "#1D4ED8" : "#E5E7EB" }]}>
        <Text style={[styles.statusTitulo, { color: theme.text }]}>📡 Status dos Satélites</Text>
        <Text style={{ color: "#22c55e" }}>🟢 Conectado</Text>
        <Text style={{ color: theme.subtext }}>Atualização: Tempo Real</Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.text }]}>🚜 Nome da Fazenda</Text>
        <TextInput
          placeholder="Ex: Fazenda Boa Vista"
          placeholderTextColor={theme.subtext}
          style={[styles.input, { backgroundColor: theme.input, color: theme.text }]}
          value={fazenda}
          onChangeText={setFazenda}
        />

        <Text style={[styles.label, { color: theme.text }]}>🌾 Cultura</Text>
        <TextInput
          placeholder="Ex: Soja, Milho, Café"
          placeholderTextColor={theme.subtext}
          style={[styles.input, { backgroundColor: theme.input, color: theme.text }]}
          value={cultura}
          onChangeText={setCultura}
        />

        <Text style={[styles.label, { color: theme.text }]}>📏 Área Plantada (ha)</Text>
        <TextInput
          placeholder="Ex: 250"
          placeholderTextColor={theme.subtext}
          keyboardType="numeric"
          style={[styles.input, { backgroundColor: theme.input, color: theme.text }]}
          value={area}
          onChangeText={setArea}
        />

        <Text style={[styles.label, { color: theme.text }]}>📍 Localização</Text>
        <TextInput
          placeholder="Ex: Ribeirão Preto - SP"
          placeholderTextColor={theme.subtext}
          style={[styles.input, { backgroundColor: theme.input, color: theme.text }]}
          value={localizacao}
          onChangeText={setLocalizacao}
        />

        <TouchableOpacity style={styles.botao} onPress={salvar} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.textoBotao}>Salvar Propriedade</Text>}
        </TouchableOpacity>
      </View>

      <View style={[styles.infoCard, { backgroundColor: theme.card }]}>
        <Text style={[styles.infoTitulo, { color: theme.text }]}>ℹ️ Informações</Text>
        <Text style={[styles.infoTexto, { color: theme.subtext }]}>
          Os dados cadastrados serão utilizados para monitoramento agrícola via imagens de satélite.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", paddingTop: 30, marginBottom: 20 },
  icon: { fontSize: 50 },
  titulo: { fontSize: 30, fontWeight: "bold", marginTop: 10 },
  subtitulo: { marginTop: 5 },
  statusCard: { marginHorizontal: 20, borderRadius: 16, padding: 18, marginBottom: 15, borderWidth: 1 },
  statusTitulo: { fontWeight: "bold", marginBottom: 8 },
  card: { marginHorizontal: 20, borderRadius: 20, padding: 20 },
  label: { marginBottom: 8, marginTop: 12, fontWeight: "600" },
  input: { padding: 15, borderRadius: 12, borderWidth: 1, borderColor: "#2B3B63" },
  botao: { backgroundColor: "#2563EB", padding: 18, borderRadius: 14, marginTop: 25 },
  textoBotao: { color: "#FFFFFF", textAlign: "center", fontWeight: "bold", fontSize: 16 },
  infoCard: { marginHorizontal: 20, marginTop: 15, borderRadius: 20, padding: 20 },
  infoTitulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  infoTexto: { lineHeight: 22 },
});