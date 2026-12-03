import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ApplicationsProvider } from "../context/ApplicationsContext";
import { colors } from "../theme/theme";

const RootLayout = () => {
  return (
    <ApplicationsProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: "700" },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Job Applications" }} />
        <Stack.Screen name="form" options={{ title: "Application" }} />
      </Stack>
    </ApplicationsProvider>
  );
};

export default RootLayout;
