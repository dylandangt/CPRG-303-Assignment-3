import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ApplicationRow from "../components/ApplicationRow";
import FilterBar, { type Filter } from "../components/FilterBar";
import SummaryBar from "../components/SummaryBar";
import { useApplications } from "../context/ApplicationsContext";
import type { Status } from "../schemas/applicationSchema";
import { colors, commonStyles, spacing } from "../theme/theme";

const Home = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { applications, loading } = useApplications();
  const [filter, setFilter] = useState<Filter>("All");

  if (loading) {
    return <View style={commonStyles.screen} />;
  }

  const counts: Record<Status, number> = {
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0,
  };
  applications.forEach((item) => {
    counts[item.status] += 1;
  });

  const sorted = [...applications].sort((a, b) => {
    if (a.dateApplied !== b.dateApplied) {
      return a.dateApplied < b.dateApplied ? 1 : -1;
    }
    return Number(b.id) - Number(a.id);
  });

  const visible =
    filter === "All" ? sorted : sorted.filter((item) => item.status === filter);

  const emptyMessage = () => {
    if (applications.length === 0) {
      return (
        <View style={commonStyles.emptyBox}>
          <Text style={commonStyles.emptyTitle}>No applications yet</Text>
          <Text style={commonStyles.emptyText}>
            Tap Add application below to record the first job you apply for.
          </Text>
        </View>
      );
    }

    return (
      <View style={commonStyles.emptyBox}>
        <Text style={commonStyles.emptyTitle}>No {filter} applications</Text>
        <Text style={commonStyles.emptyText}>
          Try another filter, or choose All to see everything.
        </Text>
      </View>
    );
  };

  return (
    <View style={commonStyles.screen}>
      <View style={styles.top}>
        <SummaryBar counts={counts} total={applications.length} />
        <FilterBar selected={filter} onSelect={setFilter} />
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        ListEmptyComponent={emptyMessage}
        renderItem={({ item }) => (
          <ApplicationRow
            item={item}
            onPress={() =>
              router.push({ pathname: "/form", params: { id: item.id } })
            }
          />
        )}
      />

      <View
        style={[
          styles.footer,
          { paddingBottom: insets.bottom + spacing.medium },
        ]}
      >
        <Pressable
          onPress={() => router.push("/form")}
          accessibilityRole="button"
          accessibilityLabel="Add application"
          style={({ pressed }) => [
            commonStyles.button,
            pressed && commonStyles.buttonPressed,
          ]}
        >
          <Text style={commonStyles.buttonText}>+ Add application</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  top: {
    gap: spacing.small,
    padding: spacing.medium,
    paddingBottom: spacing.small,
  },
  list: {
    padding: spacing.medium,
    paddingTop: spacing.small,
  },
  gap: {
    height: 10,
  },
  footer: {
    backgroundColor: colors.card,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingHorizontal: spacing.medium,
    paddingTop: spacing.medium,
  },
});
