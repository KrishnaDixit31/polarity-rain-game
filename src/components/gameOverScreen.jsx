import { Heart, House, RotateCcw } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BG } from "../constants/constants";

const GameOverScreen = ({ score, lives, onPlayAgain, onHome }) => {
  return (
    <View style={styles.screen}>
      <View style={styles.orb1} />
      <View style={styles.orb2} />
      <View style={styles.orb3} />
      <View style={styles.orb4} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.heading}>GAME OVER</Text>

          <View style={styles.hearts}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Heart
                key={index}
                size={23}
                color={index < lives ? "#ff5468" : "#8992B2"}
                fill={index < lives ? "#ff5468" : "transparent"}
              />
            ))}
          </View>
        </View>

        <View style={styles.scoreSection}>
          <Text style={styles.score}>{score}</Text>
          <Text style={styles.points}>points</Text>
          <Text style={styles.resultText}>Nice try!</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.statBox}>
            <Text style={styles.statEmoji}>✦</Text>
            <Text style={styles.statLabel}>MATCH</Text>
            <Text style={styles.statDescription}>Opposite color</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statEmoji}>✕</Text>
            <Text style={styles.statLabel}>AVOID</Text>
            <Text style={styles.statDescription}>Same color</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statEmoji}>↔</Text>
            <Text style={styles.statLabel}>MOVE</Text>
            <Text style={styles.statDescription}>Drag the ball</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttons}>
        <Pressable
          style={({ pressed }) => [styles.playBtn, pressed && styles.pressed]}
          onPress={onPlayAgain}
        >
          <RotateCcw size={18} color="#0A0E1F" />
          <Text style={styles.playText}>Play again</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.homeBtn, pressed && styles.pressed]}
          onPress={onHome}
        >
          <House size={18} color="#F4F6FF" />
          <Text style={styles.homeText}>Home</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default GameOverScreen;

const styles = StyleSheet.create({
  screen: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 30,
    backgroundColor: BG,
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 24,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  content: {
    alignItems: "center",
    gap: 30,
  },
  header: {
    alignItems: "center",
    gap: 14,
  },
  heading: {
    color: "#A3ADCC",
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 2,
  },
  hearts: {
    flexDirection: "row",
    gap: 10,
  },
  scoreSection: {
    alignItems: "center",
    gap: 2,
  },
  score: {
    color: "#F4F6FF",
    fontSize: 112,
    lineHeight: 120,
    fontWeight: "800",
  },
  points: {
    color: "#A3ADCC",
    fontSize: 15,
  },
  resultText: {
    color: "#A3ADCC",
    fontSize: 15,
    marginTop: 14,
  },
  stats: {
    flexDirection: "row",
    width: "100%",
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#141A33",
    borderWidth: 1,
    borderColor: "#2A3358",
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 4,
    alignItems: "center",
    gap: 5,
  },
  statEmoji: {
    color: "#F4F6FF",
    fontSize: 23,
    fontWeight: "700",
  },
  statLabel: {
    color: "#F4F6FF",
    fontSize: 12,
    fontWeight: "800",
  },

  statDescription: {
    color: "#A3ADCC",
    fontSize: 10,
    textAlign: "center",
  },
  buttons: {
    gap: 12,
  },
  pressed: {
    opacity: 0.8,
  },
  playBtn: {
    backgroundColor: "#F4F6FF",
    borderRadius: 40,
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  playText: {
    color: "#0A0E1F",
    fontSize: 17,
    fontWeight: "700",
  },
  homeBtn: {
    backgroundColor: "#141A33",
    borderWidth: 1,
    borderColor: "#2A3358",
    borderRadius: 40,
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  homeText: {
    color: "#F4F6FF",
    fontSize: 16,
    fontWeight: "600",
  },
  orb1: {
    position: "absolute",
    top: "18%",
    left: "10%",
    width: 25,
    height: 25,
    borderRadius: 20,
    backgroundColor: "rgba(255,84,104,0.3)",
  },
  orb2: {
    position: "absolute",
    top: "15%",
    right: "12%",
    width: 20,
    height: 20,
    borderRadius: 20,
    backgroundColor: "rgba(76,155,255,0.3)",
  },
  orb3: {
    position: "absolute",
    top: "38%",
    right: "10%",
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: "rgba(255,84,104,0.3)",
  },
  orb4: {
    position: "absolute",
    top: "42%",
    left: "7%",
    width: 21,
    height: 21,
    borderRadius: 20,
    backgroundColor: "rgba(76,155,255,0.3)",
  },
});
