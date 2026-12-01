import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { C, s } from "../constants/theme";
import { fmtDate } from "../lib/format";

export type IconName = keyof typeof Ionicons.glyphMap;

/** Page wrapper: safe area + scroll + standard padding. */
export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["top"]}>
      <ScrollView
        contentContainerStyle={s.screen}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Header({
  kicker,
  title,
  subtitle,
  onBack,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  onBack?: () => void;
}) {
  return (
    <View style={{ marginBottom: 20 }}>
      <View style={s.headerRow}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          {onBack && (
            <Pressable onPress={onBack} hitSlop={10}>
              <Ionicons name="chevron-back" size={24} color={C.text} />
            </Pressable>
          )}
          <Text style={s.kicker}>{kicker}</Text>
        </View>
        <Ionicons name="notifications-outline" size={24} color={C.text} />
      </View>
      <Text style={s.h1}>{title}</Text>
      <Text style={s.sub}>{subtitle}</Text>
    </View>
  );
}

export function Pill({
  label,
  light,
  style,
}: {
  label: string;
  light?: boolean;
  style?: object;
}) {
  return (
    <View style={[s.pill, light && { backgroundColor: C.white }, style]}>
      <Text style={s.pillText}>{label}</Text>
    </View>
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: object;
}) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function DarkButton({
  label,
  icon = "chevron-forward",
  onPress,
}: {
  label: string;
  icon?: IconName;
  onPress: () => void;
}) {
  return (
    <Pressable style={s.darkBtn} onPress={onPress}>
      <Text style={s.darkBtnText}>{label}</Text>
      <Ionicons name={icon} size={24} color={C.cyan} />
    </Pressable>
  );
}

/** Simple screen for tabs that are not designed yet. */
export function Placeholder({
  kicker,
  title,
  onSignOut,
}: {
  kicker: string;
  title: string;
  onSignOut?: () => void;
}) {
  return (
    <Screen>
      <Header kicker={kicker} title={title} subtitle={fmtDate(new Date())} />
      <Card>
        <Text style={s.sub}>This screen is coming soon.</Text>
      </Card>
      {onSignOut && (
        <View style={{ marginTop: 16 }}>
          <DarkButton
            label="Sign out"
            icon="log-out-outline"
            onPress={onSignOut}
          />
        </View>
      )}
    </Screen>
  );
}
