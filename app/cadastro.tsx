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
import { useTheme } from "../context/ThemeContext";

export default function Cadastro() {
  const { theme, darkMode } = useTheme();

  const [fazenda, setFazenda] = useState("");
  const [cultura, setCultura] = useState("");
  const [area, setArea] = useState("");
  const [localizacao, setLocalizacao] = useState("");
  
  const [erros, setErros] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validar = () => {
    let novosErros: Record<string, string> = {};
    if (fazenda.trim().length < 3) novosErros.fazenda = "Mínimo 3 caracteres.";
    if (!cultura.trim()) novosErros.cultura = "Campo obrigatório.";
    if (isNaN(Number(area)) || Number(area) <= 0) novosErros.area = "Insira uma área válida (>0).";
    if (localizacao.trim().length < 5) novosErros.localizacao = "Endereço muito curto.";

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const salvar = async () => {
    if (!validar()) return;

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
      setErros({});
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar.");
    } finally {
      setLoading(false);
    }
  };

  const CampoErro = ({ campo }: { campo: string }) => 
    erros[campo] ? <Text style={styles.erroTexto}>{erros[campo]}</Text> : null;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <Text style={styles.icon}>🛰️🌱</Text>
        <Text style={[styles.titulo, { color: theme.text }]}>AgroSat Monitor</Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.text }]}>🚜 Nome da Fazenda</Text>
        <TextInput
          placeholder="Ex: Fazenda Boa Vista"
          placeholderTextColor={theme.subtext}
          style={[styles.input, { backgroundColor: theme.input, color: theme.text, borderColor: erros.fazenda ? "#ef4444" : "#2B3B63" }]}
          value={fazenda}
          onChangeText={setFazenda}
        />
        <CampoErro campo="fazenda" />

        <Text style={[styles.label, { color: theme.text }]}>🌾 Cultura</Text>
        <TextInput
          placeholder="Ex: Soja, Milho"
          placeholderTextColor={theme.subtext}
          style={[styles.input, { backgroundColor: theme.input, color: theme.text, borderColor: erros.cultura ? "#ef4444" : "#2B3B63" }]}
          value={cultura}
          onChangeText={setCultura}
        />
        <CampoErro campo="cultura" />

        <Text style={[styles.label, { color: theme.text }]}>📏 Área Plantada (ha)</Text>
        <TextInput
          placeholder="Ex: 250"
          placeholderTextColor={theme.subtext}
          keyboardType="numeric"
          style={[styles.input, { backgroundColor: theme.input, color: theme.text, borderColor: erros.area ? "#ef4444" : "#2B3B63" }]}
          value={area}
          onChangeText={setArea}
        />
        <CampoErro campo="area" />

        <Text style={[styles.label, { color: theme.text }]}>📍 Localização</Text>
        <TextInput
          placeholder="Ex: Ribeirão Preto - SP"
          placeholderTextColor={theme.subtext}
          style={[styles.input, { backgroundColor: theme.input, color: theme.text, borderColor: erros.localizacao ? "#ef4444" : "#2B3B63" }]}
          value={localizacao}
          onChangeText={setLocalizacao}
        />
        <CampoErro campo="localizacao" />

        <TouchableOpacity style={styles.botao} onPress={salvar} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.textoBotao}>Salvar Propriedade</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: "center", paddingTop: 30, marginBottom: 20 },
  icon: { fontSize: 50 },
  titulo: { fontSize: 30, fontWeight: "bold", marginTop: 10 },
  card: { marginHorizontal: 20, borderRadius: 20, padding: 20 },
  label: { marginBottom: 8, marginTop: 12, fontWeight: "600" },
  input: { padding: 15, borderRadius: 12, borderWidth: 1 },
  botao: { backgroundColor: "#2563EB", padding: 18, borderRadius: 14, marginTop: 25 },
  textoBotao: { color: "#FFFFFF", textAlign: "center", fontWeight: "bold", fontSize: 16 },
  erroTexto: { color: "#ef4444", fontSize: 12, marginTop: 5, fontWeight: "500" }
});