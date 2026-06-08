import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext"; // 1. Importar o hook

interface Props {
  titulo: string;
  valor: string;
}

export default function InfoCard({ titulo, valor }: Props) {
  const { theme } = useTheme(); // 2. Consumir o tema

  return (
    // 3. Aplicar cores dinâmicas no estilo inline
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <Text style={[styles.titulo, { color: theme.subtext }]}>{titulo}</Text>
      <Text style={[styles.valor, { color: theme.text }]}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  titulo: {
    fontSize: 14,
  },
  valor: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5,
  },
});