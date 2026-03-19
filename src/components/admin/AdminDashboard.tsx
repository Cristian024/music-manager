import { useState, useEffect } from "react";
import { Play, SkipForward, SkipBack, Pause, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import QueueList from "./QueueList";
import { Toaster } from "../ui/sonner";
import { toast } from "sonner";
import { MusicManager } from "@/services/MusicManagerApi";
import type { Session, Song } from "@/types/MusicManagerObjects";

export default function AdminDashboard() {
  // Estados para simular los datos del backend
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [nowPlaying, setNowPlaying] = useState<Song | null>(null);
  const [queue, setQueue] = useState<Song[]>([]);
  const [bannedArtists, setBannedArtists] = useState<string[]>(["Bad Bunny", "Anuel AA"]);
  const [newArtist, setNewArtist] = useState<string>("");

  const handleStartSession = async () => {
    if (!session) {
      toast.error("No hay sesión activa.");
      return;
    }

    if (!session.id) {
      toast.error("La sesión no tiene un ID.");
      return;
    }

    if (session.is_active) {
      const response = await MusicManager.startPlaying(session.id);
      if (!response.result) {
        toast.error(response.message);
        return;
      }
      toast.success(response.message);
      return;
    }

    const response = await MusicManager.startSession(session.id);
    if (!response.result) {
      toast.error(response.message);
      return;
    }
    setSession(response.session);
    toast.success(response.message);
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const sId = queryParams.get('session_id');

    if (!sId || sId.trim() === "") {
      toast.error("Código QR inválido. Faltan los datos de la sesión del local.");
      return;
    }

    setSessionId(sId);
    handleValidateSession(sId);
  }, []);

  const handleValidateSession = async (sId: string) => {
    const sessionResponse = await MusicManager.getSessionById(sId);
    if (!sessionResponse.result) {
      toast.error(sessionResponse.message);
      return;
    }

    setSession(sessionResponse.session);
  }

  useEffect(() => {
    if (!sessionId) return;

    const intervalId = setInterval(() => {
      console.log("Polling: Refrescando datos de la sesión...");
      handleValidateSession(sessionId);
    }, 5000); // 5000 ms = 5 segundos

    return () => clearInterval(intervalId);
  }, [sessionId]);

  const handleNextSong = async () => {
    if (!session) {
      toast.error("No hay sesión activa.");
      return;
    }

    if (!session.id) {
      toast.error("La sesión no tiene un ID.");
      return;
    }

    const response = await MusicManager.nextSong(session.id);
    if (!response.result) {
      toast.error(response.message);
      return;
    }
    toast.success(response.message);
  };

  const handleAddBannedArtist = (e: React.FormEvent) => {
    e.preventDefault();
    if (newArtist && !bannedArtists.includes(newArtist)) {
      setBannedArtists([...bannedArtists, newArtist]);
      setNewArtist("");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 p-6 font-sans selection:bg-white/30">
      {/* HEADER */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Panel de Control</h1>
          <p className="text-zinc-400 mt-1">Gestión de sesión y reglas de reproducción</p>
        </div>
        <Button onClick={handleStartSession} className="bg-white text-black hover:bg-zinc-200 rounded-full px-6 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          {session?.is_active ? "Reproducir" : "Iniciar Sesión"}
        </Button>
      </header>
      <main>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">

          {/* COLUMNA IZQUIERDA: REGLAS Y CONFIGURACIÓN */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl rounded-2xl shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg font-medium text-white">Reglas de la Sesión</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">

                {/* Bloqueo de Artistas */}
                <div>
                  <label className="text-sm text-zinc-400 mb-2 block">Artistas Bloqueados</label>
                  <form onSubmit={handleAddBannedArtist} className="flex gap-2 mb-3">
                    <Input
                      value={newArtist}
                      onChange={(e) => setNewArtist(e.target.value)}
                      placeholder="Ej. Kanye West"
                      className="bg-black/20 border-white/10 text-white rounded-xl focus-visible:ring-1 focus-visible:ring-white/30"
                    />
                    <Button type="submit" size="icon" variant="secondary" className="rounded-xl bg-white/10 hover:bg-white/20 text-white border-0">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </form>
                  <div className="flex flex-wrap gap-2">
                    {bannedArtists.map(artist => (
                      <Badge key={artist} variant="secondary" className="bg-red-500/10 text-red-400 border border-red-500/20 rounded-md px-3 py-1 text-sm font-normal">
                        {artist}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <QueueList session={session} />
        </div>

        {/* REPRODUCTOR FLOTANTE (ESTILO APPLE MUSIC) */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full p-3 flex items-center justify-between shadow-2xl z-50">

          {/* Info Canción */}
          <div className="flex items-center gap-3 w-1/3">
            {nowPlaying ? (
              <>
                <img src={nowPlaying.image_url} alt="cover" className="w-12 h-12 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="overflow-hidden">
                  <p className="font-medium text-white text-sm truncate">{nowPlaying.title}</p>
                  <p className="text-xs text-zinc-400 truncate">{nowPlaying.artist}</p>
                </div>
              </>
            ) : (
              <div className="text-sm text-zinc-500 pl-4">Esperando música...</div>
            )}
          </div>

          {/* Controles */}
          <div className="flex items-center gap-4 w-1/3 justify-center">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white rounded-full hover:bg-white/10">
              <SkipBack className="w-5 h-5 fill-current" />
            </Button>
            <Button onClick={handleStartSession} size="icon" className="w-12 h-12 rounded-full bg-white text-black hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              {nowPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
            </Button>
            <Button onClick={handleNextSong} variant="ghost" size="icon" className="text-zinc-400 hover:text-white rounded-full hover:bg-white/10">
              <SkipForward className="w-5 h-5 fill-current" />
            </Button>
          </div>

          {/* Extra (Volumen u opciones, por ahora vacío para mantener simetría) */}
          <div className="w-1/3 flex justify-end pr-4">
            {/* Aquí podría ir un icono de volumen o configuración */}
          </div>
        </div>
      </main>

      <Toaster />


    </div>
  );
}