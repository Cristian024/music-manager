import { Music } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { MusicManager } from "@/services/MusicManagerApi";
import { Toaster } from "../ui/sonner";
import { toast } from "sonner";
import type { Session, User } from "@/types/MusicManagerObjects";

interface RegisterUserProps {
    user: User | null;
    session: Session | null;
    setHasJoined: (hasJoined: boolean) => void;
    setUser: (user: User) => void;
    setSession: (session: Session) => void;
}

const handleJoin = async (e: React.FormEvent<HTMLFormElement>, setHasJoined: (hasJoined: boolean) => void, user: User | null, session: Session | null, setSession: (session: Session) => void, setUser: (user: User) => void) => {
    e.preventDefault();
    if (!user || !session) {
        return;
    }

    const createUserResponse = await MusicManager.createUser(user.name);
    if (!createUserResponse.result) {
        toast.error(createUserResponse.message);
        return;
    }

    if (createUserResponse.user.id == undefined){
        toast.error("Ocurrió un error inesperado");
        return;
    }

    if (session.id == undefined){
        toast.error("Ocurrió un error inesperado");
        return;
    }

    setUser(createUserResponse.user);

    const joinSessionResponse = await MusicManager.joinSession(createUserResponse.user.id, session.id);
    if (!joinSessionResponse.result) {
        toast.error(joinSessionResponse.message);
        return;
    }

    setSession(joinSessionResponse.session);
    setHasJoined(true);
};

export default function RegisterUser({ setHasJoined, user, session, setUser, setSession }: RegisterUserProps) {
    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 selection:bg-white/30 relative overflow-hidden">
            {/* Círculos difuminados de fondo estilo Apple */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]"></div>

            <div className="w-full max-w-sm z-10 text-center space-y-8">
                <div className="space-y-2">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-3xl mx-auto flex items-center justify-center border border-white/20 shadow-2xl mb-6">
                        <Music className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-semibold text-white tracking-tight">Únete a la Sesión</h1>
                    <p className="text-zinc-400">Elige la música que sonará hoy.</p>
                </div>

                <form onSubmit={(e) => handleJoin(e, setHasJoined, user, session, setSession, setUser)} className="space-y-4">
                    <Input
                        value={user?.name}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUser({ ...user, name: e.target.value })}
                        placeholder="Tu nombre o apodo"
                        className="h-14 bg-white/5 border-white/10 text-white rounded-2xl text-center text-lg focus-visible:ring-1 focus-visible:ring-white/30 placeholder:text-zinc-500"
                        required
                    />
                    <Button type="submit" disabled={session == null}
                        className="w-full h-14 bg-white text-black hover:bg-zinc-200 rounded-2xl text-lg font-medium shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                        Entrar al Local
                    </Button>
                </form>
            </div>
            <Toaster />
        </div>
    );
}