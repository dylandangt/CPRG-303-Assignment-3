import { StyleSheet, Text, View } from "react-native";
import type { Status } from "../schemas/applicationSchema";
import { colors, fontSize, radius, statusColors } from "../theme/theme";

type Props = {
  status: Status;
};

const StatusBadge = ({ status }: Props) => {
  return (
    <View style={[styles.badge, { backgroundColor: statusColors[status] }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
};

export default StatusBadge;

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: radius.round,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  text: {
    fontSize: fontSize.small,
    fontWeight: "700",
    color: colors.white,
  },
});
