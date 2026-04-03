import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { C } from "@/constants/theme";
import { PLAN, PROPERTIES } from "@/constants/data";

interface Props {
  onViewDetails?: () => void;
}

export function CreditsCard({ onViewDetails }: Props) {
  const totalPerDay = PROPERTIES.reduce((s, p) => s + p.creditsPerDay, 0);
  const daysLeft = Math.floor(PLAN.balance / totalPerDay);
  const isLow = daysLeft < 7;
  const pct = Math.min((PLAN.balance / PLAN.rechargePerMonth) * 100, 100);

  return (
    <View style={[styles.card, { borderColor: isLow ? "rgba(255,102,68,0.27)" : C.border }]}>
      <View style={styles.glowTop} />

      <Text style={styles.label}>Saldo de créditos</Text>
      <View style={styles.balanceRow}>
        <Text style={[styles.balance, { color: isLow ? "#ff9966" : C.accent }]}>
          {PLAN.balance.toLocaleString("pt-BR")}
        </Text>
        <View style={[styles.badge, { backgroundColor: isLow ? "rgba(255,68,0,0.07)" : C.accentBg, borderColor: isLow ? "rgba(255,102,68,0.2)" : C.accentBorder }]}>
          <Text style={[styles.badgeText, { color: isLow ? C.dangerSoft : C.accent }]}>Créditos Morable</Text>
        </View>
      </View>

      <Text style={styles.subText}>
        {totalPerDay} cr/dia com os imóveis ativos
        <Text style={{ color: isLow ? C.dangerSoft : C.textSecondary, fontWeight: "600" }}>  · ~{daysLeft} dias</Text>
      </Text>

      <View style={styles.planRow}>
        <Text style={styles.planLabel}>Plano</Text>
        <Text style={styles.planValue}>{PLAN.name} · {PLAN.rechargePerMonth.toLocaleString("pt-BR")} cr/mês</Text>
      </View>

      <View style={styles.barRow}>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, {
            width: `${Math.max(pct, 2)}%` as any,
            backgroundColor: isLow ? "#ff7744" : C.accent,
          }]} />
        </View>
        <Text style={[styles.pct, { color: isLow ? C.dangerSoft : C.accent }]}>{Math.round(pct)}%</Text>
      </View>

      {isLow && (
        <View style={styles.alert}>
          <View style={styles.alertHeader}>
            <Feather name="alert-triangle" size={14} color={C.dangerSoft} />
            <Text style={styles.alertTitle}>Saldo baixo</Text>
          </View>
          <Text style={styles.alertText}>
            Seu saldo cobre apenas <Text style={{ color: "#fff", fontWeight: "700" }}>{daysLeft} dias</Text> de uso.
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

      {onViewDetails && (
        <TouchableOpacity onPress={onViewDetails} style={styles.detailsBtn}>
          <Text style={styles.detailsBtnText}>Ver detalhes do plano</Text>
          <Feather name="arrow-right" size={16} color={C.textPrimary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1c1c1c",
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
    overflow: "hidden",
    position: "relative",
  },
  glowTop: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(160,255,160,0.04)",
  },
  label: {
    fontSize: 13,
    color: C.textSecondary,
    marginBottom: 4,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 6,
    flexWrap: "wrap",
  },
  balance: {
    fontSize: 44,
    fontWeight: "800",
    letterSpacing: -2,
    lineHeight: 50,
  },
  badge: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  subText: {
    fontSize: 12,
    color: C.textMuted,
    marginBottom: 20,
  },
  planRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  planLabel: {
    fontSize: 13,
    color: C.textSecondary,
  },
  planValue: {
    fontSize: 13,
    fontWeight: "600",
    color: C.textPrimary,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  barTrack: {
    flex: 1,
    height: 8,
    borderRadius: 99,
    backgroundColor: "#2a2a2a",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 99,
  },
  pct: {
    fontSize: 13,
    fontWeight: "700",
    minWidth: 36,
    textAlign: "right",
  },
  alert: {
    backgroundColor: C.dangerBg,
    borderWidth: 1,
    borderColor: C.dangerBorder,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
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
  detailsBtn: {
    width: "100%",
    backgroundColor: "#232323",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  detailsBtnText: {
    fontSize: 15,
    fontWeight: "600",
    color: C.textPrimary,
  },
});
