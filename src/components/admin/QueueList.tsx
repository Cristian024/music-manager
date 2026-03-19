import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import type { Session } from "@/types/MusicManagerObjects";
import { cn } from "@/lib/utils";

interface QueueListProps {
    session: Session | null
}

const QueueList = ({ session }: QueueListProps) => {
    return (
        <div className="lg:col-span-2">
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl rounded-2xl shadow-xl h-full">
            <CardHeader>
              <CardTitle className="text-lg font-medium text-white flex justify-between items-center">
                <span>Cola de Reproducción</span>
                <span className="text-xs font-normal text-zinc-400 bg-white/10 px-3 py-1 rounded-full">Actualización en vivo</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-2">
                  {session?.master_queue?.map((song, index) => (
                    <div key={song.id} className={cn("flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group", index === session?.current_song_index && "bg-white/5")}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-zinc-800 rounded-md overflow-hidden flex-shrink-0">
                          <img src={song.image_url} alt="cover" className="w-full h-full object-cover opacity-80" />
                        </div>
                        <div>
                          <p className="font-medium text-zinc-100 line-clamp-1">{song.title}</p>
                          <p className="text-sm text-zinc-400">{song.artist}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 transition-all rounded-full">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
    );
};

export default QueueList;