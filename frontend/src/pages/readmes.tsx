import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import API_URL from "../config/api";
import { GithubIcon, Loader2Icon, FileTextIcon, ArrowRightIcon } from "lucide-react";

interface Readme {
    _id: string;
    githubUrl: string;
    projectDescription: string;
    readme: string;
    deployedUrl?: string;
    createdAt?: string;
}

export default function ReadmesPage() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [readmes, setReadmes] = useState<Readme[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReadmes = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/data/readmes`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.data.success) {
                    setReadmes(res.data.readmes);
                }
            } catch (err: any) {
                toast.error(err.response?.data?.message || "Failed to load your READMEs.");
            } finally {
                setLoading(false);
            }
        };

        fetchReadmes();
    }, [token]);

    const handleOpen = (readme: Readme) => {
        // Navigate to the result/editor page with this readme's content
        navigate("/result", { state: { readme: readme.readme } });
    };

    // Extract repo name from GitHub URL
    const getRepoName = (url: string) => {
        try {
            const parts = url.replace(/\/$/, "").split("/");
            return parts[parts.length - 1];
        } catch {
            return url;
        }
    };

    const getRepoOwner = (url: string) => {
        try {
            const parts = url.replace(/\/$/, "").split("/");
            return parts[parts.length - 2];
        } catch {
            return "";
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
                <div className="relative flex items-center justify-center">
                    <div className="absolute size-16 rounded-full border-4 border-indigo-500/20 animate-ping" />
                    <div className="size-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
                        <Loader2Icon className="size-6 text-white animate-spin" />
                    </div>
                </div>
                <p className="text-sm font-medium text-gray-400 animate-pulse">Fetching your READMEs...</p>
            </div>
        );
    }

    return (
        <section className="min-h-[85vh] py-12 px-4 max-w-5xl mx-auto">
            {/* Header */}
            <div className="mb-10">
                <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium mb-3">
                    <FileTextIcon className="size-4" />
                    <span>Your History</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    Your READMEs
                </h1>
                <p className="text-gray-400 mt-3 text-sm max-w-xl">
                    All the READMEs you've generated. Click any card to open and edit it in the editor.
                </p>
            </div>

            {readmes.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[40vh] gap-5 text-center">
                    <div className="size-20 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center">
                        <FileTextIcon className="size-9 text-gray-600" />
                    </div>
                    <div>
                        <p className="text-white text-lg font-semibold">No READMEs yet</p>
                        <p className="text-gray-500 text-sm mt-1">Generate your first README to see it here.</p>
                    </div>
                    <button
                        onClick={() => navigate("/generate")}
                        className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        Generate a README
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {readmes.map((readme) => (
                        <button
                            key={readme._id}
                            onClick={() => handleOpen(readme)}
                            className="group text-left bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-2xl p-5 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-0.5 active:scale-[0.98]"
                        >
                            {/* Repo info */}
                            <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="flex items-center gap-2 min-w-0">
                                    <div className="shrink-0 size-9 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center">
                                        <GithubIcon className="size-4 text-gray-300" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-white font-semibold text-sm truncate">
                                            {getRepoName(readme.githubUrl)}
                                        </p>
                                        <p className="text-gray-500 text-xs truncate">
                                            {getRepoOwner(readme.githubUrl)}
                                        </p>
                                    </div>
                                </div>
                                <div className="shrink-0 size-8 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ArrowRightIcon className="size-4 text-indigo-400" />
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-4">
                                {readme.projectDescription}
                            </p>

                            {/* Footer */}
                            <div className="flex items-center justify-between">
                                <a
                                    href={readme.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors truncate max-w-[60%]"
                                >
                                    {readme.githubUrl.replace("https://github.com/", "github.com/")}
                                </a>
                                {readme.deployedUrl && (
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                        Live
                                    </span>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {/* Generate more CTA */}
            {readmes.length > 0 && (
                <div className="mt-10 flex justify-center">
                    <button
                        onClick={() => navigate("/generate")}
                        className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-800 hover:border-indigo-500/50 text-gray-300 hover:text-white text-sm font-medium transition-all"
                    >
                        Generate another README
                        <ArrowRightIcon className="size-4" />
                    </button>
                </div>
            )}
        </section>
    );
}
