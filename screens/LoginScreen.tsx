import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, DarkButton, Pill } from "../components/ui";
import { C, s } from "../constants/theme";
import { Role, useSession } from "../lib/session";

const HOME_ROUTE: Record<Role, string> = {
  EMPLOYEE: "/employee/home",
  BDO: "/bdo/home",
  HR: "/hr/overview",
};

export default function LoginScreen() {
  const { signIn } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const onSignIn = () => {
    if (!email || !password) {
      Alert.alert("Missing details", "Enter your company email and password.");
      return;
    }
    // TODO: replace with real API call — the server returns the user's role.
    // Demo: email containing "bdo" → BDO, "hr" → HR, "wfh" → Employee on a WFH day.
    const e = email.toLowerCase();
    const role: Role = e.includes("bdo")
      ? "BDO"
      : e.includes("hr")
        ? "HR"
        : "EMPLOYEE";
    signIn({ name: "Vijay", email, role, wfh: e.includes("wfh") });
    router.replace(HOME_ROUTE[role] as any);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        contentContainerStyle={s.screen}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[s.headerRow, { marginBottom: 36 }]}>
          <Image
            source={{
              uri: "https://kgsisolutions.com/assets/KGSI_SOLUTIONS_logo1.png",
            }}
            style={{ width: 200, height: 120 }}
            resizeMode="contain"
          />
          <Pill label="EMPLOYEE PORTAL" />
        </View>

        <Text style={s.hero}>Your workday.{"\n"}All in one place.</Text>
        <Text
          style={[s.sub, { marginTop: 16, marginBottom: 28, lineHeight: 22 }]}
        >
          Attendance, field visits and your team.{"\n"}Sign in with your company
          account.
        </Text>

        <Card style={{ padding: 22 }}>
          <Text style={s.h2}>Welcome back</Text>

          <Text style={s.label}>Company email</Text>
          <TextInput
            style={s.input}
            value={email}
            onChangeText={setEmail}
            placeholder="you@kgsisolutions.com"
            placeholderTextColor={C.muted}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={s.label}>Password</Text>
          <View
            style={[
              s.input,
              {
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 0,
              },
            ]}
          >
            <TextInput
              style={{
                flex: 1,
                paddingVertical: 14,
                fontSize: 15,
                color: C.text,
              }}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              placeholderTextColor={C.muted}
              secureTextEntry={!show}
            />
            <Pressable onPress={() => setShow(!show)} hitSlop={10}>
              <Ionicons
                name={show ? "eye-off-outline" : "eye-outline"}
                size={22}
                color={C.muted}
              />
            </Pressable>
          </View>

          <Pressable style={{ alignSelf: "flex-end", marginVertical: 14 }}>
            <Text style={s.link}>Forgot password?</Text>
          </Pressable>

          <DarkButton label="Sign in" onPress={onSignIn} />
        </Card>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginTop: 24,
          }}
        >
          <Ionicons name="checkmark" size={18} color={C.label} />
          <Text style={s.sub}>Your account opens the right workspace.</Text>
        </View>
        <Text style={[s.sub, { marginTop: 18 }]}>Employee / BDO / HR</Text>
        <Text style={[s.sub, { textAlign: "center", marginTop: 40 }]}>
          Need access? Contact your HR team
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
