import { Search, ListMusic } from "lucide-react"
import type { TabState } from "@/types/UiTypes";

interface NavigationVarProps {
    setActiveTab: (tab: TabState) => void;
    activeTab: TabState;
}

export const NavigationVar = ({ setActiveTab, activeTab }: NavigationVarProps) => {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[400px] bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full p-2 flex items-center justify-between shadow-2xl z-50">
            <button
                onClick={() => setActiveTab("search")}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-full transition-all duration-300 ${activeTab === "search" ? "bg-white/10 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
            >
                <Search className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-medium">Búsqueda</span>
            </button>

            <button
                onClick={() => setActiveTab("queue")}
                className={`flex-1 flex flex-col items-center justify-center py-2 rounded-full transition-all duration-300 ${activeTab === "queue" ? "bg-white/10 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
            >
                <ListMusic className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-medium">Local</span>
            </button>
        </div>
    )
}