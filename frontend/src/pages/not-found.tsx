import { useNavigate } from "react-router-dom";
import { HomeIcon, ArrowLeftIcon } from "lucide-react";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 text-center select-none">
            {/* Glowing number */}
            <div className="relative mb-8">
                <p className="text-[10rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-gray-700 to-gray-900 select-none pointer-events-none">
                    404
                </p>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-40 rounded-full bg-indigo-500/10 blur-3xl" />
                </div>
            </div>

            {/* Text */}
            <h1 className="text-2xl font-bold text-white mb-2">Page not found</h1>
            <p className="text-gray-500 text-sm max-w-xs mb-10">
                The page you're looking for doesn't exist or has been moved.
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-800 text-gray-300 hover:text-white hover:border-gray-700 text-sm font-medium transition-all active:scale-95"
                >
                    <ArrowLeftIcon className="size-4" />
                    Go back
                </button>
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                >
                    <HomeIcon className="size-4" />
                    Home
                </button>
            </div>
        </div>
    );
}
