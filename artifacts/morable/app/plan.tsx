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
import { PLAN, PROPERTIES } from "@/constants/data";
import { SectionHeader } from "@/components/SectionHeader";

export default function PlanScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const totalPerDay = PROPERTIES.reduce((s, p) => s + p.creditsPerDay, 0);
  const totalPerMonth = totalPerDay * 30;
  const daysLeft = Math.floor(PLAN.balance / totalPerDay);
  const isLow = daysLeft < 7;
  const pct = Math.min((PLAN.balance / PLAN.rechargePerMonth) * 100, 100);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={18} color={C.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerSub}>Meu plano</Text>
          <Text style={styles.headerTitle}>{PLAN.name}</Text>
        </View>
      </View>

      {/* Balance card */}
      <View style={[styles.card, { borderColor: isLow ? "rgba(255,102,68,0.27)" : C.border }]}>
        <View style={styles.cardGlow} />
        <Text style={styles.cardLabel}>Saldo atual</Text>
        <View style={styles.balanceRow}>
          <Text style={[styles.balance, { color: isLow ? "#ff9966" : C.accent }]}>
            {PLAN.balance.toLocaleString("pt-BR")}
          </Text>
          <Text style={styles.balanceUnit}>créditos</Text>
          <View style={[styles.daysBadge, { backgroundColor: isLow ? C.dangerBg : "transparent", borderWidth: isLow ? 1 : 0, borderColor: C.dangerBorder }]}>
            <Text style={[styles.daysText, { color: isLow ? C.dangerSoft : C.textMuted }]}>~{daysLeft} dias</Text>
          </View>
        </View>

        <View style={styles.barRow}>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${Math.max(pct, 2)}%` as any, backgroundColor: isLow ? "#ff7744" : C.accent }]} />
          </View>
          <Text style={[styles.pct, { color: isLow ? C.dangerSoft : C.accent }]}>{Math.round(pct)}%</Text>
        </View>

        <View style={styles.statsRow}>
          {[
            { label: "Recarga mensal", value: `${PLAN.rechargePerMonth.toLocaleString("pt-BR")} cr` },
            { label: "Próxima recarga", value: PLAN.renewalDate },
          ].map((s) => (
            <View key={s.label} style={styles.statBox}>
              <Text style={styles.statLabel}>{s.label}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
            </View>
          ))}
        </View>

        {isLow && (
          <View style={styles.alert}>
            <View style={styles.alertHeader}>
              <Feather name="alert-triangle" size={14} color={C.dangerSoft} />
              <Text style={styles.alertTitle}>Saldo baixo</Text>
            </View>
            <Text style={styles.alertText}>
              Seu saldo cobre apenas <Text style={{ color: "#fff", fontWeight: "700" }}>{daysLeft} dias</Text> com os imóveis ativos.
            </Text>
            <View style={styles.alertBtns}>
              {[
                { label: "Upgrade de plano", color: C.upgrade, bg: C.upgradeBg, border: C.upgradeBorder },
                { label: "Imóvel mais barato", color: C.downgrade, bg: C.downgradeBg, border: C.downgradeBorder },
                { label: "Créditos avulsos", color: C.accent, bg: C.accentBg, border: C.accentBorder },
              ].map((btn) => (
                <TouchableOpacity key={btn.label} style={[styles.alertBtn, { backgroundColor: btn.bg, borderColor: btn.border }]}>
                  <Text style={[styles.alertBtnText, { color: btn.color }]}>{btn.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Add credits button */}
      <TouchableOpacity style={styles.addCreditsBtn}>
        <Feather name="dollar-sign" size={18} color={C.accent} />
        <Text style={styles.addCreditsBtnText}>Adicionar créditos</Text>
      </TouchableOpacity>

      {/* Property consumption */}
      <View style={styles.section}>
        <SectionHeader label="Consumo por imóvel" />
        <View style={styles.propertiesList}>
          {PROPERTIES.map((p) => {
            const isRes = p.type === "residencia";
            const color = isRes ? C.accent : "#80d4ff";
            const bg = isRes ? "#0d1f0d" : "#0d1a2a";
            const border = isRes ? "rgba(160,255,160,0.2)" : "rgba(128,212,255,0.2)";
            const monthly = p.creditsPerDay * 30;
            const sharePct = Math.round((monthly / PLAN.rechargePerMonth) * 100);
            return (
              <View key={p.id} style={styles.propBox}>
                <View style={styles.propBoxHeader}>
                  <View style={[styles.propIcon, { backgroundColor: bg, borderColor: border }]}>
                    <Feather name={isRes ? "home" : "map-pin"} size={16} color={color} />
                  </View>
                  <View style={styles.propInfo}>
                    <Text style={styles.propName}>{p.name}</Text>
                    <Text style={styles.propCity}>{p.city}</Text>
                  </View>
                  <View style={styles.propCredits}>
                    <Text style={[styles.propCreditsVal, { color }]}>{p.creditsPerDay} cr/dia</Text>
                    <Text style={styles.propCreditsMonth}>{monthly.toLocaleString("pt-BR")} cr/mês</Text>
                  </View>
                </View>
                <View style={styles.propBarRow}>
                  <View style={styles.propBarTrack}>
                    <View style={[styles.propBarFill, { width: `${sharePct}%` as any, backgroundColor: color }]} />
                  </View>
                  <Text style={styles.propPct}>{sharePct}%</Text>
                </View>
              </View>
            );
          })}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total mensal estimado</Text>
            <Text style={styles.totalValue}>{totalPerMonth.toLocaleString("pt-BR")} cr/mês</Text>
          </View>
        </View>
      </View>

      {/* Manage */}
      <View style={styles.section}>
        <SectionHeader label="Gerenciar" />
        <View style={styles.manageList}>
          <TouchableOpacity onPress={() => router.push("/plans")} style={styles.manageBtn}>
            <View style={styles.manageBtnLeft}>
              <Feather name="layers" size={18} color={C.textSecondary} />
              <Text style={styles.manageBtnText}>Trocar de plano</Text>
            </View>
            <Feather name="chevron-right" size={16} color={C.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/history")} style={styles.manageBtn}>
            <View style={styles.manageBtnLeft}>
              <Feather name="clock" size={18} color={C.textSecondary} />
              <Text style={styles.manageBtnText}>Histórico de consumo</Text>
            </View>
            <Feather name="chevron-right" size={16} color={C.textMuted} />
          </TouchableOpacity>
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
  card: {
    backgroundColor: "#1c1c1c",
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
    overflow: "hidden",
    position: "relative",
    marginBottom: 12,
  },
  cardGlow: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(160,255,160,0.04)",
  },
  cardLabel: {
    fontSize: 12,
    color: C.textSecondary,
    marginBottom: 4,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
  },
  balance: {
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: -2,
    lineHeight: 50,
  },
  balanceUnit: {
    fontSize: 13,
    color: C.textMuted,
  },
  daysBadge: {
    marginLeft: "auto",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  daysText: {
    fontSize: 12,
    fontWeight: "600",
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  barTrack: {
    flex: 1,
    height: 6,
    borderRadius: 99,
    backgroundColor: "#2a2a2a",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 99,
  },
  pct: {
    fontSize: 12,
    fontWeight: "700",
    minWidth: 34,
    textAlign: "right",
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 0,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    padding: 12,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    color: C.textMuted,
    marginBottom: 3,
  },
  statValue: {
    fontSize: 13,
    fontWeight: "700",
    color: C.textPrimary,
  },
  alert: {
    backgroundColor: C.dangerBg,
    borderWidth: 1,
    borderColor: C.dangerBorder,
    borderRadius: 14,
    padding: 14,
    marginTop: 16,
  },
  alertHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  alertTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: C.dangerSoft,
  },
  alertText: {
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  alertBtns: {
    flexDirection: "row",
    gap: 8,
  },
  alertBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 6,
    alignItems: "center",
  },
  alertBtnText: {
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 16,
  },
  addCreditsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    backgroundColor: C.accentBg,
    borderWidth: 1,
    borderColor: C.accentBorder,
    borderRadius: 16,
    marginBottom: 28,
  },
  addCreditsBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: C.accent,
  },
  section: {
    marginBottom: 28,
  },
  propertiesList: {
    gap: 8,
  },
  propBox: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 14,
  },
  propBoxHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  propIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  propInfo: {
    flex: 1,
  },
  propName: {
    fontSize: 14,
    fontWeight: "600",
    color: C.textPrimary,
    marginBottom: 2,
  },
  propCity: {
    fontSize: 11,
    color: C.textMuted,
  },
  propCredits: {
    alignItems: "flex-end",
  },
  propCreditsVal: {
    fontSize: 14,
    fontWeight: "700",
  },
  propCreditsMonth: {
    fontSize: 11,
    color: C.textMuted,
    marginTop: 1,
  },
  propBarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  propBarTrack: {
    flex: 1,
    height: 4,
    borderRadius: 99,
    backgroundColor: "#2a2a2a",
    overflow: "hidden",
  },
  propBarFill: {
    height: "100%",
    borderRadius: 99,
  },
  propPct: {
    fontSize: 11,
    fontWeight: "600",
    color: C.textMuted,
    minWidth: 30,
    textAlign: "right",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    paddingHorizontal: 16,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
  },
  totalLabel: {
    fontSize: 13,
    color: C.textSecondary,
  },
  totalValue: {
    fontSize: 14,
    fontWeight: "700",
    color: C.textPrimary,
  },
  manageList: {
    gap: 10,
  },
  manageBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
  },
  manageBtnLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  manageBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: C.textPrimary,
  },
});
