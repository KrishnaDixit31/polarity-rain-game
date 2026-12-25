import Constants from "expo-constants";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ScreenHeader from "../components/ScreenHeader";
import { colors } from "../constants/theme";
import { useSettings } from "../hooks/useSettings";
import { getBest, resetBest } from "../libs/storage";

const ROWS = [
  {
    key: "sound",
    label: "Sound effects",
    desc: "Pops, zaps and collect chimes",
  },
  { key: "music", label: "Music", desc: "Calm synth loop while you play" },
  { key: "haptics", label: "Haptics", desc: "A small buzz on every catch" },
  { key: "shake", label: "Screen shake", desc: "Shake when you lose a heart" },
];

export default function Settings() {
  const { settings, toggle } = useSettings();
  const [best, setBest] = useState(0);

  useFocusEffect(
    useCallback(() => {
      getBest().then(setBest);
    }, []),
  );

  const confirmReset = () => {
    Alert.alert("Reset best score?", "This can't be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: async () => {
          await resetBest();
          setBest(0);
        },
      },
    ]);
  };

  const version = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Settings" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>AUDIO AND FEEL</Text>
          <View style={styles.group}>
            {ROWS.map((row, i) => (
              <View
                key={row.key}
                style={[styles.row, i < ROWS.length - 1 && styles.rowBorder]}
              >
                <View style={styles.rowText}>
                  <Text style={styles.rowLabel}>{row.label}</Text>
                  <Text style={styles.rowDesc}>{row.desc}</Text>
                </View>
                <Switch
                  value={settings[row.key]}
                  onValueChange={() => toggle(row.key)}
                  accessibilityLabel={row.label}
                  trackColor={{ false: colors.line, true: colors.blue }}
                  thumbColor={colors.text}
                  ios_backgroundColor={colors.line}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DATA</Text>
          <View style={styles.group}>
            <Pressable
              onPress={confirmReset}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.simpleRow,
                styles.rowBorder,
                pressed && { opacity: 0.8 },
              ]}
            >
              <Text style={[styles.rowLabel, { color: colors.red }]}>
                Reset best score
              </Text>
              <Text style={styles.value}>{best}</Text>
            </Pressable>
            <View style={styles.simpleRow}>
              <Text style={styles.rowLabel}>About</Text>
              <Text style={styles.value}>Polarity Rain {version}</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
  },
  content: {
    gap: 20,
    paddingBottom: 24,
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    color: colors.muted,
    fontSize: 12,
    letterSpacing: 1.2,
    paddingLeft: 4,
  },
  group: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 12,
    paddingLeft: 18,
    paddingRight: 14,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "500",
  },
  rowDesc: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  simpleRow: {
    height: 56,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  value: {
    color: colors.muted,
    fontSize: 14,
  },
});
