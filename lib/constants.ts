import { Directory, Paths } from "expo-file-system";

export const SONGS_PATH = new Directory(Paths.document, "songs").uri;
export const THUMBNAIL_PATH = new Directory(Paths.document, "thumbnails").uri;
