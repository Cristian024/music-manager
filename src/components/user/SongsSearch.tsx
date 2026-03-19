import { Search, Send, Plus, Check } from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import type { Song } from "@/types/MusicManagerObjects"
import { useState } from "react"
import { MusicManager } from "@/services/MusicManagerApi"
import { toast } from "sonner"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "../ui/drawer"

interface SongsSearchProps {
    myPlaylist: Song[];
    addToMyList: (song: Song) => void;
    sendPlaylistToLocal: () => void;
    removeFromMyList: (song: Song) => void;
}

const handleSearch = async (searchQuery: string, setMockSearchResults: React.Dispatch<React.SetStateAction<Song[]>>, searchTimeout: NodeJS.Timeout | null, setSearchTimeout: React.Dispatch<React.SetStateAction<NodeJS.Timeout | null>>) => {
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }

    if (searchQuery.trim() === "") {
        return;
    }

    setSearchTimeout(setTimeout(async () => {
        const response = await MusicManager.searchSongs(searchQuery);
        if (!response.result) {
            toast.error(response.message);
            return;
        }
        setMockSearchResults(response.songs);
    }, 500));
}

export const SongsSearch = ({ myPlaylist, addToMyList, sendPlaylistToLocal, removeFromMyList }: SongsSearchProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [mockSearchResults, setMockSearchResults] = useState<Song[]>([]);
    const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);
    return (
        <div className="space-y-8 flex flex-col h-full">

            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <Input
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        handleSearch(e.target.value, setMockSearchResults, searchTimeout, setSearchTimeout)
                        setSearchQuery(e.target.value)
                    }}
                    placeholder="Buscar canción o artista..."
                    className="h-12 pl-12 bg-white/5 border-white/10 text-white rounded-full focus-visible:ring-1 focus-visible:ring-white/30"
                />
            </div>

            <div className="space-y-3 h-[50vh] no-scrollbar overflow-y-auto">
                <h3 className="text-sm font-medium text-zinc-400 px-1">Resultados</h3>
                {mockSearchResults.map((song) => (
                    <div key={song.id} className="flex items-center gap-4 p-2 rounded-2xl hover:bg-white/5 transition-colors">
                        <img src={song.image_url} alt="cover" className="w-12 h-12 rounded-xl object-cover" />
                        <div className="flex-1 overflow-hidden">
                            <p className="font-medium text-white truncate">{song.title}</p>
                            <p className="text-sm text-zinc-400 truncate">{song.artist}</p>
                        </div>
                        <Button
                            onClick={() => (
                                myPlaylist.find(s => s.id === song.id) ? removeFromMyList(song) : addToMyList(song)
                            )}
                            variant="ghost"
                            size="icon"
                            className="shrink-0 text-white rounded-full hover:bg-white/10"
                        >
                            {myPlaylist.find(s => s.id === song.id) ? <Check className="w-5 h-5 text-green-400" /> : <Plus className="w-5 h-5" />}
                        </Button>
                    </div>
                ))}
            </div>

            {myPlaylist.length > 0 && (
                <Drawer>
                    <DrawerTrigger asChild>
                        <Card className="bg-blue-500/10 border-blue-500/20 backdrop-blur-md rounded-3xl mt-auto">
                            <CardContent className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-blue-100">Tu selección</p>
                                    <p className="text-sm text-blue-300/70">{myPlaylist.length} canciones</p>
                                </div>
                                <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 cursor-pointer h-10 w-30">
                                    <Send className="w-5 h-5 mr-2" />
                                    Enviar
                                </Button>
                            </CardContent>
                        </Card>
                    </DrawerTrigger>
                    <DrawerContent className="h-[80vh] bg-zinc-950 border-t border-white/10 rounded-t-3xl">
                        <DrawerHeader>
                            <DrawerTitle className="text-white">Tu selección</DrawerTitle>
                            <DrawerDescription className="text-zinc-400 no-scrollbar overflow-y-auto h-[60vh]">
                                {myPlaylist.map((song) => (
                                    <div key={song.id} className="flex items-center gap-4 p-2 rounded-2xl hover:bg-white/5 transition-colors">
                                        <img src={song.image_url} alt="cover" className="w-12 h-12 rounded-xl object-cover" />
                                        <div className="flex-1 overflow-hidden">
                                            <p className="font-medium text-white truncate">{song.title}</p>
                                            <p className="text-sm text-zinc-400 truncate">{song.artist}</p>
                                        </div>
                                        <Button
                                            onClick={() => (
                                                myPlaylist.find(s => s.id === song.id) ? removeFromMyList(song) : addToMyList(song)
                                            )}
                                            variant="ghost"
                                            size="icon"
                                            className="shrink-0 text-white rounded-full hover:bg-white/10"
                                        >
                                            {myPlaylist.find(s => s.id === song.id) ? <Check className="w-5 h-5 text-green-400" /> : <Plus className="w-5 h-5" />}
                                        </Button>
                                    </div>
                                ))}
                            </DrawerDescription>
                        </DrawerHeader>
                        <DrawerFooter>
                            <Button onClick={sendPlaylistToLocal} className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 cursor-pointer h-12 w-full">
                                <Send className="w-5 h-5 mr-2" />
                                Enviar
                            </Button>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            )}
        </div>
    )
}