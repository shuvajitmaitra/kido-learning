import "./global.css";

import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import FruitExplorerScreen from "@/screens/FruitExplorerScreen";
import ThemedApp from "@/theme/ThemedApp";

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemedApp />
    </SafeAreaProvider>
  );
}
