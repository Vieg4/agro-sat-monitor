import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@fazendas";

export interface Fazenda {
  id: number;
  fazenda: string;
  cultura: string;
  area: string;
  localizacao: string;
}

// ======================
export async function listarFazendas(): Promise<Fazenda[]> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);

    if (!dados) return [];

    const parsed = JSON.parse(dados);

    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.log("ERRO LISTAR:", e);
    return [];
  }
}

// ======================
export async function salvarFazenda(nova: Fazenda) {
  const atuais = await listarFazendas();

  const novaFazenda = {
    ...nova,
    id: Number(nova.id), // 🔥 força number
  };

  const atualizadas = [...atuais, novaFazenda];

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(atualizadas)
  );
}

// ======================
export async function removerFazenda(id: number) {
  try {
    const atuais = await listarFazendas();

    console.log("ANTES:", atuais);

    const filtradas = atuais.filter((item) => {
      return Number(item.id) !== Number(id); // 🔥 FORÇADO
    });

    console.log("DEPOIS:", filtradas);

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(filtradas)
    );

    return true;
  } catch (e) {
    console.log("ERRO REMOVER:", e);
    return false;
  }
}

// ======================
export async function limparFazendas() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}