import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface Props {
  seconds: number;
  onResend: () => void;
}

export const Timer: React.FC<Props> = ({ seconds, onResend }) => {
  if (seconds > 0) return <Text>Resend in {seconds}s</Text>;

  return (
    <TouchableOpacity onPress={onResend} testID="resend-btn">
      <Text style={{ color: "blue" }}>Resend OTP</Text>
    </TouchableOpacity>
  );
};

export default Timer;