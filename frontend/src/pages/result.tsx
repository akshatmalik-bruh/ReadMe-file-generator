import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { CopyIcon, ArrowLeftIcon } from "lucide-react";
import MDEditor from "@uiw/react-md-editor";
import { toast } from "react-toastify";

export default function ResultPage() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [readme, setReadme] = useState<string>(state?.readme || "");

    useEffect(() => {
        if (!state?.readme) {
            toast.warn("No README to display. Generate one first.");
            navigate("/generate", { replace: true });
        }
    }, [state, navigate]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(readme);
            toast.success("README copied to clipboard!");
        } catch (err) {
            console.error("Failed to copy README:", err);
            toast.error("Failed to copy README.");
        }
    };

    return (
        <section className="py-8">
            {/* Top bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-800 hover:bg-gray-900 transition text-sm text-gray-300"
                    >
                        <ArrowLeftIcon className="size-4" />
                        Back
                    </button>
                    <h1 className="text-xl font-bold text-white">Your Generated README</h1>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition text-sm font-semibold shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        <CopyIcon className="size-4" />
                        Copy README
                    </button>
                </div>
            </div>

            {/* Markdown Editor */}
            <div className="rounded-xl overflow-hidden border border-gray-800 shadow-2xl bg-gray-900">
                <div data-color-mode="dark">
                    <MDEditor
                        value={readme}
                        onChange={(val) => setReadme(val || "")}
                        height={650}
                        preview="live"
                    />
                </div>
            </div>
            
            <style>{`
                .wmde-markdown-var {
                    --color-canvas-default: transparent !important;
                }
                .w-md-editor {
                    background-color: transparent !important;
                    border: none !important;
                }
                .w-md-editor-toolbar {
                    background-color: #111827 !important;
                    border-bottom: 1px solid #1f2937 !important;
                }
            `}</style>
        </section>
    );
}
