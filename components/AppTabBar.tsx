import { Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C } from "../constants/theme";
import type { IconName } from "./ui";

export type TabItem = { key: string; label: string; icon: IconName };

/**
 * Bottom tab bar matching the prototype (pill highlight on the active tab).
 * `base` is the role folder, e.g. "/employee" → tabs go to /employee/home, /employee/history ...
 */
export function AppTabBar({ base, items }: { base: string; items: TabItem[] }) {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  return (
    <View style={[st.bar, { paddingBottom: Math.max(insets.bottom, 6) }]}>
      {items.map((item) => {
        const href = `${base}/${item.key}`;
        const active = pathname === href;
        return (
          <Pressable
            key={item.key}
            style={[st.tab, active && st.tabActive]}
            onPress={() => router.navigate(href as any)}
          >
            <Ionicons
              name={item.icon}
              size={24}
              color={active ? C.text : C.muted}
            />
            <Text style={[st.label, active && { color: C.text }]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const st = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: C.white,
    paddingHorizontal: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderColor: "#E7EBF0",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 14,
    gap: 4,
  },
  tabActive: { backgroundColor: C.pill },
  label: { fontSize: 12, color: C.muted, fontWeight: "500" },
});
