import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CountResultInput } from "../backend";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export function useCountHistory() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery({
    queryKey: ["countHistory", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return [];
      const principal = identity.getPrincipal();
      return actor.getCountHistory(principal);
    },
    enabled: !!actor && !isFetching && !!identity,
  });
}

export function useCountPieces() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      imageData,
      mimeType,
    }: {
      imageData: Uint8Array;
      mimeType: string;
    }) => {
      if (!actor) throw new Error("No actor available");
      return actor.countPiecesFromImage(imageData, mimeType);
    },
  });
}

export function useSaveCountResult() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();

  return useMutation({
    mutationFn: async (countResultInput: CountResultInput) => {
      if (!actor) throw new Error("No actor available");
      return actor.saveCountResult(countResultInput);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["countHistory", identity?.getPrincipal().toString()],
      });
    },
  });
}
