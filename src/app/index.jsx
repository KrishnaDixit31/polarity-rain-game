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
import {
  BG,
  GRAVITY,
  ORB_DELAYS,
  ORB_SIZE,
  PLAYER_BOTTOM,
  PLAYER_SIZE,
  SIDE_PADDING,
} from "../constants/constants";
import Obs from "./obs";

const PLAYER_R = PLAYER_SIZE / 2;
const ORB_R = ORB_SIZE / 2;

// Initial orbs array create karne ka function
const createOrbs = (width) => {
  return ORB_DELAYS.map((delay) => ({
    x: Math.random() * (width - ORB_SIZE),
    y: -ORB_SIZE,
    vy: 0,
    wait: delay / 1000,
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
  const maxOffset = width / 2 - PLAYER_R / 2 - SIDE_PADDING;
  const offset = useSharedValue(0);
  const containerHeight = useSharedValue(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const orbs = useSharedValue(createOrbs(width));
  const isBlue = useSharedValue(1);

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
        orb.x = Math.random() * (width - ORB_SIZE);
        orb.y = -ORB_SIZE;
        orb.vy = 0;

        if (hit) {
          hits++;
        }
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
    setScore(0);

    offset.value = 0;
    orbs.value = createOrbs(width);
  };

  const tap = Gesture.Tap().onEnd(() => {
    isBlue.value = isBlue.value === 1 ? 0 : 1;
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
              onPress={() => setIsPlaying((prev) => !prev)}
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
              <Animated.View style={[styles.ball, animatedStyle]} />
            </GestureDetector>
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
  },
});
