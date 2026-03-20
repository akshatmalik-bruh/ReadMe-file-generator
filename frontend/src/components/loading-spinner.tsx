import { Loader2Icon } from "lucide-react";

export default function LoadingSpinner() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
            <div className="relative flex items-center justify-center">
                <div className="absolute size-16 rounded-full border-4 border-indigo-500/20 animate-ping" />
                <div className="size-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
                    <Loader2Icon className="size-6 text-white animate-spin" />
                </div>
            </div>
            <p className="text-sm font-medium text-gray-400 animate-pulse">Loading experience...</p>
        </div>
    );
}
