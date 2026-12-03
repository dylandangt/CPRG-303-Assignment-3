import { Controller, type Control } from "react-hook-form";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
} from "react-native";
import type { FormValues } from "../schemas/applicationSchema";
import { colors, commonStyles } from "../theme/theme";

export type TextFieldName = Exclude<keyof FormValues, "status">;

type Props = {
  control: Control<FormValues>;
  name: TextFieldName;
  label: string;
  placeholder?: string;
  required?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  multiline?: boolean;
  maxCount?: number;
  recheck?: TextFieldName[];
};

const FormField = ({
  control,
  name,
  label,
  placeholder,
  required,
  keyboardType,
  autoCapitalize,
  multiline,
  maxCount,
  recheck,
}: Props) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={{ deps: recheck }}
      render={({ field, fieldState }) => (
        <View style={commonStyles.field}>
          <Text style={commonStyles.label}>
            {label}
            {required ? " *" : ""}
          </Text>

          <TextInput
            style={[
              commonStyles.input,
              multiline && commonStyles.inputMultiline,
              fieldState.error && commonStyles.inputError,
            ]}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder={placeholder}
            placeholderTextColor={colors.placeholder}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoCorrect={false}
            multiline={multiline}
            accessibilityLabel={required ? `${label}, required` : label}
            accessibilityHint={fieldState.error?.message}
          />

          {maxCount !== undefined && (
            <Text
              style={[
                styles.count,
                field.value.length > maxCount && commonStyles.errorText,
              ]}
            >
              {field.value.length} / {maxCount}
            </Text>
          )}

          {fieldState.error && (
            <Text style={commonStyles.errorText} accessibilityRole="alert">
              {fieldState.error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
};

export default FormField;

const styles = StyleSheet.create({
  count: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: "right",
  },
});
