import { StyleSheet, Text } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";

import { ORB_SIZE } from "../constants/constants";

const Obs = ({ orbs, index }) => {
  const ballStyle = useAnimatedStyle(() => {
    const orb = orbs.value[index];

    return {
      transform: [{ translateX: orb.x }, { translateY: orb.y }],
      opacity: orb.wait > 0 ? 0 : 1,
    };
  });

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
    top: 0,
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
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
