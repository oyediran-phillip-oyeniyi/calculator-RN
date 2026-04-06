import { Colors } from "@/utils/constants";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.white },
        animation: "fade",
      }}
    ></Stack>
  );
}
