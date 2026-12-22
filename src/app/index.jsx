import { StatusBar } from "expo-status-bar";
import { Pause, Play, RotateCcw } from "lucide-react-native";
import { useCallback, useState } from "react";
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
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDecay,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import Obs from "./obs";

const BALL_DIMENSION = 60;
const BALL_BOTTOM = 84;
const SIDE_PADDING = 24;

const array = [1, 2, 3];

const Game = () => {
  const { width } = useWindowDimensions();
  const maxOffset = width / 2 - BALL_DIMENSION / 2 - SIDE_PADDING;
  const offset = useSharedValue(0);
  const containerHeight = useSharedValue(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [resetKey, setResetKey] = useState(0);

  const restartGame = () => {
    setIsPlaying(false);
    setScore(0);
    offset.value = 0;
    setResetKey((prev) => prev + 1);
  };

  const increaseScore = useCallback(() => setScore((prev) => prev + 1), []);

  const playerX = useDerivedValue(() => width / 2 + offset.value);
  const playerY = useDerivedValue(
    () => containerHeight.value - BALL_BOTTOM - BALL_DIMENSION / 2,
  );

  const pan = Gesture.Pan()
    .onChange((event) => {
      offset.value = clamp(offset.value + event.changeX, -maxOffset, maxOffset);
    })
    .onFinalize((event) => {
      offset.value = withDecay({
        velocity: event.velocityX,
        rubberBandEffect: false,
        clamp: [
          -(width / 2) + BALL_DIMENSION / 2 + 24,
          width / 2 - BALL_DIMENSION / 2 - 24,
        ],
      });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style="light" />
      <GestureHandlerRootView style={styles.container}>
        <View
          style={styles.container}
          onLayout={(e) => {
            containerHeight.value = e.nativeEvent.layout.height;
          }}
        >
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
          {array.map((curr) => {
            return (
              <Obs
                key={`${curr}-${resetKey}`}
                delay={curr * 1000}
                R={BALL_DIMENSION / 2}
                X={playerX}
                Y={playerY}
                isPlaying={isPlaying}
                onScore={increaseScore}
              />
            );
          })}
          <View style={styles.path} />
          <GestureDetector gesture={pan}>
            <Animated.View style={[styles.ball, animatedStyle]} />
          </GestureDetector>
        </View>
      </GestureHandlerRootView>
    </SafeAreaView>
  );
};

export default Game;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141A33",
  },
  row: {
    marginTop: 12,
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
  path: {
    height: 4,
    width: "70%",
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    marginBottom: BALL_BOTTOM - 2 + BALL_DIMENSION / 2,
    backgroundColor: "rgba(105, 105, 105, 0.49)",
    borderRadius: 10,
  },
  ball: {
    position: "absolute",
    left: "50%",
    bottom: 0,
    marginLeft: -BALL_DIMENSION / 2,
    marginBottom: 84,
    width: BALL_DIMENSION,
    height: BALL_DIMENSION,
    borderRadius: BALL_DIMENSION / 2,
    backgroundColor: "#ff5468",
    boxShadow: "0px 0px 4px 5px rgba(255, 84, 104, 0.25)",
  },
});
