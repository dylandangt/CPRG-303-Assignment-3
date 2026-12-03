import { StyleSheet, Text, View } from "react-native";
import { STATUSES, type Status } from "../schemas/applicationSchema";
import { colors, commonStyles, fontSize, statusColors } from "../theme/theme";

type Props = {
  counts: Record<Status, number>;
  total: number;
};

const SummaryBar = ({ counts, total }: Props) => {
  return (
    <View
      style={[commonStyles.card, styles.bar]}
      accessible
      accessibilityLabel={`${total} applications. ${counts.Applied} applied, ${counts.Interview} interview, ${counts.Offer} offer, ${counts.Rejected} rejected.`}
    >
      <View style={styles.item}>
        <Text style={[styles.number, { color: colors.primary }]}>{total}</Text>
        <Text style={styles.label}>Total</Text>
      </View>

      {STATUSES.map((status) => (
        <View key={status} style={styles.item}>
          <Text style={[styles.number, { color: statusColors[status] }]}>
            {counts[status]}
          </Text>
          <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
            {status}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default SummaryBar;

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    paddingHorizontal: 8,
  },
  item: {
    flex: 1,
    alignItems: "center",
  },
  number: {
    fontSize: fontSize.number,
    fontWeight: "700",
  },
  label: {
    fontSize: fontSize.small,
    color: colors.textLight,
  },
});
