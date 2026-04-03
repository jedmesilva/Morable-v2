import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  Linking,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { C } from "@/constants/theme";
import { PROPERTIES, SERVICES, PROPERTY_ACTIONS } from "@/constants/data";
import { SectionHeader } from "@/components/SectionHeader";

export default function PropertyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const property = PROPERTIES.find((p) => p.id.toString() === id);

  if (!property) {
    return (
      <View style={styles.notFound}>
        <Text style={{ color: C.textSecondary }}>Imóvel não encontrado</Text>
      </View>
    );
  }

  const isResidence = property.type === "residencia";
  const typeColor = isResidence ? C.accent : "#80d4ff";
  const typeBg = isResidence ? "#0d1f0d" : "#0d1a2a";
  const typeBorder = isResidence ? "rgba(160,255,160,0.27)" : "rgba(128,212,255,0.27)";

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero image */}
      <View style={styles.hero}>
        <Image source={{ uri: property.img }} style={StyleSheet.absoluteFill} resizeMode="cover" />
        <View style={styles.heroGradient} />

        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { top: topPad + 12 }]}
        >
          <Feather name="arrow-left" size={18} color="#fff" />
        </TouchableOpacity>

        <View style={[styles.typeBadge, { top: topPad + 12, backgroundColor: typeBg, borderColor: typeBorder }]}>
          <Feather name={isResidence ? "home" : "map-pin"} size={11} color={typeColor} />
          <Text style={[styles.typeBadgeText, { color: typeColor }]}>
            {isResidence ? "Residência" : "Estadia"}
          </Text>
        </View>

        <View style={styles.heroBottom}>
          <Text style={styles.heroTitle}>{property.name}</Text>
          <View style={styles.heroAddressRow}>
            <Text style={styles.heroAddress} numberOfLines={1}>{property.address}</Text>
            <TouchableOpacity
              onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`)}
              style={styles.navBtn}
            >
              <Feather name="navigation" size={12} color="#fff" />
              <Text style={styles.navBtnText}>Navegar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Daily cost */}
      <View style={styles.section}>
        <View style={styles.costBox}>
          <Text style={styles.costLabel}>Custo diário</Text>
          <Text style={[styles.costValue, { color: typeColor }]}>{property.creditsPerDay} créditos/dia</Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.section}>
        <SectionHeader label="Ações" />
        <View style={styles.actionsGrid}>
          {PROPERTY_ACTIONS.map((action) => {
            const isUp = action.special === "upgrade";
            const isDn = action.special === "downgrade";
            const iconColor = isUp ? C.upgrade : isDn ? C.downgrade : C.accent;
            const iconBg = isUp ? C.upgradeBg : isDn ? C.downgradeBg : C.accentBg;
            const iconBorder = isUp ? C.upgradeBorder : isDn ? C.downgradeBorder : C.accentBorder;
            return (
              <TouchableOpacity key={action.label} style={styles.actionItem} activeOpacity={0.7}>
                <View style={[styles.actionIcon, { backgroundColor: iconBg, borderColor: iconBorder }]}>
                  <Feather name={action.icon as any} size={22} color={iconColor} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Services */}
      <View style={styles.section}>
        <SectionHeader label="Serviços" />
        <View style={styles.serviceGroups}>
          {SERVICES.map((group) => (
            <View key={group.category} style={styles.serviceGroup}>
              <Text style={styles.serviceGroupLabel}>{group.category}</Text>
              <View style={styles.servicesGrid}>
                {group.items.map((item) => (
                  <TouchableOpacity key={item.label} style={styles.serviceItem} activeOpacity={0.7}>
                    <View style={styles.serviceIcon}>
                      <Feather name={item.icon as any} size={20} color={C.textSecondary} />
                    </View>
                    <Text style={styles.serviceLabel}>{item.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },
  notFound: {
    flex: 1,
    backgroundColor: C.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    height: 280,
    position: "relative",
    overflow: "hidden",
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  backBtn: {
    position: "absolute",
    left: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 12,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  typeBadge: {
    position: "absolute",
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  heroBottom: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -0.6,
    lineHeight: 30,
    marginBottom: 8,
  },
  heroAddressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  heroAddress: {
    flex: 1,
    fontSize: 13,
    color: "rgba(255,255,255,0.55)",
  },
  navBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  navBtnText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#fff",
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  costBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 4,
  },
  costLabel: {
    fontSize: 13,
    color: C.textSecondary,
  },
  costValue: {
    fontSize: 17,
    fontWeight: "700",
  },
  actionsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionItem: {
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  actionIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: C.textSecondary,
    textAlign: "center",
  },
  serviceGroups: {
    gap: 24,
  },
  serviceGroup: {},
  serviceGroupLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: C.textSecondary,
    marginBottom: 12,
  },
  servicesGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  serviceItem: {
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  serviceIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: C.textMuted,
    textAlign: "center",
  },
});
