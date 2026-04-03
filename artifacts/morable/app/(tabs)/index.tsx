import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";

import { C } from "@/constants/theme";
import { USER, PLAN, PROPERTIES } from "@/constants/data";
import { UserAvatar } from "@/components/AppIcon";
import { CreditsCard } from "@/components/CreditsCard";
import { PropertyCard } from "@/components/PropertyCard";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: Platform.OS === "web" ? 34 + 84 : insets.bottom + 90 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <UserAvatar size={52} initials={USER.initials} />
        <View>
          <Text style={styles.greeting}>Olá,</Text>
          <Text style={styles.name}>{USER.name}!</Text>
        </View>
        <TouchableOpacity style={styles.notifBtn}>
          <Feather name="bell" size={22} color={C.accent} />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Credits card */}
      <View style={styles.section}>
        <CreditsCard onViewDetails={() => router.push("/plan")} />
      </View>

      {/* Properties */}
      <View style={styles.section}>
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Meus imóveis</Text>
          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>{PROPERTIES.length} ativos</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.propertyScroll}
          snapToInterval={286}
          decelerationRate="fast"
        >
          {PROPERTIES.map((p) => (
            <View key={p.id} style={styles.propertyWrapper}>
              <PropertyCard
                property={p}
                onPress={() => router.push({ pathname: "/property/[id]", params: { id: p.id.toString() } })}
              />
            </View>
          ))}
        </ScrollView>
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
    gap: 14,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 13,
    color: C.textSecondary,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: C.textPrimary,
    letterSpacing: -0.4,
  },
  notifBtn: {
    marginLeft: "auto",
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notifDot: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.accent,
    borderWidth: 1.5,
    borderColor: C.bg,
  },
  section: {
    marginBottom: 28,
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: C.textPrimary,
    letterSpacing: -0.3,
  },
  activeBadge: {
    backgroundColor: C.accentBg,
    borderWidth: 1,
    borderColor: C.accentBorder,
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  activeBadgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: C.accent,
  },
  propertyScroll: {
    gap: 14,
    paddingRight: 20,
  },
  propertyWrapper: {
    width: 270,
  },
});
