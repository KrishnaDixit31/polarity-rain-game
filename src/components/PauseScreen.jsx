import { Play, RotateCcw } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

const PauseScreen = ({ score, lives, onResume, onRestart, onHome }) => {
  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.orb1} />
        <View style={styles.orb2} />
        <View style={styles.orb3} />

        <View style={styles.card}>
          <Text style={styles.heading}>Pause</Text>
          <View style={styles.row}>
            <View style={styles.box}>
              <Text style={styles.boxText}>Score</Text>
              <Text style={styles.textScore}>{score}</Text>
            </View>
            <View style={styles.box}>
              <Text style={styles.boxText}>Lives</Text>
              <Text style={styles.textScore}>{lives}</Text>
            </View>
          </View>
          <View style={styles.btnContainer}>
            <Pressable
              style={({ pressed }) => [
                styles.resumeBtn,
                pressed && styles.pressed,
              ]}
              onPress={onResume}
            >
              <Play size={16} color={"#0A0E1F"} fill={"#0A0E1F"} />
              <Text style={styles.resumeText}>Resume</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.restartBtn,
                pressed && styles.pressed,
              ]}
              onPress={onRestart}
            >
              <RotateCcw size={14} color={"#f4f6ff"} />
              <Text style={styles.restartText}>Restart</Text>
            </Pressable>
          </View>
          <Pressable style={styles.quitContainer} onPress={onHome}>
            <Text style={styles.quitText}>Quit to home</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default PauseScreen;

const styles = StyleSheet.create({
  screen: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
    backgroundColor: "rgba(8, 12, 30, 0.94)",
  },
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(10,14,31,0.8)",
  },
  card: {
    width: "85%",
    maxWidth: 320,
    backgroundColor: "#141A33",
    borderWidth: 1,
    borderColor: "#2A3358",
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 20,
    alignItems: "center",
    gap: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 12,
    zIndex: 1,
  },
  heading: {
    fontSize: 34,
    fontWeight: "700",
    color: "#f4f6ff",
  },
  row: {
    width: "100%",
    flexDirection: "row",
    gap: 12,
  },
  box: {
    flex: 1,
    backgroundColor: "#0A0E1F",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  boxText: {
    fontSize: 12,
    color: "#A3ADCC",
    textTransform: "uppercase",
  },
  textScore: {
    fontSize: 24,
    fontWeight: "700",
    color: "#f4f6ff",
    marginTop: 2,
  },
  pressed: {
    opacity: 0.8,
  },
  btnContainer: {
    width: "100%",
    gap: 12,
  },
  resumeBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    backgroundColor: "#f4f6ff",
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  restartBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    backgroundColor: "#1C2444",
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  resumeText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#0A0E1F",
  },
  restartText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#F4F6FF",
  },
  quitContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  quitText: {
    color: "#A3ADCC",
    fontSize: 15,
    fontWeight: "500",
  },
  orb1: {
    position: "absolute",
    right: "25%",
    top: "12%",
    width: 44,
    height: 44,
    borderRadius: 100,
    backgroundColor: "rgba(255, 84, 104, 0.22)",
  },
  orb2: {
    position: "absolute",
    left: "12%",
    top: "20%",
    width: 44,
    height: 44,
    borderRadius: 100,
    backgroundColor: "rgba(76, 155, 255, 0.22)",
  },
  orb3: {
    position: "absolute",
    left: "32%",
    bottom: "12%",
    width: 68,
    height: 68,
    borderRadius: 100,
    backgroundColor: "rgba(255, 84, 104, 0.22)",
  },
});
