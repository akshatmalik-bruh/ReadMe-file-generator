import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const words = ["Beautiful", "Professional", "Stunning", "Perfect"];

export default function HeroHeading() {
    const [wordIndex, setWordIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];

        if (!deleting && charIndex === currentWord.length) {
            setTimeout(() => setDeleting(true), 2000);
            return;
        }

        if (deleting && charIndex === 0) {
            setDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(
            () => setCharIndex((prev) => prev + (deleting ? -1 : 1)),
            deleting ? 40 : 80
        );

        return () => clearTimeout(timeout);
    }, [charIndex, deleting, wordIndex]);

    const animatedText = words[wordIndex].substring(0, charIndex);

    return (
        <section id="home" className="mt-24 flex flex-col items-center justify-center min-h-[75vh]">


            <h1 className="text-center text-5xl/[1.15] md:text-7xl/[1.1] font-bold max-w-4xl tracking-tight dark:text-white">
                Generate{" "}
                <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                        {animatedText}
                    </span>
                    <span className="animate-pulse text-purple-500">|</span>
                </span>
                <br />
                README Files Instantly
            </h1>

            <p className="text-center text-base md:text-lg  dark:text-gray-400 max-w-xl mt-6 leading-relaxed">
                Just paste your GitHub URL and let AI craft a complete, professional
                README.md — with features, tech stack, structure, and more.
            </p>

            <div className="flex items-center gap-4 mt-10">
                <Link
                    to="/generate"
                    className="bg-linear-to-b from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black transition-all px-7 py-3 text-white rounded-xl font-medium shadow-lg shadow-gray-300 dark:shadow-gray-900 hover:scale-105 duration-200"
                >
                    Get Started →
                </Link>
                <a
                    href="https://github.com/akshatmalik-bruh/ReadMe-file-generator"
                    target="_blank"
                    className="px-7 py-3 border border-gray-200 dark:border-gray-700 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition hover:scale-105 duration-200"
                >
                    ⭐ GitHub
                </a>
            </div>

            {/* Decorative gradient blob */}
            <div className="relative mt-6 w-full max-w-3xl h-16 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 dark:from-indigo-900/30 dark:via-purple-900/30 dark:to-pink-900/30 blur-3xl opacity-40 rounded-full" />
            </div>
        </section>
    );
}
