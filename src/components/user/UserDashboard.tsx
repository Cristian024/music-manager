import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import RegisterUser from "./RegisterUser";
import { Toaster } from "../ui/sonner";
import { toast } from "sonner";
import type { Session, Song, User } from "@/types/MusicManagerObjects";
import { MusicManager } from "@/services/MusicManagerApi";
import { SongsSearch } from "./SongsSearch";
import { NavigationVar } from "./NavigationVar";
import type { TabState } from "@/types/UiTypes";
import { SessionQueue } from "./SessionQueue";

export default function UserView() {
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [hasJoined, setHasJoined] = useState<boolean>(false);

    const [activeTab, setActiveTab] = useState<TabState>("search");

    const [myPlaylist, setMyPlaylist] = useState<Song[]>([]);

    const addToMyList = (song: Song) => {
        if (!myPlaylist.find(s => s.id === song.id)) {
            setMyPlaylist([...myPlaylist, song]);
        }
    };

    const removeFromMyList = (song: Song) => {
        setMyPlaylist(myPlaylist.filter(s => s.id !== song.id));
    };

    const sendPlaylistToLocal = async () => {
        if (myPlaylist.length === 0) {
            toast.error("No hay canciones en la playlist");
            return;
        }

        if (!session?.id || !user?.id) {
            toast.error("No se pudo obtener la sesión o el usuario");
            return;
        }

        const response = await MusicManager.submitPlaylist(myPlaylist, session.id, user.id);
        if (!response.result) {
            toast.error(response.message);
            return;
        }
        toast.success(response.message);
        setSession({ ...session, master_queue: response.master_queue_preview });
    };

    const handleLeaveSession = () => {
        setHasJoined(false);
        setMyPlaylist([]);
        localStorage.removeItem("user");
        localStorage.removeItem("session_id");
        toast.success("Has salido de la sesión");
        alert("¡Gracias por venir! Aquí tienes el link de la playlist de hoy: " + session?.spotify_playlist_url);
    };

    useEffect(() => {
        const queryParams = new URLSearchParams(window.location.search);
        const sId = queryParams.get('session_id');

        if (!sId || sId.trim() === "") {
            toast.error("Código QR inválido. Faltan los datos de la sesión del local.");
            return;
        }

        setSessionId(sId);
        handleValidateSession(sId)
    }, []);

    useEffect(() => {
        if (!sessionId) return;

        const intervalId = setInterval(() => {
            handleValidateSession(sessionId);
        }, 5000);

        return () => clearInterval(intervalId);
    }, [sessionId]);

    const handleValidateSession = async (sId: string) => {
        const sessionResponse = await MusicManager.getSessionById(sId);
        if (!sessionResponse.result) {
            toast.error(sessionResponse.message);
            return;
        }

        setSession(sessionResponse.session);

        const userStorage = localStorage.getItem("user");
        if (userStorage) {
            console.log("Usuario encontrado en localStorage");
            const user = JSON.parse(userStorage);

            const userResponse = await MusicManager.getUserById(user.id);
            if (!userResponse.result) {
                toast.error(userResponse.message);
                return;
            }

            const joinResponse = await MusicManager.joinSession(user.id, sId);
            if (!joinResponse.result) {
                toast.error(joinResponse.message);
                return;
            }

            setSession(joinResponse.session);
            setUser(joinResponse.user);
            setHasJoined(true);
        }
    }

    if (!hasJoined) {
        return (
            <RegisterUser setHasJoined={setHasJoined} user={user} session={session} setUser={setUser} setSession={setSession} />
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col md:max-w-md md:mx-auto md:border-x md:border-white/10 relative overflow-hidden">

            <header className="px-6 py-4 flex justify-between items-center bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-40 border-b border-white/5">
                <div>
                    <p className="text-xs text-zinc-400 font-medium tracking-wider uppercase">Local Activo</p>
                    <p className="text-lg font-semibold truncate text-white">Hola, {user?.name}</p>
                </div>
                <Button onClick={handleLeaveSession} variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-white/10 rounded-full">
                    <LogOut className="w-5 h-5" />
                </Button>
            </header>

            <main className="flex-1 p-6 pb-28">

                {activeTab === "search" && (
                    <SongsSearch
                        myPlaylist={myPlaylist}
                        addToMyList={addToMyList}
                        removeFromMyList={removeFromMyList}
                        sendPlaylistToLocal={sendPlaylistToLocal}
                    />
                )}

                {activeTab === "queue" && (
                    <SessionQueue session={session} />
                )}
            </main>
            
            <NavigationVar
                setActiveTab={setActiveTab}
                activeTab={activeTab}
            />
            <Toaster />
        </div>
    );
}