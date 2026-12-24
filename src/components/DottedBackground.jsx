import { StyleSheet } from "react-native";
import Svg, { Circle, Pattern, Rect } from "react-native-svg";

const DottedBackground = () => {
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
        <Circle cx="2" cy="2" r="1.5" fill="#ffffff" opacity="0.08" />
      </Pattern>

      <Rect width="100%" height="100%" fill="url(#dots)" />
    </Svg>
  );
};

export default DottedBackground;
