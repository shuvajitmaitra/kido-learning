import React from "react";
import { StyleSheet, Text, View } from "react-native";

type FruitHeaderProps = {
  currentIndex: number;
  total: number;
};

export default function FruitHeader({ currentIndex, total }: FruitHeaderProps) {
  return (
    <View style={styles.hero}>
      <View>
        <Text style={styles.eyebrow}>Kido Learning</Text>
        <Text style={styles.title}>Fruit Atlas</Text>
        <Text style={styles.subtitle}>Discover bright, bite-sized fruit facts with a collectible card feel.</Text>
      </View>
      <View style={styles.progressPill}>
        <Text style={styles.progressPillText}>
          {currentIndex + 1} / {total}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 },
  eyebrow: { fontSize: 13, fontWeight: "700", letterSpacing: 1.5, textTransform: "uppercase", color: "#7F5539", marginBottom: 6 },
  title: { fontSize: 34, fontWeight: "900", color: "#1D3557" },
  subtitle: { marginTop: 8, width: "70%", fontSize: 15, lineHeight: 21, color: "#5C4B51" },
  progressPill: {
    backgroundColor: "rgba(255,255,255,0.58)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.65)",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  progressPillText: { fontSize: 15, fontWeight: "800", color: "#7F5539" },
});
