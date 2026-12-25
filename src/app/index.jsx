import { useFocusEffect, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Play, Trophy, Volume2, VolumeX } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BackgroundMusic from "../components/BackgroundMusic";
import OrbBadge from "../components/OrbBadge";
import { colors } from "../constants/theme";
import { useSettings } from "../hooks/useSettings";
import { getBest } from "../libs/storage";

const BGObs = [
  { left: 44, top: 100, size: 26, color: colors.red, opacity: 0.35 },
  { left: 300, top: 140, size: 20, color: colors.blue, opacity: 0.35 },
  { left: 330, top: 400, size: 30, color: colors.red, opacity: 0.25 },
  { left: 28, top: 450, size: 22, color: colors.blue, opacity: 0.3 },
];

export default function Home() {
  const router = useRouter();
  const [best, setBest] = useState(0);
  const { settings, loaded, toggle } = useSettings();

  useFocusEffect(
    useCallback(() => {
      getBest().then(setBest);
    }, []),
  );

  const SoundIcon = settings?.music ? Volume2 : VolumeX;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <BackgroundMusic enabled={settings.music} settingsLoaded={loaded} />

      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {BGObs.map((d, i) => (
          <View
            key={i}
            style={{
              position: "absolute",
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              borderRadius: d.size / 2,
              backgroundColor: d.color,
              opacity: d.opacity,
            }}
          />
        ))}
      </View>

      <View style={styles.topBar}>
        <View
          style={styles.chip}
          accessible
          accessibilityLabel={`Best score ${best}`}
        >
          <Trophy size={18} color={colors.text} />
          <Text style={styles.chipLabel}>Best</Text>
          <Text style={styles.chipValue}>{best}</Text>
        </View>

        <Pressable
          onPress={() => toggle("music")}
          accessibilityRole="button"
          accessibilityLabel={settings.music ? "Music on" : "Music off"}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
        >
          <SoundIcon size={20} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <View style={styles.orbPair}>
          <OrbBadge sign="plus" size={56} />
          <View style={styles.dots}>
            <View style={[styles.dot, { opacity: 0.4 }]} />
            <View style={[styles.dot, { opacity: 0.7 }]} />
            <View style={styles.dot} />
          </View>
          <OrbBadge sign="minus" size={56} />
        </View>

        <Text style={styles.title} accessibilityRole="header">
          <Text style={{ color: colors.red }}>Polarity{"\n"}</Text>
          <Text style={{ color: colors.blue }}>Rain</Text>
        </Text>

        <Text style={styles.tagline}>
          Opposites attract.{"\n"}Catch the right colour.
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={() => router.push("/game")}
          accessibilityRole="button"
          style={({ pressed }) => [styles.play, pressed && styles.pressed]}
        >
          <Play size={22} color={colors.ink} fill={colors.ink} />
          <Text style={styles.playText}>Play</Text>
        </Pressable>

        <View style={styles.row}>
          <Pressable
            onPress={() => router.push("/guide")}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.secondary,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.secondaryText}>How to play</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/settings")}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.secondary,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.secondaryText}>Settings</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
  },
  pressed: {
    opacity: 0.85,
  },
  topBar: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chip: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chipLabel: {
    color: colors.muted,
    fontSize: 14,
  },
  chipValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 22,
  },
  orbPair: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 20,
    paddingHorizontal: 26,
    borderRadius: 999,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.line,
  },
  dots: {
    flexDirection: "row",
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.text,
  },
  title: {
    fontSize: 54,
    lineHeight: 58,
    fontWeight: "800",
    letterSpacing: -1,
    textAlign: "center",
  },
  tagline: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 22,
    textAlign: "center",
  },
  actions: {
    gap: 12,
    paddingBottom: 20,
  },
  play: {
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.text,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  playText: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  secondary: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "500",
  },
});
