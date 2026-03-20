import { Link } from "react-router-dom";
import { GithubIcon } from "lucide-react";

export default function Footer() {
    return (
        <footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-sm border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-10 mt-20">
            {/* Top row: Brand left, Nav right */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
                {/* Brand */}
                <div className="max-w-xs">
                    <Link to="/" className="text-xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
                        📝 ReadMe
                    </Link>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
                        AI-powered README generator that analyzes your codebase and crafts professional, production-ready documentation instantly.
                    </p>
                </div>

                {/* Nav section */}
                <div className="flex flex-wrap gap-x-12 gap-y-6">
                    {/* Navigation */}
                    <div className="flex flex-col gap-2.5">
                        <h2 className="font-semibold text-gray-900 dark:text-gray-200">Product</h2>
                        <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Home</Link>
                        <Link to="/generate" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">Generate</Link>
                    </div>

                    {/* Resources */}
                    <div className="flex flex-col gap-2.5">
                        <h2 className="font-semibold text-gray-900 dark:text-gray-200">Resources</h2>
                        <a href="https://github.com/akshatmalik-bruh/ReadMe-file-generator" target="_blank" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition flex items-center gap-2">
                            <GithubIcon className="size-3.5" /> Source
                        </a>
                        <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition">How it Works</Link>
                    </div>


                </div>
            </div>

            {/* Bottom row: Simple row, space-between */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 mt-12 border-t border-gray-100 dark:border-gray-900 text-xs text-gray-500 dark:text-gray-400">
                <p>
                    © {new Date().getFullYear()} ReadMeGen. Built by{" "}
                    <a href="https://github.com/akshatmalik-bruh" target="_blank" className="text-gray-600 dark:text-gray-400 hover:underline">akshatmalik</a>
                </p>
                <div className="flex items-center gap-6">

                    <a href="#" className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">LinkedIn</a>
                    <a href="https://github.com/akshatmalik-bruh/ReadMe-file-generator" target="_blank" className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 flex items-center gap-1.5 font-medium">
                        <GithubIcon className="size-3.5" /> Star
                    </a>
                </div>
            </div>
        </footer>
    );
}