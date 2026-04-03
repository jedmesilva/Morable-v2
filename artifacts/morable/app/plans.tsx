import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

import { C } from "@/constants/theme";
import { PLAN, AVAILABLE_PLANS, PLAN_BENEFITS, PROPERTIES } from "@/constants/data";
import { SectionHeader } from "@/components/SectionHeader";

const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH = Math.min(SCREEN_WIDTH, 420) - 48 - 32;

export default function PlansScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const currentIdx = AVAILABLE_PLANS.findIndex((p) => p.name === PLAN.name);
  const [focusedIdx, setFocusedIdx] = useState(currentIdx);

  const totalPerDay = PROPERTIES.reduce((s, p) => s + p.creditsPerDay, 0);
  const totalPerMonth = totalPerDay * 30;

  const focusedPlan = AVAILABLE_PLANS[focusedIdx];
  const isCurrent = focusedPlan.name === PLAN.name;
  const isUp = focusedIdx > currentIdx;
  const isCustom = focusedPlan.name === "Personalizado";

  const btnColor = isCustom ? "#e2c97e" : isCurrent ? C.textMuted : isUp ? C.upgrade : C.downgrade;
  const btnBg = isCustom ? "#1a1500" : isCurrent ? C.surface : isUp ? C.upgradeBg : C.downgradeBg;
  const btnBorder = isCustom ? "rgba(226,201,126,0.2)" : isCurrent ? C.border : isUp ? C.upgradeBorder : C.downgradeBorder;
  const btnLabel = isCustom
    ? "Falar com consultor"
    : isCurrent
    ? "Plano atual"
    : isUp
    ? `Fazer upgrade · ${focusedPlan.price}/mês`
    : `Fazer downgrade · ${focusedPlan.price}/mês`;

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: bottomPad + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={18} color={C.textPrimary} />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerSub}>Morable</Text>
            <Text style={styles.headerTitle}>Planos</Text>
          </View>
        </View>

        {/* Current consumption context */}
        <View style={styles.contextBox}>
          <View>
            <Text style={styles.contextLabel}>Seu consumo atual</Text>
            <Text style={styles.contextValue}>
              {totalPerMonth.toLocaleString("pt-BR")} <Text style={styles.contextUnit}>cr/mês</Text>
            </Text>
          </View>
          <View style={styles.currentPlanBadge}>
            <Text style={styles.currentPlanText}>Plano atual: {PLAN.name}</Text>
          </View>
        </View>

        {/* Plans carousel */}
        <View style={styles.carouselSection}>
          <FlatList
            data={AVAILABLE_PLANS}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContent}
            snapToInterval={CARD_WIDTH + 12}
            decelerationRate="fast"
            initialScrollIndex={currentIdx}
            getItemLayout={(_, index) => ({ length: CARD_WIDTH + 12, offset: (CARD_WIDTH + 12) * index, index })}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / (CARD_WIDTH + 12));
              setFocusedIdx(Math.min(Math.max(idx, 0), AVAILABLE_PLANS.length - 1));
            }}
            renderItem={({ item: plan, index: i }) => {
              const isC = plan.name === PLAN.name;
              const isU = !isC && i > currentIdx;
              const isCust = plan.name === "Personalizado";
              const color = isCust ? "#e2c97e" : isC ? C.accent : isU ? C.upgrade : C.downgrade;
              const bg = isCust ? "#1a1500" : isC ? "#141f14" : isU ? "#16102a" : "#1a1500";
              const border = isCust ? "rgba(226,201,126,0.2)" : isC ? C.accentBorder : isU ? C.upgradeBorder : C.downgradeBorder;
              const badge = isCust ? "SOB MEDIDA" : isC ? "ATUAL" : isU ? "UPGRADE" : "DOWNGRADE";
              const covers = !isCust && plan.credits !== null && (plan.credits >= totalPerMonth);

              return (
                <View style={[styles.planCard, { width: CARD_WIDTH, backgroundColor: bg, borderColor: border }]}>
                  <View style={[styles.planGlow, { backgroundColor: `${color}10` }]} />
                  <View style={styles.planCardTop}>
                    <Text style={[styles.planName, { color }]}>{plan.name}</Text>
                    <View style={[styles.planBadge, { backgroundColor: `${color}18`, borderColor: border }]}>
                      <Text style={[styles.planBadgeText, { color }]}>{badge}</Text>
                    </View>
                  </View>

                  {!isCust && (
                    <View style={styles.coverRow}>
                      <View style={[styles.coverDot, { backgroundColor: covers ? C.accent : C.dangerSoft }]} />
                      <Text style={[styles.coverText, { color: covers ? C.accent : C.dangerSoft }]}>
                        {covers ? "Cobre seu consumo" : "Abaixo do seu consumo"}
                      </Text>
                    </View>
                  )}

                  {isCust ? (
                    <View style={styles.customContent}>
                      <Text style={styles.customText}>Créditos e valor definidos conforme sua necessidade.</Text>
                      <View style={[styles.customBtn, { backgroundColor: "rgba(226,201,126,0.08)", borderColor: "rgba(226,201,126,0.2)" }]}>
                        <Feather name="plus" size={14} color="#e2c97e" />
                        <Text style={[styles.customBtnText, { color: "#e2c97e" }]}>Falar com consultor</Text>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.planBottom}>
                      <View>
                        <Text style={styles.planSubLabel}>Créditos/mês</Text>
                        <Text style={[styles.planCredits, { color }]}>{plan.credits!.toLocaleString("pt-BR")}</Text>
                      </View>
                      <View style={styles.planPriceRight}>
                        <Text style={styles.planSubLabel}>Por mês</Text>
                        <Text style={styles.planPrice}>{plan.price}</Text>
                      </View>
                    </View>
                  )}
                </View>
              );
            }}
            keyExtractor={(item) => item.name}
          />
          {/* Dots */}
          <View style={styles.dots}>
            {AVAILABLE_PLANS.map((_, i) => (
              <View key={i} style={[styles.dot, { width: i === focusedIdx ? 18 : 5, backgroundColor: i === focusedIdx ? C.accent : C.border }]} />
            ))}
          </View>
        </View>

        {/* Benefits */}
        <View style={styles.section}>
          <SectionHeader label="Todos os planos incluem" />
          <Text style={styles.benefitsDesc}>Os benefícios são os mesmos em qualquer plano. O que muda é a quantidade de créditos mensais.</Text>
          <View style={styles.benefitsList}>
            {PLAN_BENEFITS.map((b) => (
              <View key={b.label} style={styles.benefitItem}>
                <View style={styles.benefitIcon}>
                  <Feather name={b.icon as any} size={17} color={C.accent} />
                </View>
                <Text style={styles.benefitLabel}>{b.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Fixed bottom button */}
      <View style={[styles.bottomBar, { paddingBottom: bottomPad + 12 }]}>
        <TouchableOpacity
          disabled={isCurrent}
          style={[styles.contractBtn, { backgroundColor: btnBg, borderColor: btnBorder, opacity: isCurrent ? 0.5 : 1 }]}
        >
          <Text style={[styles.contractBtnText, { color: btnColor }]}>{btnLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.bg,
  },
  container: {
    flex: 1,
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
  contextBox: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  contextLabel: {
    fontSize: 12,
    color: C.textSecondary,
    marginBottom: 3,
  },
  contextValue: {
    fontSize: 18,
    fontWeight: "700",
    color: C.textPrimary,
  },
  contextUnit: {
    fontSize: 13,
    fontWeight: "400",
    color: C.textMuted,
  },
  currentPlanBadge: {
    backgroundColor: C.accentBg,
    borderWidth: 1,
    borderColor: C.accentBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  currentPlanText: {
    fontSize: 11,
    fontWeight: "700",
    color: C.accent,
  },
  carouselSection: {
    marginHorizontal: -20,
    marginBottom: 28,
  },
  carouselContent: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 16,
  },
  planCard: {
    height: 210,
    borderWidth: 1,
    borderRadius: 24,
    padding: 22,
    overflow: "hidden",
    justifyContent: "space-between",
    position: "relative",
  },
  planGlow: {
    position: "absolute",
    top: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  planCardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  planName: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  planBadge: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  planBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  coverRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  coverDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  coverText: {
    fontSize: 11,
  },
  customContent: {
    gap: 10,
  },
  customText: {
    fontSize: 12,
    color: C.textMuted,
    lineHeight: 18,
  },
  customBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignSelf: "flex-start",
  },
  customBtnText: {
    fontSize: 12,
    fontWeight: "700",
  },
  planBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  planSubLabel: {
    fontSize: 10,
    color: C.textMuted,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    fontWeight: "600",
    marginBottom: 2,
  },
  planCredits: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -1,
    lineHeight: 30,
  },
  planPriceRight: {
    alignItems: "flex-end",
  },
  planPrice: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: C.textPrimary,
    lineHeight: 26,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
  },
  dot: {
    height: 5,
    borderRadius: 99,
  },
  section: {
    marginBottom: 28,
  },
  benefitsDesc: {
    fontSize: 12,
    color: C.textMuted,
    lineHeight: 18,
    marginBottom: 16,
    marginTop: -8,
  },
  benefitsList: {
    gap: 8,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    padding: 14,
  },
  benefitIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: C.accentBg,
    borderWidth: 1,
    borderColor: C.accentBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  benefitLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: C.textPrimary,
    flex: 1,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: C.bg,
    borderTopWidth: 1,
    borderTopColor: C.borderSubtle,
  },
  contractBtn: {
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: "center",
  },
  contractBtnText: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: -0.1,
  },
});
