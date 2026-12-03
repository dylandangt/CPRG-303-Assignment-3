import AsyncStorage from "@react-native-async-storage/async-storage";
import { STATUSES, type Application } from "../schemas/applicationSchema";

const STORAGE_KEY = "job-applications";

export const loadApplications = async (): Promise<Application[]> => {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);

  if (saved === null) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        STATUSES.includes(item.status),
    );
  } catch {
    return [];
  }
};

export const saveApplications = async (applications: Application[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
};
