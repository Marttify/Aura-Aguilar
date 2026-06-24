import {createContext, useContext, useEffect} from "react";

const ThemeContext = createContext();

const theme = {
  colors: {
    primary: "#111827", // Gris oscuro premium
    primaryLight: "#374151",
    primaryDark: "#030712",

    background: "#F9FAFB",
    surface: "#FFFFFF",

    textPrimary: "#111827",
    textSecondary: "#6B7280",

    border: "#E5E7EB",

    success: "#16A34A",
    warning: "#F59E0B",
    danger: "#DC2626",

    accent: "#2563EB", // Azul institucional
  },

  navbar: {
    dark: "rgba(17,24,39,0.95)",
    light: "rgba(31,41,55,0.92)",
    hover: "rgba(255,255,255,0.08)",
  },
};

export const ThemeProvider = ({children}) => {
  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--color-primary", theme.colors.primary);
    root.style.setProperty("--color-primary-light", theme.colors.primaryLight);
    root.style.setProperty("--color-primary-dark", theme.colors.primaryDark);

    root.style.setProperty("--color-background", theme.colors.background);
    root.style.setProperty("--color-surface", theme.colors.surface);

    root.style.setProperty("--color-text-primary", theme.colors.textPrimary);
    root.style.setProperty("--color-text-secondary", theme.colors.textSecondary);

    root.style.setProperty("--color-border", theme.colors.border);

    root.style.setProperty("--color-accent", theme.colors.accent);

    root.style.setProperty("--navbar-dark", theme.navbar.dark);
    root.style.setProperty("--navbar-light", theme.navbar.light);
    root.style.setProperty("--navbar-hover", theme.navbar.hover);
    
    root.style.setProperty("--color-success", theme.colors.success);
    root.style.setProperty("--color-warning",theme.colors.warning);
    root.style.setProperty("--color-danger",theme.colors.danger);
  }, []);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);