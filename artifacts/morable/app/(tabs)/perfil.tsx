import React from "react";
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

import { C } from "@/constants/theme";
import { USER, PLAN } from "@/constants/data";
import { UserAvatar } from "@/components/AppIcon";

const MENU_ITEMS = [
  { icon: "user", label: "Dados pessoais", sub: "Nome, CPF, contato" },
  { icon: "credit-card", label: "Pagamento", sub: "Cartão e método" },
  { icon: "file-text", label: "Contratos", sub: "Documentos assinados" },
  { icon: "bell", label: "Notificações", sub: "Alertas e lembretes" },
  { icon: "shield", label: "Segurança", sub: "Senha e privacidade" },
  { icon: "help-circle", label: "Suporte", sub: "Chat e central de ajuda" },
];

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: topPad + 16, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile hero */}
      <View style={styles.profileHero}>
        <UserAvatar size={72} initials={USER.initials} />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{USER.name}</Text>
          <View style={styles.planBadge}>
            <Text style={styles.planBadgeText}>Plano {PLAN.name}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.editBtn}>
          <Feather name="edit-2" size={16} color={C.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { label: "Saldo", value: `${PLAN.balance.toLocaleString("pt-BR")} cr` },
          { label: "Imóveis", value: "2" },
          { label: "Renovação", value: PLAN.renewalDate },
        ].map((s) => (
          <View key={s.label} style={styles.statBox}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        {MENU_ITEMS.map((item, i) => (
          <TouchableOpacity key={item.label} style={[styles.menuItem, i === MENU_ITEMS.length - 1 && styles.menuItemLast]} activeOpacity={0.7}>
            <View style={styles.menuIconBox}>
              <Feather name={item.icon as any} size={18} color={C.textSecondary} />
            </View>
            <View style={styles.menuText}>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.menuSub}>{item.sub}</Text>
            </View>
            <Feather name="chevron-right" size={16} color={C.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn}>
        <Feather name="log-out" size={16} color={C.danger} />
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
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
  profileHero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 24,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 22,
    fontWeight: "700",
    color: C.textPrimary,
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  planBadge: {
    backgroundColor: C.accentBg,
    borderWidth: 1,
    borderColor: C.accentBorder,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  planBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: C.accent,
  },
  editBtn: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
  },
  statBox: {
    flex: 1,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
  },
  statValue: {
    fontSize: 14,
    fontWeight: "700",
    color: C.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: C.textMuted,
  },
  menu: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.borderSubtle,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#232323",
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: C.textPrimary,
    marginBottom: 2,
  },
  menuSub: {
    fontSize: 11,
    color: C.textMuted,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    backgroundColor: "rgba(255,102,68,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,102,68,0.13)",
    borderRadius: 16,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "700",
    color: C.danger,
  },
});
