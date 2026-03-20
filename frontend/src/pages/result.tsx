import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { CopyIcon, DownloadIcon, ArrowLeftIcon, CheckIcon } from "lucide-react";
import MDEditor from "@uiw/react-md-editor";

export default function ResultPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [readme, setReadme] = useState<string>("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const state = location.state as { readme?: string } | null;
        if (!state?.readme) {
            navigate("/generate");
            return;
        }
        setReadme(state.readme);
    }, [location, navigate]);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(readme);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const blob = new Blob([readme], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "README.md";
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section className="py-8">
            {/* Top bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate("/generate")}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition text-sm"
                    >
                        <ArrowLeftIcon className="size-4" />
                        Back
                    </button>
                    <h1 className="text-xl font-bold dark:text-white">Your Generated README</h1>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition text-sm"
                    >
                        {copied ? (
                            <>
                                <CheckIcon className="size-4 text-green-500" />
                                Copied!
                            </>
                        ) : (
                            <>
                                <CopyIcon className="size-4" />
                                Copy
                            </>
                        )}
                    </button>
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-b from-gray-700 to-gray-900 text-white hover:from-gray-800 hover:to-black transition text-sm"
                    >
                        <DownloadIcon className="size-4" />
                        Download .md
                    </button>
                </div>
            </div>

            {/* Markdown Editor */}
            <div data-color-mode="light" className="dark:hidden">
                <MDEditor
                    value={readme}
                    onChange={(val) => setReadme(val || "")}
                    height={600}
                    preview="live"
                />
            </div>
            <div data-color-mode="dark" className="hidden dark:block">
                <MDEditor
                    value={readme}
                    onChange={(val) => setReadme(val || "")}
                    height={600}
                    preview="live"
                />
            </div>
        </section>
    );
}
