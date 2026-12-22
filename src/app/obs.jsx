import { useEffect } from "react";
import { StyleSheet, Text, useWindowDimensions } from "react-native";
import Animated, {
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const BALL_DIMENSION = 40;
const GRAVITY = 300;
const TOP = 70;

const Obs = ({ delay, R, X, Y, isPlaying, onScore }) => {
  const { width, height } = useWindowDimensions();
  const velocityY = useSharedValue(0);
  const obstacleX = useSharedValue(Math.random() * (width - BALL_DIMENSION));
  const obstacleY = useSharedValue(0);
  const wait = useSharedValue(delay / 1000);

  const checkCollision = (x1, y1, r1, x2, y2, r2) => {
    "worklet";

    const dx = x1 - x2;
    const dy = y1 - y2;

    const distance = Math.sqrt(dx * dx + dy * dy);

    return distance <= r1 + r2;
  };

  const gameLoop = useFrameCallback((frame) => {
    const time = (frame.timeSincePreviousFrame ?? 0) / 1000;

    const dt = Math.min(time, 0.032);

    if (wait.value > 0) {
      wait.value -= dt;
      return;
    }

    velocityY.value += GRAVITY * dt;

    obstacleY.value += velocityY.value * dt;

    const collide = checkCollision(
      X.value,
      Y.value,
      R,
      obstacleX.value + BALL_DIMENSION / 2,
      TOP + obstacleY.value + BALL_DIMENSION / 2,
      BALL_DIMENSION / 2,
    );

    if (collide || obstacleY.value - BALL_DIMENSION / 2 > height) {
      obstacleY.set(0);
      velocityY.set(0);
      obstacleX.value = Math.random() * (width - BALL_DIMENSION);
      if (collide) scheduleOnRN(onScore);
    }
  }, false);

  useEffect(() => {
    gameLoop.setActive(isPlaying);
  }, [isPlaying, gameLoop]);

  const ballStyle = useAnimatedStyle(() => ({
    opacity: wait.value > 0 ? 0 : 1,
    transform: [
      { translateX: obstacleX.value },
      { translateY: obstacleY.value },
    ],
  }));

  return (
    <Animated.View style={[styles.ball, ballStyle]}>
      <Text style={styles.text}>-</Text>
    </Animated.View>
  );
};

export default Obs;

const styles = StyleSheet.create({
  ball: {
    position: "absolute",
    left: 0,
    top: TOP,
    width: BALL_DIMENSION,
    height: BALL_DIMENSION,
    borderRadius: BALL_DIMENSION / 2,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4c9bff",
    boxShadow: "0px -4px 4px 5px rgba(76, 155, 255, 0.25)",
  },
  text: {
    fontSize: 38,
    color: "#000",
    marginTop: -10,
  },
});
