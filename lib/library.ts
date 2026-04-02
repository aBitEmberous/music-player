import { updateSongLibrary } from "@/lib/fetchers/songs";
import { generateAlbumData } from "@/lib/fetchers/albums";

export async function reloadLibrary() {
    await updateSongLibrary();
    console.log("imported songs");
    await generateAlbumData();
}
