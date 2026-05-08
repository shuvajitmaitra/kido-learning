import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import FruitExplorerScreen from "./src/screens/FruitExplorerScreen";

export default function App() {
  return (
    <SafeAreaProvider>
      <FruitExplorerScreen />
    </SafeAreaProvider>
  );
}
