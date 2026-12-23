import { StatusBar } from "expo-status-bar";
import { Pause, Play, RotateCcw } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  clamp,
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
  useFrameCallback,
  useSharedValue,
  withDecay,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";
import Obs from "../components/obs";
import {
  BG,
  GRAVITY,
  ORB_DELAYS,
  ORB_SIZE,
  PLAYER_BOTTOM,
  PLAYER_SIZE,
  SIDE_PADDING,
} from "../constants/constants";

const PLAYER_R = PLAYER_SIZE / 2;
const ORB_R = ORB_SIZE / 2;

// Initial orbs array create karne ka function
const createOrbs = (width) => {
  return ORB_DELAYS.map((delay) => ({
    x: Math.random() * (width - ORB_SIZE),
    y: -ORB_SIZE,
    vy: 0,
    wait: delay / 1000,
    type: Math.round(Math.random()),
  }));
};

const checkCollision = (x1, y1, r1, x2, y2, r2) => {
  "worklet";

  const dx = x1 - x2;
  const dy = y1 - y2;

  const distance = Math.sqrt(dx * dx + dy * dy);

  return distance <= r1 + r2;
};

const Game = () => {
  const { width } = useWindowDimensions();
  const maxOffset = width / 2 - PLAYER_R - SIDE_PADDING;
  const offset = useSharedValue(0);
  const containerHeight = useSharedValue(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const orbs = useSharedValue(createOrbs(width));
  const isBlue = useSharedValue(1);
  const [currState, SetCurrState] = useState(1);
  const [gameOver, setGameOver] = useState(false);

  const playerX = useDerivedValue(() => width / 2 + offset.value);
  const playerY = useDerivedValue(
    () => containerHeight.value - PLAYER_BOTTOM - PLAYER_R,
  );

  const addScore = useCallback((n) => {
    setScore((prev) => prev + n);
  }, []);

  const gameLoop = useFrameCallback((frame) => {
    const dt = Math.min((frame.timeSincePreviousFrame ?? 0) / 1000, 0.032);

    const px = playerX.value;
    const py = playerY.value;

    let hits = 0;

    // Current array ki copy
    const updatedOrbs = orbs.value.map((orb) => ({
      ...orb,
    }));

    // Saare orbs update karna
    for (let i = 0; i < updatedOrbs.length; i++) {
      const orb = updatedOrbs[i];

      // Delay complete hone tak wait
      if (orb.wait > 0) {
        orb.wait = Math.max(0, orb.wait - dt);
        continue;
      }

      // Gravity aur movement
      orb.vy += GRAVITY * dt;
      orb.y += orb.vy * dt;

      // Orb center
      const orbX = orb.x + ORB_R;
      const orbY = orb.y + ORB_R;

      // Collision check
      const hit = checkCollision(px, py, PLAYER_R, orbX, orbY, ORB_R);

      // Collision ya screen se bahar
      if (hit || orb.y > containerHeight.value) {
        if (hit) {
          if (isBlue.value === orb.type) {
            scheduleOnRN(setGameOver, true);
            scheduleOnRN(setIsPlaying, false);
          } else {
            hits++;
          }
        }

        orb.x = Math.random() * (width - ORB_SIZE);
        orb.y = -ORB_SIZE;
        orb.vy = 0;
      }
    }

    // Updated array ko shared value mein assign karo
    orbs.value = updatedOrbs;

    // React score update
    if (hits > 0) {
      scheduleOnRN(addScore, hits);
    }
  }, false);

  // Start / Pause
  useEffect(() => {
    gameLoop.setActive(isPlaying);
  }, [isPlaying, gameLoop]);

  // Restart
  const restartGame = () => {
    setIsPlaying(false);
    setGameOver(false);
    setScore(0);

    offset.value = 0;
    orbs.value = createOrbs(width);
  };

  const toggleGameState = () => {
    if (!gameOver) {
      setIsPlaying((prev) => !prev);
    }
  };

  const toggleCurrState = useCallback(() => {
    SetCurrState((prev) => (prev === 1 ? 0 : 1));
  }, []);

  const tap = Gesture.Tap().onEnd(() => {
    isBlue.value = isBlue.value === 1 ? 0 : 1;
    scheduleOnRN(toggleCurrState);
  });

  const pan = Gesture.Pan()
    .onChange((event) => {
      offset.value = clamp(offset.value + event.changeX, -maxOffset, maxOffset);
    })
    .onFinalize((event) => {
      offset.value = withDecay({
        velocity: event.velocityX,
        rubberBandEffect: false,
        clamp: [-maxOffset, maxOffset],
      });
    });

  const playerGesture = Gesture.Race(pan, tap);

  const animatedStyle = useAnimatedStyle(() => {
    const shadowColor = interpolateColor(
      isBlue.value,
      [0, 1],
      ["rgba(255, 84, 104, 0.25)", "rgba(76, 155, 255, 0.25)"],
    );

    return {
      backgroundColor: interpolateColor(
        isBlue.value,
        [0, 1],
        ["#ff5468", "#4c9bff"],
      ),
      boxShadow: `0px 0px 4px 5px ${shadowColor}`,
      transform: [{ translateX: offset.value }],
    };
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <GestureHandlerRootView style={styles.container}>
        <View style={styles.container}>
          <View style={styles.row}>
            <Text style={styles.heading}> Score: {score}</Text>
            <Pressable onPress={restartGame} style={styles.btn} hitSlop={16}>
              <RotateCcw size={28} color={"#fff"} />
            </Pressable>
            <Pressable
              onPress={toggleGameState}
              style={styles.btn}
              hitSlop={16}
            >
              {isPlaying ? (
                <Pause size={24} color={"#fff"} />
              ) : (
                <Play size={24} color={"#fff"} />
              )}
            </Pressable>
          </View>
          <View
            style={styles.field}
            onLayout={(e) => {
              containerHeight.value = e.nativeEvent.layout.height;
            }}
          >
            {ORB_DELAYS.map((_, index) => (
              <Obs key={index} orbs={orbs} index={index} />
            ))}

            <View style={styles.path} />

            <GestureDetector gesture={playerGesture}>
              <Animated.View style={[styles.ball, animatedStyle]}>
                <Text style={styles.text}>{currState === 1 ? "-" : "+"}</Text>
              </Animated.View>
            </GestureDetector>
            {gameOver && (
              <View style={styles.gameOver}>
                <Text style={styles.gameOverText}>GAME OVER</Text>
                <Text style={styles.scoreText}>Final Score: {score}</Text>

                <Pressable onPress={restartGame} style={styles.playBtn}>
                  <Text style={styles.btnText}>Play Again</Text>
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
};

export default Game;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  row: {
    marginTop: 12,
    marginBottom: 12,
    flexDirection: "row",
    gap: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  heading: {
    flexGrow: 1,
    fontSize: 24,
    fontWeight: "600",
    color: "#fff",
  },
  btn: {
    backgroundColor: "rgba(73, 90, 111, 0.32)",
    borderWidth: 1,
    borderColor: "rgba(105, 105, 105, 0.49)",
    padding: 8,
    borderRadius: 1000,
  },
  field: {
    flex: 1,
    overflow: "hidden",
  },
  path: {
    height: 4,
    width: "70%",
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    marginBottom: PLAYER_BOTTOM - 2 + PLAYER_R,
    backgroundColor: "rgba(105, 105, 105, 0.49)",
    borderRadius: 10,
  },
  ball: {
    position: "absolute",
    left: "50%",
    bottom: 0,
    marginLeft: -PLAYER_R,
    marginBottom: PLAYER_BOTTOM,
    width: PLAYER_SIZE,
    height: PLAYER_SIZE,
    borderRadius: PLAYER_R,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    position: "absolute",
    width: PLAYER_SIZE,
    textAlign: "center",
    fontSize: 38,
    marginTop: -4,
    color: "#000",
  },
  gameOver: {
    ...StyleSheet.absoluteFillObject,
    height: "100%",
    backgroundColor: "rgba(12, 16, 32, 0.88)",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    paddingVertical: 24,
    zIndex: 10,
  },
  gameOverText: {
    color: "#ff5468",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 3,
  },
  scoreText: {
    color: "#cbd5e1",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  playBtn: {
    backgroundColor: "#4c9bff",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 8,
    elevation: 6,
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
