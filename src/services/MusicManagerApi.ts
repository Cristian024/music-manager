import type { CreateUserResponse, GetUserResponse, GetSessionResponse, JoinSessionResponse, SearchSongsResponse, SubmitPlaylistResponse, StartSessionResponse } from "@/types/MusicManagerResponses";
import type { Song } from "@/types/MusicManagerObjects";
import type { User } from "@/types/MusicManagerObjects";
import type { Session } from "@/types/MusicManagerObjects";

export const MusicManager = {
    async getUserById(userId: string): Promise<GetUserResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/users/${userId}`);
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', user: {} as User };
            }
            return data as Promise<GetUserResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', user: {} as User };
        }
    },
    async createUser(userName: string): Promise<CreateUserResponse> {
        try {
            const response = await fetch("http://127.0.0.1:8000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({name: userName}),
            });
            const data = await response.json() as CreateUserResponse;
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', user: {} as User };
            }

            localStorage.setItem("user", JSON.stringify(data.user));

            return data;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', user: {} as User };
        }
    },
    async joinSession(userId: string, sessionId: string): Promise<JoinSessionResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/users/${userId}/join`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({session_id: sessionId}),
            });
            const data = await response.json() as JoinSessionResponse;
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', user: {} as User, session: {} as Session };
            }

            localStorage.setItem("user", JSON.stringify(data.user));
            
            return data;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', user: {} as User, session: {} as Session };
        }
    },
    async getSessionById(sessionId: string): Promise<GetSessionResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/sessions/${sessionId}`);
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', session: {} as Session };
            }
            return data as Promise<GetSessionResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', session: {} as Session };
        }
    },
    async searchSongs(query: string): Promise<SearchSongsResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/songs/search?q=${query}&limit=20`);
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', songs: [] };
            }
            return data as Promise<SearchSongsResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', songs: [] };
        }
    },
    async submitPlaylist(playlist: Song[], sessionId: string, userId: string): Promise<SubmitPlaylistResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/sessions/${sessionId}/submit_playlist`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    user_id: userId,
                    songs: playlist,
                }),
            });
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', master_queue_preview: [] };
            }
            return data as Promise<SubmitPlaylistResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', master_queue_preview: [] };
        }
    },
    async startSession(sessionId: string): Promise<StartSessionResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/sessions/${sessionId}/start`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', session: {} as Session };
            }
            return data as Promise<StartSessionResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', session: {} as Session };
        }
    },
    async startPlaying(sessionId: string): Promise<StartSessionResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/sessions/${sessionId}/play`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', session: {} as Session };
            }
            return data as Promise<StartSessionResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', session: {} as Session };
        }
    },
    async nextSong(sessionId: string): Promise<StartSessionResponse> {
        try {
            const response = await fetch(`http://127.0.0.1:8000/sessions/${sessionId}/next`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await response.json();
            if (!response.ok) {
                return { result: false, message: data.message || 'Ocurrió un error inesperado', session: {} as Session };
            }
            return data as Promise<StartSessionResponse>;
        } catch (error) {
            return { result: false, message: 'Ocurrió un error inesperado', session: {} as Session };
        }
    }
}
