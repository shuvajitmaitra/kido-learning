import { useEffect } from "react";
import { View } from "react-native";
import { useColorScheme, vars } from "nativewind";

import FruitExplorerScreen from "@/screens/FruitExplorerScreen";
import { ThemeProvider, useTheme } from "@/theme/ThemeContext";

const ThemedAppContent = () => {
  const { colors, colorScheme } = useTheme();
  const { setColorScheme } = useColorScheme();

  useEffect(() => {
    setColorScheme(colorScheme);
  }, [setColorScheme, colorScheme]);

  return (
    <View
      className="flex-1 bg-background"
      style={vars({
        "--background": colors.background,
        "--foreground": colors.foreground,
        "--card": colors.card,
        "--card-foreground": colors.cardForeground,
        "--popover": colors.popover,
        "--popover-foreground": colors.popoverForeground,
        "--primary": colors.primary,
        "--primary-foreground": colors.primaryForeground,
        "--secondary": colors.secondary,
        "--secondary-foreground": colors.secondaryForeground,
        "--muted": colors.muted,
        "--muted-foreground": colors.mutedForeground,
        "--accent": colors.accent,
        "--accent-foreground": colors.accentForeground,
        "--destructive": colors.destructive,
        "--destructive-foreground": colors.destructiveForeground,
        "--border": colors.border,
        "--input": colors.input,
        "--ring": colors.ring,
      })}
    >
      <FruitExplorerScreen />
    </View>
  );
};

const ThemedApp = () => {
  return (
    <ThemeProvider>
      <ThemedAppContent />
    </ThemeProvider>
  );
};

export default ThemedApp;
