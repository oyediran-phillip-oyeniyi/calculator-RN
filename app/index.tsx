import Button from "@/components/Button";
import { ButtonList, Colors } from "@/utils/constants";
import { Stack } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  const [state, setState] = useState({
    result: "0" as string,
    operator: "" as string,
    firstValue: "" as string,
  });

  const handleButtonPress = (
    type: "top" | "right" | "number",
    value: string,
  ) => {
    if (type === "number") {
      if (state.result === "0") {
        setState((prev) => ({
          ...prev,
          result: value,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          result: prev.result + value,
        }));
      }
    }

    if (value === "C") {
      setState((prev) => ({
        ...prev,
        result: "0",
        firstValue: "",
        operator: "",
      }));
    }

    if (value === "⌫") {
      setState((prev) => ({
        ...prev,
        result: prev.result.length > 1 ? prev.result.slice(0, -1) : "0",
      }));
    }

    if ((type === "right" && value !== "=") || value == "%") {
      let newResult = state.result;

      if (state.operator && state.firstValue) {
        const num1 = parseFloat(state.firstValue);
        const num2 = parseFloat(state.result);

        if (state.operator === "+") newResult = (num1 + num2).toString();
        else if (state.operator === "-") newResult = (num1 - num2).toString();
        else if (state.operator === "x") newResult = (num1 * num2).toString();
        else if (state.operator === "÷") newResult = (num1 / num2).toString();
        else if (state.operator === "%") newResult = (num1 % num2).toString();
      }
      setState((prev) => ({
        ...prev,
        firstValue: newResult,
        operator: value,
        result: "0",
      }));
    }

    if (value === "=") {
      const num1 = parseFloat(state.firstValue);
      const num2 = parseFloat(state.result);

      if (state.operator === "+") {
        setState((prev) => ({
          ...prev,
          result: (num1 + num2).toString(),
        }));
      } else if (state.operator === "-") {
        setState((prev) => ({
          ...prev,
          result: (num1 - num2).toString(),
        }));
      } else if (state.operator === "x") {
        setState((prev) => ({
          ...prev,
          result: (num1 * num2).toString(),
        }));
      } else if (state.operator === "÷") {
        setState((prev) => ({
          ...prev,
          result: (num1 / num2).toString(),
        }));
      } else if (state.operator === "%") {
        setState((prev) => ({
          ...prev,
          result: (num1 % num2).toString(),
        }));
      }

      setState((prev) => ({
        ...prev,
        operator: "",
        firstValue: "",
      }));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["bottom", "left", "right"]}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: "Calculator",
          headerTitleAlign: "center",
          headerTintColor: Colors.btnTop,
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: 900,
          },
          headerBackVisible: false,
        }}
      />
      <View style={styles.container}>
        <View style={styles.display}>
          <Text style={styles.subresult}>
            {state.firstValue + state.operator}
          </Text>
          <Text style={styles.result}>{state.result}</Text>
        </View>
        <View style={styles.keypad}>
          {ButtonList.map((each, index) => (
            <Button
              value={each.value}
              key={index}
              type={each.type}
              onPress={() => handleButtonPress(each.type, each.value)}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  display: {
    backgroundColor: Colors.gray,
    flex: 1,
    color: Colors.btnRight,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  keypad: {
    flex: 2,
    backgroundColor: Colors.light,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    height: "100%",
    gap: 15,
    marginTop: 30,
  },
  result: {
    color: "black",
    fontSize: 52,
    fontWeight: 400,
  },
  subresult: {
    color: "black",
    fontSize: 32,
    fontWeight: 200,
  },
});
