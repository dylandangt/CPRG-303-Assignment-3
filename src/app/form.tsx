import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import ApplicationForm from "../components/ApplicationForm";
import { useApplications } from "../context/ApplicationsContext";
import { commonStyles } from "../theme/theme";

const FormScreen = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { loading } = useApplications();

  return (
    <>
      <Stack.Screen
        options={{ title: id ? "Edit application" : "New application" }}
      />

      {loading ? (
        <View style={commonStyles.screen} />
      ) : (
        <ApplicationForm id={id} />
      )}
    </>
  );
};

export default FormScreen;
