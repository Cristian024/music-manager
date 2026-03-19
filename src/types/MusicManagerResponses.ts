import type { Song, User } from "./MusicManagerObjects";
import type { Session } from "./MusicManagerObjects";

export interface BaseResponse {
    result: boolean;
    message: string;
}

export interface CreateUserResponse extends BaseResponse {
    user: User;
}

export interface GetSessionResponse extends BaseResponse {
    session: Session;
}

export interface GetUserResponse extends BaseResponse {
    user: User;
}

export interface JoinSessionResponse extends BaseResponse {
    user: User;
    session: Session;
}

export interface SearchSongsResponse extends BaseResponse {
    songs: Song[];
}

export interface SubmitPlaylistResponse extends BaseResponse {
    master_queue_preview: Song[];
}

export interface StartSessionResponse extends BaseResponse {
    session: Session;
}
