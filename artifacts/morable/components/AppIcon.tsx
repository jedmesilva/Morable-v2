import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { C } from "@/constants/theme";

interface Props {
  size?: number;
  initials?: string;
}

export function UserAvatar({ size = 52, initials = "A" }: Props) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.text, { fontSize: size * 0.35 }]}>{initials}</Text>
      <View style={[styles.dot, { width: size * 0.2, height: size * 0.2, borderRadius: size * 0.1, bottom: 2, right: 2 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1a2a1a",
    borderWidth: 2,
    borderColor: C.accentBorder,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  text: {
    fontWeight: "700",
    color: C.accent,
    letterSpacing: -0.5,
  },
  dot: {
    position: "absolute",
    backgroundColor: C.accent,
    borderWidth: 2,
    borderColor: C.bg,
  },
});
