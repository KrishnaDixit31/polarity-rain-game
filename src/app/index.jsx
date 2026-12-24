import { StatusBar } from "expo-status-bar";
import { Heart, Pause, Play } from "lucide-react-native";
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
import DottedBackground from "../components/DottedBackground";
import GameOverScreen from "../components/gameOverScreen";
import Obs from "../components/obs";
import PauseScreen from "../components/PauseScreen";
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
  const [lives, setLives] = useState(3);

  const playerX = useDerivedValue(() => width / 2 + offset.value);
  const playerY = useDerivedValue(
    () => containerHeight.value - PLAYER_BOTTOM - PLAYER_R,
  );

  const addScore = useCallback((n) => {
    setScore((prev) => prev + n);
  }, []);

  const updateLives = useCallback(() => {
    setLives((prev) => {
      const nextLives = prev - 1;

      if (nextLives <= 0) {
        setGameOver(true);
        setIsPlaying(false);
        return 0;
      }

      return nextLives;
    });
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
            scheduleOnRN(updateLives);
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
    setGameOver(false);
    setScore(0);
    setLives(3);

    offset.value = 0;

    orbs.value = createOrbs(width);

    setIsPlaying(true);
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
          <DottedBackground />
          <View style={styles.row}>
            <View style={styles.scoreContainer}>
              <Text style={styles.heading}>Score</Text>
              <Text style={styles.scoreCount}>{score}</Text>
            </View>
            <View style={styles.livesContainer}>
              {Array.from({ length: 3 }).map((_, index) => (
                <Heart
                  key={index}
                  size={24}
                  color={index < lives ? "#ff5468" : "#555"}
                  fill={index < lives ? "#ff5468" : "transparent"}
                />
              ))}
            </View>
            <Pressable
              onPress={toggleGameState}
              style={styles.btn}
              hitSlop={16}
            >
              {isPlaying === true ? (
                <Pause size={24} color="#f4f6ff" />
              ) : (
                <Play size={24} color="#f4f6ff" />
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
          </View>
          {gameOver && (
            <GameOverScreen
              score={score}
              lives={lives}
              onPlayAgain={restartGame}
              onHome={() => {
                // Home navigation baad mein connect karenge.
              }}
            />
          )}
          {isPlaying === false && !gameOver && (
            <PauseScreen
              score={score}
              lives={lives}
              onResume={() => setIsPlaying(true)}
              onRestart={restartGame}
            />
          )}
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
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  scoreContainer: {
    alignItems: "center",
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    color: "#A3ADCC",
    textTransform: "uppercase",
  },
  scoreCount: {
    fontSize: 44,
    fontWeight: "700",
    color: "#f4f6ff",
  },
  livesContainer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
  },
  btn: {
    alignSelf: "flex-start",
    backgroundColor: "#141A33",
    borderWidth: 1,
    borderColor: "#2A3358",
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
});
