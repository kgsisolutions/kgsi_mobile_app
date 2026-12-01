import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { Card, Header, Pill, Screen } from "../components/ui";
import { C, s } from "../constants/theme";
import {
    fmtClock,
    fmtDate,
    fmtDuration,
    fmtTime,
    greeting,
    useNow,
} from "../lib/format";
import { useSession } from "../lib/session";

export default function EmployeeOfficeScreen() {
  const { session } = useSession();
  const now = useNow();
  const [clockInAt, setClockInAt] = useState<Date | null>(null);

  const clockIn = () => {
    // TODO: get accurate GPS fix + POST /attendance/clock-in (server checks office geofence)
    setClockInAt(new Date());
  };

  const clockOut = () => {
    // TODO: POST /attendance/clock-out
    Alert.alert(
      "Clocked out",
      `Total time: ${clockInAt ? fmtDuration(clockInAt, new Date()) : "00h 00m"}`,
    );
    setClockInAt(null);
  };

  return (
    <Screen>
      <Header
        kicker="KGSI / EMPLOYEE"
        title={`${greeting()}, ${session?.name ?? "there"}`}
        subtitle={fmtDate(now)}
      />

      <View style={[s.headerRow, { marginBottom: 20 }]}>
        <Pill label="Office day" style={{ minWidth: 150 }} />
        <Pill
          light
          label={clockInAt ? "Clocked in" : "Not clocked in"}
          style={{ minWidth: 130 }}
        />
      </View>

      <View style={s.darkCard}>
        <Text style={s.darkKicker}>
          {clockInAt ? "TIME AT WORK" : "READY FOR YOUR DAY?"}
        </Text>
        <Text style={s.bigNum}>
          {clockInAt ? fmtDuration(clockInAt, now) : fmtClock(now)}
        </Text>
        <Text style={s.darkSub}>
          {clockInAt
            ? `Clocked in at ${fmtTime(clockInAt)}`
            : "Shift 09:30 AM – 06:30 PM"}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginTop: 22,
          }}
        >
          <Ionicons name="location-outline" size={22} color={C.cyan} />
          <Text style={{ color: C.white, fontSize: 15 }}>
            KGSI office · Within office area
          </Text>
        </View>

        <Pressable style={s.whiteBtn} onPress={clockInAt ? clockOut : clockIn}>
          <Ionicons
            name={clockInAt ? "log-out-outline" : "time-outline"}
            size={22}
            color={C.navy}
          />
          <Text style={s.whiteBtnText}>
            {clockInAt ? "Clock out" : "Clock in"}
          </Text>
          <View style={{ width: 22 }} />
        </Pressable>
      </View>

      <View style={{ flexDirection: "row", gap: 12, marginTop: 16 }}>
        <Card style={{ flex: 1 }}>
          <Text style={s.sub}>This month</Text>
          <Text style={s.stat}>18 days</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={s.sub}>On-time rate</Text>
          <Text style={s.stat}>96%</Text>
        </Card>
      </View>

      <Text style={s.section}>Today’s timeline</Text>
      <Card>
        {clockInAt ? (
          <>
            <View style={{ flexDirection: "row", gap: 16 }}>
              <Ionicons name="checkmark" size={22} color={C.label} />
              <View>
                <Text style={s.h3}>{fmtTime(clockInAt)}</Text>
                <Text style={[s.sub, { marginTop: 6 }]}>
                  Clocked in · KGSI office
                </Text>
              </View>
            </View>
            <Pill
              label="Session in progress"
              style={{ alignSelf: "flex-start", marginTop: 16 }}
            />
          </>
        ) : (
          <>
            <View style={{ flexDirection: "row", gap: 16 }}>
              <Ionicons name="time-outline" size={24} color={C.label} />
              <View>
                <Text style={s.h3}>Your day starts here</Text>
                <Text style={[s.sub, { marginTop: 6 }]}>
                  Clock in to record your attendance.
                </Text>
              </View>
            </View>
            <Text style={[s.sub, { marginTop: 18 }]}>
              Office location is checked at clock-in.
            </Text>
          </>
        )}
      </Card>

      <Pressable style={{ marginTop: 18 }}>
        <Text style={s.link}>Need to work remotely? Request WFH</Text>
      </Pressable>
    </Screen>
  );
}
