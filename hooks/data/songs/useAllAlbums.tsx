import useSWR from "swr";
import { getAllAlbums } from "@/lib/fetchers/albums";

export function useAllAlbums() {
    const { data, isLoading, error, mutate } = useSWR(
        "all-albums",
        getAllAlbums,
    );

    return {
        data,
        isLoading,
        error,
        mutate,
    };
}
