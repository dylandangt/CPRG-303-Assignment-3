import { Pressable, StyleSheet, Text, View } from "react-native";
import { STATUSES } from "../schemas/applicationSchema";
import { colors, commonStyles, statusColors } from "../theme/theme";

export const FILTERS = ["All", ...STATUSES] as const;

export type Filter = (typeof FILTERS)[number];

type Props = {
  selected: Filter;
  onSelect: (filter: Filter) => void;
};

const FilterBar = ({ selected, onSelect }: Props) => {
  return (
    <View style={styles.row}>
      {FILTERS.map((filter) => {
        const isSelected = selected === filter;
        const color = filter === "All" ? colors.primary : statusColors[filter];

        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            accessibilityRole="button"
            accessibilityLabel={`Show ${filter} applications`}
            accessibilityState={{ selected: isSelected }}
            style={[
              commonStyles.chip,
              styles.chip,
              isSelected && { backgroundColor: color, borderColor: color },
            ]}
          >
            <Text
              style={[
                commonStyles.chipText,
                isSelected && commonStyles.chipTextSelected,
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {filter}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default FilterBar;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 6,
  },
  chip: {
    flex: 1,
  },
});
