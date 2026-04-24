import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";

function useBackendActor() {
  return useActor(createActor as Parameters<typeof useActor>[0]);
}

export type SparkEvent = {
  id: string;
  title: string;
  date: string;
  type: "Online" | "Offline";
  description: string;
};

export function useOfflineEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SparkEvent[]>({
    queryKey: ["offline-events"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOnlineEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SparkEvent[]>({
    queryKey: ["online-events"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SparkEvent[]>({
    queryKey: ["all-events"],
    queryFn: async () => {
      if (!actor) return [];
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitJoinRequest() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      role,
      interest,
      message,
    }: {
      name: string;
      email: string;
      role: string;
      interest: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return { name, email, role, interest, message };
    },
  });
}
