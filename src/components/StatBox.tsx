import React from "react";
import { StyleSheet, Text, View } from "react-native";

type StatBoxProps = {
  icon: string;
  label: string;
  value: string;
};

export default function StatBox({ icon, label, value }: StatBoxProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "flex-start",
    backgroundColor: "#FFF",
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F1D8C2",
  },
  icon: { fontSize: 20, marginBottom: 12 },
  label: { fontSize: 10, color: "#9C6644", textTransform: "uppercase", letterSpacing: 1 },
  value: { marginTop: 8, fontSize: 14, fontWeight: "800", color: "#1D3557" },
});
