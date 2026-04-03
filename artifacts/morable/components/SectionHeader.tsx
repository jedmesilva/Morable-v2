import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { C } from "@/constants/theme";

interface Props {
  label: string;
}

export function SectionHeader({ label }: Props) {
  return (
    <Text style={styles.text}>{label}</Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: C.textMuted,
    marginBottom: 14,
  },
});
