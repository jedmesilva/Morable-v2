import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { C } from "@/constants/theme";
import { PROPERTIES } from "@/constants/data";
import { PropertyCard } from "@/components/PropertyCard";

export default function PropertiesScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Imóveis</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{PROPERTIES.length} ativos</Text>
        </View>
      </View>

      <View style={styles.list}>
        {PROPERTIES.map((p) => (
          <PropertyCard
            key={p.id}
            property={p}
            compact
            onPress={() => router.push({ pathname: "/property/[id]", params: { id: p.id.toString() } })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  content: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: C.textPrimary,
    letterSpacing: -0.5,
  },
  countBadge: {
    backgroundColor: C.accentBg,
    borderWidth: 1,
    borderColor: C.accentBorder,
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  countText: {
    fontSize: 13,
    fontWeight: "600",
    color: C.accent,
  },
  list: {},
});
