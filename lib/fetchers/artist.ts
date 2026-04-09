import { db } from "@/lib/db";
import { song } from "@/db/schema";
import { ilike, like } from "drizzle-orm";
import { mapRecordToAppFormat } from "@/lib/helpers";

export interface ArtistInfo {
    idArtist: string;
    strArtist: string;
    strArtistStripped: any;
    strArtistAlternate: string;
    strLabel: string;
    idLabel: string;
    intFormedYear: string;
    intBornYear: string;
    intDiedYear: any;
    strDisbanded: any;
    strStyle: string;
    strGenre: string;
    strMood: string;
    strWebsite: string;
    strFacebook: string;
    strTwitter: string;
    strBiography: string;
    strBiographyDE: string;
    strBiographyFR: string;
    strBiographyCN: string;
    strBiographyIT: string;
    strBiographyJP: string;
    strBiographyRU: string;
    strBiographyES: string;
    strBiographyPT: string;
    strBiographySE: string;
    strBiographyNL: string;
    strBiographyHU: string;
    strBiographyNO: string;
    strBiographyIL: string;
    strBiographyPL: string;
    strGender: string;
    intMembers: string;
    strCountry: string;
    strCountryCode: string;
    strArtistThumb: string;
    strArtistLogo: string;
    strArtistCutout: string;
    strArtistClearart: string;
    strArtistWideThumb: string;
    strArtistFanart: string;
    strArtistFanart2: string;
    strArtistFanart3: string;
    strArtistFanart4: string;
    strArtistBanner: string;
    strMusicBrainzID: string;
    strISNIcode: any;
    strLastFMChart: string;
    intCharted: string;
    strLocked: string;
}

interface ArtistInfoResponse {
    artists: ArtistInfo[];
}

export async function getArtistInfo(artist: string) {
    const res = await fetch(
        `https://www.theaudiodb.com/api/v1/json/123/search.php?s=${artist.toLowerCase()}`,
    );
    if (!res.ok) {
        return null;
    }

    return ((await res.json()) as ArtistInfoResponse).artists[0] as ArtistInfo;
}

export async function getAristSongs(artist: string, limit = 999) {
    console.log(artist);
    const data = await db
        .select()
        .from(song)
        .where(like(song.artist, `${artist}%`))
        .limit(limit);
    return data.map((d) => mapRecordToAppFormat(d));
}
