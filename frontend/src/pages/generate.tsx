import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2Icon, SparklesIcon, GithubIcon, GlobeIcon, ImageIcon, FileTextIcon, TrendingUpIcon } from "lucide-react";
import axios from "axios";


export default function GeneratePage() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        githubUrl: "",
        deployedUrl: "",
        imageUrl: "",
        projectDescription: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.githubUrl.trim() || !formData.projectDescription.trim()) return;

        setLoading(true);
        try {
            const res = await axios.post("http://localhost:3000/api/git/giturl", {
                githubUrl: formData.githubUrl,
                deployedUrl: formData.deployedUrl || undefined,
                imageUrl: formData.imageUrl || undefined,
                projectDescription: formData.projectDescription,
            });

            if (res.data.success) {
                navigate("/result", { state: { readme: res.data.readme } });
            }
        } catch (err: any) {
            const message = err?.response?.data?.message || "Something went wrong. Please try again.";
            alert(message);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[85vh] gap-6">
                <div className="relative flex items-center justify-center">
                    <div className="absolute size-20 rounded-full border-4 border-purple-500/20 animate-ping" />
                    <div className="size-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl shadow-purple-500/30">
                        <Loader2Icon className="size-7 text-white animate-spin" />
                    </div>
                </div>
                <div className="text-center space-y-2">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Analysing your codebase...</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                        Scanning files, detecting your stack, and crafting your README. This may take a few seconds.
                    </p>
                </div>
                <div className="flex gap-1.5 mt-2">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="size-2 rounded-full bg-purple-500"
                            style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
                        />
                    ))}
                </div>
                <style>{`
                    @keyframes bounce {
                        0%, 100% { transform: translateY(0); opacity: 0.4; }
                        50% { transform: translateY(-6px); opacity: 1; }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <section className="flex flex-col items-center justify-center min-h-[85vh] py-12 px-4">
            <div className="flex items-center gap-2  dark:text-white mb-6 animate-fade-in">
                <TrendingUpIcon className="size-4" />
                <span className="text-sm font-medium">Trusted by 2,000+ developers</span>
            </div>

            <h1 className="text-center text-4xl md:text-6xl font-bold tracking-tight mb-4 text-gray-900 dark:text-white">
                Generate <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Complete</span> READMEs
            </h1>

            <p className="text-center text-gray-500 dark:text-gray-400 max-w-lg mb-12">
                Paste your GitHub link and optionally add a screenshot, live demo, or custom description. AI handles the rest.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl shadow-gray-200/50 dark:shadow-none space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* GitHub URL */}
                    <div className="col-span-1 md:col-span-2">
                        <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                            <GithubIcon className="size-3.5" />
                            Repository URL <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="url"
                            name="githubUrl"
                            value={formData.githubUrl}
                            onChange={handleChange}
                            required
                            placeholder="https://github.com/username/project"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-purple-500/50 dark:focus:border-purple-500/50 transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                        />
                    </div>

                    {/* Deployed URL */}
                    <div>
                        <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                            <GlobeIcon className="size-3.5" />
                            Live Demo URL
                        </label>
                        <input
                            type="url"
                            name="deployedUrl"
                            value={formData.deployedUrl}
                            onChange={handleChange}
                            placeholder="https://demo.example.com"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-purple-500/50 dark:focus:border-purple-500/50 transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                        />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                            <ImageIcon className="size-3.5" />
                            Screenshot URL
                        </label>
                        <input
                            type="url"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            placeholder="https://example.com/image.png"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-purple-500/50 dark:focus:border-purple-500/50 transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600"
                        />
                    </div>
                </div>

                {/* Description — now required */}
                <div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                        <FileTextIcon className="size-3.5" />
                        Project Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleChange}
                        rows={3}
                        required
                        placeholder="Explain your project in a few words..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-800 dark:text-gray-100 outline-none focus:ring-2 focus:ring-purple-500/50 dark:focus:border-purple-500/50 transition-all resize-none placeholder:text-gray-400 dark:placeholder:text-gray-600"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={!formData.githubUrl.trim() || !formData.projectDescription.trim()}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-b from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-xl shadow-gray-200 dark:shadow-none translate-y-0 active:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <SparklesIcon className="size-5" />
                    <span>Generate Awesome README</span>
                </button>
            </form>

        </section>
    );
}