import { Colors } from "@/utils/constants";
import React, { FC } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface IButton {
  value: string;
  onPress?: () => void;
  type: "top" | "right" | "number";
}
const Button: FC<IButton> = ({ value = 0, onPress, type }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor:
            type === "top"
              ? Colors.btnTop
              : type === "right"
                ? Colors.btnRight
                : Colors.btnLight,
        },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          { color: type === "number" ? Colors.dark : Colors.white },
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    height: 70,
    width: 70,
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.btnLight,
  },
  text: {
    fontSize: 36,
    fontWeight: 200,
  },
});
