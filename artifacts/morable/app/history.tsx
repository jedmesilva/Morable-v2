import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { C } from "@/constants/theme";
import { PLAN, CREDIT_HISTORY } from "@/constants/data";

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={18} color={C.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerSub}>Plano {PLAN.name}</Text>
          <Text style={styles.headerTitle}>Histórico</Text>
        </View>
      </View>

      <View style={styles.list}>
        {CREDIT_HISTORY.map((entry, i) => {
          const isRecarga = entry.type === "recarga";
          const isRes = entry.type === "residencia";
          const iconColor = isRecarga ? C.accent : isRes ? "#80c8ff" : "#c084fc";
          const iconBg = isRecarga ? C.accentBg : isRes ? "#0d1a2a" : "#1a0d2a";
          const iconBorder = isRecarga ? C.accentBorder : isRes ? "rgba(128,200,255,0.2)" : "rgba(192,132,252,0.2)";
          const iconName: any = isRecarga ? "dollar-sign" : isRes ? "home" : "map-pin";

          return (
            <View key={entry.id} style={[styles.entry, { backgroundColor: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)" }]}>
              <View style={[styles.entryIcon, { backgroundColor: iconBg, borderColor: iconBorder }]}>
                <Feather name={iconName} size={16} color={iconColor} />
              </View>
              <View style={styles.entryInfo}>
                <Text style={styles.entryName}>{entry.property}</Text>
                <Text style={styles.entryDate}>{entry.date}</Text>
              </View>
              <View style={styles.entryRight}>
                <Text style={[styles.entryCredits, { color: isRecarga ? C.accent : C.textPrimary }]}>
                  {isRecarga ? "+" : ""}{entry.credits.toLocaleString("pt-BR")}
                </Text>
                <Text style={styles.entryBalance}>saldo {entry.balance.toLocaleString("pt-BR")}</Text>
              </View>
            </View>
          );
        })}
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
  backBtn: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerSub: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: C.textMuted,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: C.textPrimary,
    letterSpacing: -0.3,
  },
  list: {
    gap: 2,
  },
  entry: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  entryIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  entryInfo: {
    flex: 1,
  },
  entryName: {
    fontSize: 13,
    fontWeight: "500",
    color: C.textPrimary,
    marginBottom: 2,
  },
  entryDate: {
    fontSize: 11,
    color: C.textMuted,
  },
  entryRight: {
    alignItems: "flex-end",
  },
  entryCredits: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 1,
  },
  entryBalance: {
    fontSize: 10,
    color: C.textMuted,
  },
});
