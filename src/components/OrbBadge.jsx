import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";

// Sirf dikhane wala orb: sign "plus" (lal) ya "minus" (neela)
const OrbBadge = ({ sign = "plus", size = 44 }) => {
  const isPlus = sign === "plus";

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.orb,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: isPlus ? colors.red : colors.blue,
          boxShadow: `0px 0px ${size / 2}px ${
            isPlus ? "rgba(255, 84, 104, 0.5)" : "rgba(76, 155, 255, 0.5)"
          }`,
        },
      ]}
    >
      <Text style={[styles.sign, { fontSize: size * 0.55, lineHeight: size }]}>
        {isPlus ? "+" : "\u2212"}
      </Text>
    </View>
  );
};

export default OrbBadge;

const styles = StyleSheet.create({
  orb: {
    alignItems: "center",
    justifyContent: "center",
  },
  sign: {
    color: colors.ink,
    fontWeight: "700",
    textAlign: "center",
    includeFontPadding: false,
  },
});
