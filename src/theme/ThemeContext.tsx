import React, { createContext, useContext, useMemo } from "react";
import { useColorScheme } from "nativewind";

import { darkColors, lightColors, TThemeColors } from "./colors";

type ColorScheme = "light" | "dark" | "system";

interface ThemeContextValue {
  colors: TThemeColors;
  colorScheme: ColorScheme;
  isDark: boolean;
  toggleColorScheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const theme: ColorScheme = colorScheme ?? "light";
  const isDark = theme === "dark";

  const value = useMemo<ThemeContextValue>(
    () => ({
      colors: isDark ? darkColors : lightColors,
      colorScheme: theme,
      isDark,
      toggleColorScheme,
    }),
    [colorScheme, isDark, toggleColorScheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
