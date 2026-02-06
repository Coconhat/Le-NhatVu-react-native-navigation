import { createContext, ReactNode, useContext, useState } from "react";
import { useColorScheme } from "react-native";

type Theme = "light" | "dark";

export const Colors = {
  light: {
    background: "#fff",
    text: "#000",
    textSecondary: "#666",
    border: "#ddd",
    cardBackground: "#fff",
    buttonBackground: "#000",
    buttonText: "#fff",
    inputBackground: "#f9f9f9",
    success: "#4caf50",
    error: "#f44336",
  },
  dark: {
    background: "#121212",
    text: "#fff",
    textSecondary: "#aaa",
    border: "#333",
    cardBackground: "#1e1e1e",
    buttonBackground: "#fff",
    buttonText: "#000",
    inputBackground: "#2a2a2a",
    success: "#66bb6a",
    error: "#ef5350",
  },
};

type ThemeContextType = {
  theme: Theme;
  colors: typeof Colors.light;
  toggleTheme: () => void;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<Theme>(systemColorScheme || "light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const colors = Colors[theme];
  const isDark = theme === "dark";

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
