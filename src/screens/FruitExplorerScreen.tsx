import React from "react";
import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

import FruitCard from "../components/FruitCard";
import FruitHeader from "../components/FruitHeader";
import FruitNavigation from "../components/FruitNavigation";
import useFruitExplorer from "../hooks/useFruitExplorer";

export default function FruitExplorerScreen() {
  const { currentFruit, direction, error, fruits, goToNext, goToPrevious, image, index, loading } = useFruitExplorer();

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!currentFruit) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No fruits available.</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#FFF8E8", "#FFD7C2", "#F4A261"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <View style={styles.safeArea}>
          <FruitHeader currentIndex={index} total={fruits.length} />
          <FruitCard
            canGoBack={fruits.length > 1}
            canGoNext={fruits.length > 1}
            direction={direction}
            fruit={currentFruit}
            image={image}
            onNext={goToNext}
            onPrevious={goToPrevious}
          />
          <FruitNavigation canGoBack={fruits.length > 1} canGoNext={fruits.length > 1} onNext={goToNext} onPrevious={goToPrevious} />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 },
  loader: { flex: 1, justifyContent: "center" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  errorText: { color: "#2D3436", fontSize: 16, textAlign: "center" },
});
