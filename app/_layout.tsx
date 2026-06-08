import { Drawer } from "expo-router/drawer";
import { ThemeProvider, useTheme } from "../context/ThemeContext";

// Criamos um componente interno para acessar o hook de tema
function DrawerLayout() {
  const { theme } = useTheme();

  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.background, // Dinâmico
        },
        headerTintColor: theme.text,         // Dinâmico
        drawerStyle: {
          backgroundColor: theme.card,      // Dinâmico
        },
        drawerActiveTintColor: "#60A5FA",
        drawerInactiveTintColor: theme.text, // Dinâmico
      }}
    >
      <Drawer.Screen name="dashboard" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="cadastro" options={{ title: "Cadastrar Fazenda" }} />
      <Drawer.Screen name="fazendas" options={{ title: "Fazendas" }} />
      <Drawer.Screen name="graficos" options={{ title: "Gráficos" }} />
      <Drawer.Screen name="configuracoes" options={{ title: "Configurações" }} />
      <Drawer.Screen 
        name="index" 
        options={{ 
          drawerItemStyle: { display: "none" }, 
          headerShown: false 
        }} 
      />
    </Drawer>
  );
}

export default function Layout() {
  return (
    <ThemeProvider>
      <DrawerLayout />
    </ThemeProvider>
  );
}