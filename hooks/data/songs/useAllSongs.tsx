import useSWR from "swr";
import { getAllSongs } from "@/lib/fetchers/songs";

export function useAllSongs() {
    const { data, isLoading, error, mutate } = useSWR("all-songs", getAllSongs);

    return {
        data,
        isLoading,
        error,
        mutate,
    };
}
