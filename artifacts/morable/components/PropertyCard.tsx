import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { C } from "@/constants/theme";
import { PROPERTIES } from "@/constants/data";

type Property = typeof PROPERTIES[number];

interface Props {
  property: Property;
  onPress: () => void;
  compact?: boolean;
}

export function PropertyCard({ property, onPress, compact = false }: Props) {
  const isRes = property.type === "residencia";
  const typeColor = isRes ? C.accent : "#80d4ff";
  const typeBg = isRes ? "#0d1f0d" : "#0d1a2a";
  const typeBorder = isRes ? "rgba(160,255,160,0.27)" : "rgba(128,212,255,0.27)";

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.card, compact && styles.cardCompact]}
    >
      <View style={[styles.imageContainer, compact && styles.imageContainerCompact]}>
        <Image
          source={{ uri: property.img }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        <View style={styles.gradient} />
        <View style={[styles.typeBadge, { backgroundColor: typeBg, borderColor: typeBorder }]}>
          <Text style={[styles.typeBadgeText, { color: typeColor }]}>
            {isRes ? "Residência" : "Estadia"}
          </Text>
        </View>
      </View>

      <View style={[styles.info, compact && styles.infoCompact]}>
        <View style={styles.infoLeft}>
          <Text style={styles.name}>{property.name}</Text>
          <Text style={styles.city}>{property.city}</Text>
        </View>
        <View style={styles.infoRight}>
          <Text style={[styles.credits, { color: typeColor }]}>{property.creditsPerDay} créditos</Text>
          <Text style={styles.perDay}>por dia</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 24,
    overflow: "hidden",
  },
  cardCompact: {
    marginBottom: 12,
  },
  imageContainer: {
    height: 220,
    overflow: "hidden",
    position: "relative",
  },
  imageContainerCompact: {
    height: 160,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(26,26,26,0.4)",
  },
  typeBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    borderWidth: 1,
    borderRadius: 99,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  info: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 16,
    paddingBottom: 20,
  },
  infoCompact: {
    padding: 12,
    paddingBottom: 14,
  },
  infoLeft: {},
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: C.textPrimary,
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  city: {
    fontSize: 13,
    color: C.textMuted,
  },
  infoRight: {
    alignItems: "flex-end",
  },
  credits: {
    fontSize: 15,
    fontWeight: "700",
  },
  perDay: {
    fontSize: 11,
    color: C.textMuted,
    marginTop: 2,
  },
});
