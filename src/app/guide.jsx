import { useRouter } from "expo-router";
import { ArrowLeft, ArrowRight, Heart, RefreshCw } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import OrbBadge from "../components/OrbBadge";
import ScreenHeader from "../components/ScreenHeader";
import { colors } from "../constants/theme";

const Card = ({ diagram, title, body }) => (
  <View style={styles.card}>
    <View
      style={styles.diagram}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {diagram}
    </View>
    <View>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardBody}>{body}</Text>
    </View>
  </View>
);

export default function HowToPlay() {
  const router = useRouter();

  const done = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="How to play" />

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        <Card
          title="Opposites attract"
          body="Catch an orb of the opposite sign to your magnet to score a point."
          diagram={
            <>
              <OrbBadge sign="plus" />
              <ArrowRight size={24} color={colors.text} />
              <ArrowLeft size={24} color={colors.text} />
              <OrbBadge sign="minus" />
              <View style={[styles.pill, { backgroundColor: colors.text }]}>
                <Text style={[styles.pillText, { color: colors.ink }]}>+1</Text>
              </View>
            </>
          }
        />

        <Card
          title="Same sign repels"
          body="Touch an orb with the same sign and you lose a heart. Three hearts, then it is over."
          diagram={
            <>
              <ArrowLeft size={24} color={colors.text} />
              <OrbBadge sign="plus" />
              <OrbBadge sign="plus" />
              <ArrowRight size={24} color={colors.text} />
              <View
                style={[
                  styles.pill,
                  {
                    backgroundColor: colors.card,
                    borderWidth: 1,
                    borderColor: colors.line,
                    flexDirection: "row",
                    gap: 6,
                  },
                ]}
              >
                <Heart size={16} color={colors.text} />
                <Text style={[styles.pillText, { color: colors.text }]}>
                  {"\u2212"}1
                </Text>
              </View>
            </>
          }
        />

        <Card
          title="Drag to move, tap to flip"
          body={
            "Slide your finger to steer the ball. Tap ball to switch between + and \u2212."
          }
          diagram={
            <>
              <OrbBadge sign="plus" />
              <RefreshCw size={24} color={colors.text} />
              <OrbBadge sign="minus" />
            </>
          }
        />
      </ScrollView>

      <Pressable
        onPress={done}
        accessibilityRole="button"
        style={({ pressed }) => [styles.cta, pressed && { opacity: 0.85 }]}
      >
        <Text style={styles.ctaText}>Got it</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
  },
  list: {
    gap: 14,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    padding: 14,
    gap: 10,
  },
  diagram: {
    height: 76,
    borderRadius: 14,
    backgroundColor: colors.bg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  pill: {
    marginLeft: 6,
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  pillText: {
    fontSize: 14,
    fontWeight: "600",
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 3,
  },
  cardBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  cta: {
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.text,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  ctaText: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "600",
  },
});
