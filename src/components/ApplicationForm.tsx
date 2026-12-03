import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApplications } from "../context/ApplicationsContext";
import {
  STATUSES,
  applicationSchema,
  type FormValues,
  type Status,
} from "../schemas/applicationSchema";
import {
  colors,
  commonStyles,
  fontSize,
  spacing,
  statusColors,
} from "../theme/theme";
import { getToday } from "../utils/dates";
import FormField from "./FormField";

type Props = {
  id?: string;
};

const emptyForm: FormValues = {
  company: "",
  jobTitle: "",
  location: "",
  dateApplied: "",
  status: "Applied",
  salaryMin: "",
  salaryMax: "",
  interviewDate: "",
  offerAmount: "",
  contactEmail: "",
  notes: "",
};

const ApplicationForm = ({ id }: Props) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { applications, addApplication, updateApplication, removeApplication } =
    useApplications();

  const [existing] = useState(() =>
    applications.find((item) => item.id === id),
  );

  const {
    control,
    handleSubmit,
    watch,
    getValues,
    setValue,
    trigger,
    clearErrors,
    formState: { isSubmitting, errors, submitCount },
  } = useForm<FormValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onTouched",
    defaultValues: { ...emptyForm, ...existing },
  });

  const status = watch("status");
  const offerAmount = watch("offerAmount");

  const showOfferAmount = status === "Offer" || offerAmount !== "";
  const hasErrors = submitCount > 0 && Object.keys(errors).length > 0;

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const onSubmit = async (values: FormValues) => {
    try {
      if (existing) {
        await updateApplication(existing.id, values);
      } else {
        await addApplication(values);
      }
      goBack();
    } catch {
      Alert.alert(
        "Could not save",
        "Your application was not saved. Please try again.",
      );
    }
  };

  const confirmDelete = () => {
    if (!existing) {
      return;
    }

    Alert.alert("Delete application?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await removeApplication(existing.id);
            goBack();
          } catch {
            Alert.alert(
              "Could not delete",
              "Nothing was deleted. Please try again.",
            );
          }
        },
      },
    ]);
  };

  const chooseStatus = (next: Status, onChange: (value: Status) => void) => {
    onChange(next);

    if (next !== "Interview") {
      setValue("interviewDate", "");
    }
    clearErrors("interviewDate");

    if (next !== "Offer" && getValues("offerAmount") !== "") {
      trigger("offerAmount");
    } else {
      clearErrors("offerAmount");
    }
  };

  if (id && !existing) {
    return (
      <View style={[commonStyles.emptyBox, styles.missing]}>
        <Text style={commonStyles.emptyTitle}>Application not found</Text>
        <Text style={commonStyles.emptyText}>
          It may have been deleted. Go back to the list to see your
          applications.
        </Text>
        <Pressable
          style={[commonStyles.button, styles.missingButton]}
          onPress={goBack}
          accessibilityRole="button"
        >
          <Text style={commonStyles.buttonText}>Back to list</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={commonStyles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + spacing.large },
        ]}
      >
        <Text style={styles.note}>Fields marked * are required.</Text>

        <FormField
          control={control}
          name="company"
          label="Company"
          required
          autoCapitalize="words"
        />

        <FormField
          control={control}
          name="jobTitle"
          label="Job title"
          required
          autoCapitalize="words"
        />

        <FormField
          control={control}
          name="location"
          label="Location (city or Remote)"
          required
          autoCapitalize="words"
        />

        <FormField
          control={control}
          name="dateApplied"
          label="Date applied"
          required
          placeholder={`YYYY-MM-DD, like ${getToday()}`}
          keyboardType="numbers-and-punctuation"
          autoCapitalize="none"
        />

        <Controller
          control={control}
          name="status"
          render={({ field, fieldState }) => (
            <View style={commonStyles.field}>
              <Text style={commonStyles.label}>Status *</Text>

              <View style={styles.statusRow}>
                {STATUSES.map((option) => {
                  const selected = field.value === option;

                  return (
                    <Pressable
                      key={option}
                      onPress={() => chooseStatus(option, field.onChange)}
                      accessibilityRole="button"
                      accessibilityLabel={`Status ${option}`}
                      accessibilityState={{ selected }}
                      style={[
                        commonStyles.chip,
                        styles.statusChip,
                        selected && {
                          backgroundColor: statusColors[option],
                          borderColor: statusColors[option],
                        },
                      ]}
                    >
                      <Text
                        style={[
                          commonStyles.chipText,
                          selected && commonStyles.chipTextSelected,
                        ]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {fieldState.error && (
                <Text style={commonStyles.errorText} accessibilityRole="alert">
                  {fieldState.error.message}
                </Text>
              )}
            </View>
          )}
        />

        {status === "Interview" && (
          <FormField
            control={control}
            name="interviewDate"
            label="Interview date"
            required
            placeholder="YYYY-MM-DD, like 2026-12-15"
            keyboardType="numbers-and-punctuation"
            autoCapitalize="none"
          />
        )}

        {showOfferAmount && (
          <FormField
            control={control}
            name="offerAmount"
            label="Offer amount"
            required
            placeholder="Whole number, like 85000"
            keyboardType="number-pad"
          />
        )}

        <View style={styles.pair}>
          <View style={styles.half}>
            <FormField
              control={control}
              name="salaryMin"
              label="Salary minimum"
              placeholder="Optional"
              keyboardType="number-pad"
              recheck={["salaryMax"]}
            />
          </View>
          <View style={styles.half}>
            <FormField
              control={control}
              name="salaryMax"
              label="Salary maximum"
              placeholder="Optional"
              keyboardType="number-pad"
            />
          </View>
        </View>

        <FormField
          control={control}
          name="contactEmail"
          label="Contact email"
          placeholder="Optional"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <FormField
          control={control}
          name="notes"
          label="Notes"
          placeholder="Optional"
          multiline
          maxCount={500}
        />

        {hasErrors && (
          <Text
            style={[commonStyles.errorText, styles.summary]}
            accessibilityRole="alert"
          >
            Some fields need attention. Check the red boxes above, then save
            again.
          </Text>
        )}

        <Pressable
          onPress={() => {
            Keyboard.dismiss();
            handleSubmit(onSubmit)();
          }}
          disabled={isSubmitting}
          accessibilityRole="button"
          accessibilityLabel={existing ? "Save changes" : "Save application"}
          style={({ pressed }) => [
            commonStyles.button,
            (pressed || isSubmitting) && commonStyles.buttonPressed,
          ]}
        >
          <Text style={commonStyles.buttonText}>
            {existing ? "Save changes" : "Save application"}
          </Text>
        </Pressable>

        {existing && (
          <Pressable
            onPress={confirmDelete}
            accessibilityRole="button"
            accessibilityLabel="Delete this application"
            style={({ pressed }) => [
              commonStyles.buttonDanger,
              pressed && commonStyles.buttonPressed,
            ]}
          >
            <Text style={commonStyles.buttonDangerText}>
              Delete application
            </Text>
          </Pressable>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ApplicationForm;

const styles = StyleSheet.create({
  content: {
    padding: spacing.medium,
    gap: spacing.medium,
  },
  note: {
    fontSize: fontSize.small,
    color: colors.textLight,
  },
  statusRow: {
    flexDirection: "row",
    gap: 6,
  },
  statusChip: {
    flex: 1,
  },
  summary: {
    fontSize: fontSize.body,
    textAlign: "center",
  },
  pair: {
    flexDirection: "row",
    gap: spacing.small,
  },
  half: {
    flex: 1,
  },
  missing: {
    flex: 1,
    justifyContent: "center",
  },
  missingButton: {
    alignSelf: "stretch",
    marginTop: spacing.medium,
  },
});
