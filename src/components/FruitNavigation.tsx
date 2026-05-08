import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type FruitNavigationProps = {
  canGoBack: boolean;
  canGoNext: boolean;
  onNext: () => void;
  onPrevious: () => void;
};

export default function FruitNavigation({ canGoBack, canGoNext, onNext, onPrevious }: FruitNavigationProps) {
  return (
    <View style={styles.nav}>
      <TouchableOpacity disabled={!canGoBack} onPress={onPrevious} style={[styles.navBtn, !canGoBack && styles.disabledButton]}>
        <Text style={styles.navBtnText}>Previous</Text>
      </TouchableOpacity>

      <TouchableOpacity disabled={!canGoNext} onPress={onNext} style={[styles.navBtnPrimary, !canGoNext && styles.disabledButton]}>
        <LinearGradient colors={["#1D3557", "#457B9D"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.navBtnGradient}>
          <Text style={styles.navBtnTextPrimary}>Next Card</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: { flexDirection: "row", gap: 14, marginTop: 18 },
  navBtn: {
    width: "50%",
    backgroundColor: "rgba(255,255,255,0.72)",
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  navBtnPrimary: { flex: 1.6, height: 58, borderRadius: 18, overflow: "hidden" },
  navBtnGradient: { flex: 1, justifyContent: "center", alignItems: "center" },
  navBtnText: { fontWeight: "800", color: "#7F5539" },
  navBtnTextPrimary: { fontWeight: "800", color: "#FFF8E8", fontSize: 16, letterSpacing: 0.4 },
  disabledButton: { opacity: 0.45 },
});
