import React, { createContext, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  StatusBar,
} from "react-native";

const ThemeContext = createContext();

const lightColors = {
  background: "#ffffff",
  text: "#000000",
  card: "#f2f2f2",
};

const darkColors = {
  background: "#121212",
  text: "#ffffff",
  card: "#1e1e1e",
};

function ThemeProvider({ children }) {
  const scheme = useColorScheme();
  const theme = scheme === "dark" ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={theme}>
      <StatusBar
        barStyle={scheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={theme.background}
      />
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

function Card() {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}>
      <Text style={[styles.text, { color: theme.text }]}>tema automático</Text>
    </View>
  );
}

function Home() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Tema claro e escuro
      </Text>
      <Card />
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Home />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  card: {
    padding: 20,
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
  },
});
