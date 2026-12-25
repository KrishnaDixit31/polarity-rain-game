import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

import { ORB_SIZE } from "../constants/constants";

const Obs = ({ orbs, index }) => {
  const ballStyle = useAnimatedStyle(() => {
    const orb = orbs.value[index];
    const isBlue = orb.type === 1;

    return {
      transform: [{ translateX: orb.x }, { translateY: orb.y }],
      opacity: orb.wait > 0 ? 0 : 1,
      backgroundColor: isBlue ? "#4c9bff" : "#ff5468",
      boxShadow: isBlue
        ? "0px -4px 4px 5px rgba(76, 155, 255, 0.25)"
        : "0px -4px 4px 5px rgba(255, 84, 104, 0.25)",
    };
  });

  // blue = "-", red = "+" (player ke sign se match karta hai)
  const minusStyle = useAnimatedStyle(() => ({
    opacity: orbs.value[index].type === 1 ? 1 : 0,
  }));
  const plusStyle = useAnimatedStyle(() => ({
    opacity: orbs.value[index].type === 1 ? 0 : 1,
  }));

  return (
    <Animated.View style={[styles.ball, ballStyle]}>
      <Animated.Text style={[styles.sign, minusStyle]}>
        {"\u2212"}
      </Animated.Text>
      <Animated.Text style={[styles.sign, plusStyle]}>+</Animated.Text>
    </Animated.View>
  );
};

export default Obs;

const styles = StyleSheet.create({
  ball: {
    position: "absolute",
    left: 0,
    top: 0,
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
  },
  sign: {
    position: "absolute",
    width: ORB_SIZE,
    textAlign: "center",
    fontSize: 28,
    marginTop: -4,
    color: "#000",
  },
});
