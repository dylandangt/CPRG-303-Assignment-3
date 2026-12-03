import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Application, FormValues } from "../schemas/applicationSchema";
import {
  loadApplications,
  saveApplications,
} from "../storage/applicationStorage";

type ApplicationsContextType = {
  applications: Application[];
  loading: boolean;
  addApplication: (values: FormValues) => Promise<void>;
  updateApplication: (id: string, values: FormValues) => Promise<void>;
  removeApplication: (id: string) => Promise<void>;
};

const ApplicationsContext = createContext<ApplicationsContextType | null>(null);

type ProviderProps = {
  children: ReactNode;
};

export const ApplicationsProvider = ({ children }: ProviderProps) => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setApplications(await loadApplications());
      } catch {
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const saveList = async (next: Application[]) => {
    await saveApplications(next);
    setApplications(next);
  };

  const addApplication = async (values: FormValues) => {
    const id = Date.now().toString();
    await saveList([...applications, { ...values, id }]);
  };

  const updateApplication = async (id: string, values: FormValues) => {
    await saveList(
      applications.map((item) => (item.id === id ? { ...values, id } : item)),
    );
  };

  const removeApplication = async (id: string) => {
    await saveList(applications.filter((item) => item.id !== id));
  };

  return (
    <ApplicationsContext.Provider
      value={{
        applications,
        loading,
        addApplication,
        updateApplication,
        removeApplication,
      }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
};

export const useApplications = () => {
  const context = useContext(ApplicationsContext);

  if (context === null) {
    throw new Error("useApplications must be used inside ApplicationsProvider");
  }

  return context;
};
