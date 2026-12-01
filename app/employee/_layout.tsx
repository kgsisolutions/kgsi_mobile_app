import { Slot } from "expo-router";
import { View } from "react-native";
import { AppTabBar, TabItem } from "../../components/AppTabBar";

const TABS: TabItem[] = [
  { key: "home", label: "Home", icon: "home-outline" },
  { key: "history", label: "History", icon: "time-outline" },
  { key: "requests", label: "Requests", icon: "stats-chart-outline" },
  { key: "profile", label: "Profile", icon: "person-outline" },
];

export default function EmployeeLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Slot />
      <AppTabBar base="/employee" items={TABS} />
    </View>
  );
}
