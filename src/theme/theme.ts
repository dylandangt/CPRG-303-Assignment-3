import { StyleSheet } from "react-native";
import type { Status } from "../schemas/applicationSchema";

export const colors = {
  primary: "#00838F",
  primaryDark: "#006069",
  primaryLight: "#E0F2F4",
  background: "#F4F9FA",
  card: "#FFFFFF",
  border: "#CFDFE2",
  text: "#12262B",
  textLight: "#546A70",
  placeholder: "#8A9FA5",
  white: "#FFFFFF",
  error: "#C62828",
  errorLight: "#FDECEC",
};

export const statusColors: Record<Status, string> = {
  Applied: "#3F51B5",
  Interview: "#B45F06",
  Offer: "#2E7D32",
  Rejected: "#C62828",
};

export const spacing = {
  small: 8,
  medium: 16,
  large: 24,
};

export const radius = {
  small: 8,
  medium: 12,
  round: 999,
};

export const fontSize = {
  small: 13,
  body: 16,
  title: 18,
  number: 22,
};

export const commonStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.medium,
    padding: spacing.medium,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: fontSize.small,
    fontWeight: "600",
    color: colors.textLight,
  },
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.small,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: fontSize.body,
    color: colors.text,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  inputError: {
    borderColor: colors.error,
    backgroundColor: colors.errorLight,
  },
  errorText: {
    fontSize: fontSize.small,
    color: colors.error,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.small,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    fontSize: fontSize.body,
    fontWeight: "700",
    color: colors.white,
  },
  buttonOutline: {
    backgroundColor: colors.card,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: radius.small,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonOutlineText: {
    fontSize: fontSize.body,
    fontWeight: "700",
    color: colors.primary,
  },
  buttonDanger: {
    backgroundColor: colors.card,
    borderColor: colors.error,
    borderWidth: 1,
    borderRadius: radius.small,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDangerText: {
    fontSize: fontSize.body,
    fontWeight: "700",
    color: colors.error,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  chip: {
    alignItems: "center",
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.round,
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  chipText: {
    fontSize: fontSize.small,
    fontWeight: "600",
    color: colors.text,
  },
  chipTextSelected: {
    color: colors.white,
  },
  emptyBox: {
    alignItems: "center",
    padding: spacing.large,
    gap: 6,
  },
  emptyTitle: {
    fontSize: fontSize.title,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
  },
  emptyText: {
    fontSize: fontSize.body,
    color: colors.textLight,
    textAlign: "center",
  },
});
