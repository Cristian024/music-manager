export interface Session {
    id?: string;
    name: string;
    is_active?: boolean;
    spotify_playlist_id?: string;
    spotify_playlist_url?: string;
    allowed_genres?: string[];
    banned_artists?: string[];
    master_queue?: Song[];
    created_at?: Date;
    users?: string[];
    current_song_index?: number;
}

export interface User {
    id?: string;
    name: string;
    current_session_id?: string;
    connection_id?: string;
    created_at?: Date;
    is_active?: boolean;
}

export interface Song {
    id: string;
    title: string;
    artist: string;
    image_url: string;
}