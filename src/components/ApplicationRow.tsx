import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Application } from "../schemas/applicationSchema";
import {
  colors,
  commonStyles,
  fontSize,
  spacing,
  statusColors,
} from "../theme/theme";
import StatusBadge from "./StatusBadge";

type Props = {
  item: Application;
  onPress: () => void;
};

const ApplicationRow = ({ item, onPress }: Props) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item.company}, ${item.jobTitle}, ${item.status}, applied ${item.dateApplied}`}
      accessibilityHint="Opens this application so you can edit or delete it"
      style={({ pressed }) => [
        commonStyles.card,
        styles.row,
        { borderLeftColor: statusColors[item.status] },
        pressed && commonStyles.buttonPressed,
      ]}
    >
      <View style={styles.top}>
        <Text style={styles.company} numberOfLines={1}>
          {item.company}
        </Text>
        <Text style={styles.date}>{item.dateApplied}</Text>
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {item.jobTitle}
      </Text>

      <StatusBadge status={item.status} />
    </Pressable>
  );
};

export default ApplicationRow;

const styles = StyleSheet.create({
  row: {
    gap: 6,
    borderLeftWidth: 6,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.small,
  },
  company: {
    flex: 1,
    fontSize: fontSize.title,
    fontWeight: "700",
    color: colors.text,
  },
  date: {
    fontSize: fontSize.small,
    color: colors.textLight,
  },
  title: {
    fontSize: fontSize.body,
    color: colors.textLight,
  },
});
