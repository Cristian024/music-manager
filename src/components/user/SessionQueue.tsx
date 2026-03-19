import type { Session } from "@/types/MusicManagerObjects";

interface SessionQueueProps {
    session: Session | null;
}

export const SessionQueue = ({ session }: SessionQueueProps) => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight">Sonando Ahora</h2>

            {!session && (
                <div className="flex items-center justify-center">
                    <p className="text-zinc-500">No hay sesión activa</p>
                </div>
            )}

            {session && session.master_queue?.length === 0 && (
                <div className="flex items-center justify-center">
                    <p className="text-zinc-500">No hay canciones en la cola</p>
                </div>
            )}

            {session && session.master_queue && session.master_queue.length > 0 && (
                <div className="relative aspect-square w-full max-w-[280px] mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-purple-500/20 border border-white/10">
                    <img src={session.master_queue?.[session.current_song_index ?? 0].image_url} alt="now playing" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                        <p className="text-xl font-bold text-white truncate">{session.master_queue?.[session.current_song_index ?? 0].title}</p>
                        <p className="text-zinc-300 truncate">{session.master_queue?.[session.current_song_index ?? 0].artist}</p>
                    </div>
                </div>
            )}

            {session && session.master_queue && session.master_queue.length > 0 && (
                <div className="pt-6 space-y-4">
                    <h3 className="text-sm font-medium text-zinc-400 px-1">A continuación</h3>
                    {session.master_queue?.slice(session.current_song_index ?? 0 + 1).map((song) => (
                        <div key={song.id} className="flex items-center gap-4 px-2 opacity-80">
                            <div className="w-10 h-10 bg-zinc-800 rounded-lg overflow-hidden shrink-0">
                                <img src={song.image_url} alt="cover" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-medium text-zinc-200 text-sm">{song.title}</p>
                                <p className="text-xs text-zinc-500">{song.artist}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}