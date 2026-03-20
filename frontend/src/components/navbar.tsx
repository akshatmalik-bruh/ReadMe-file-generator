import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

interface NavLink {
    name: string;
    href: string;
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const lastScrollY = useRef(0);

    const navLinks: NavLink[] = [
        { name: "Home", href: "/" },
        { name: "Steps", href: "/#process" },
        { name: "Generate", href: "/generate" },
    ];

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
    }, [darkMode]);

    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY;
            if (currentScroll > lastScrollY.current && currentScroll > 80) {
                setShowNavbar(false);
            } else {
                setShowNavbar(true);
            }
            lastScrollY.current = currentScroll;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-40 backdrop-blur-md transition-transform duration-400 border-b
                    ${darkMode ? "bg-gray-950/60 border-gray-800" : "bg-white/60 border-gray-200"}
                    ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
            >
                <div className="flex items-center justify-between px-4 py-4 md:px-16 lg:px-24 xl:px-32">
                    {/* Left: Brand */}
                    <Link to="/" className="text-xl font-bold tracking-tight">
                        📝 ReadMe
                    </Link>

                    {/* Right: Links + Dark mode toggle */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`hover:opacity-80 transition font-medium ${darkMode ? "text-gray-300" : "text-gray-600"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`p-2 rounded-lg transition ${darkMode
                                ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
                        </button>
                    </div>

                    {/* Mobile: Hamburger + dark mode */}
                    <div className="flex items-center gap-3 md:hidden">
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`p-2 rounded-lg transition ${darkMode
                                ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                        >
                            {darkMode ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
                        </button>
                        <button onClick={() => setIsOpen(true)} className="transition active:scale-90">
                            <MenuIcon className="size-6.5" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 z-50 backdrop-blur-md transition-all duration-300
                    ${darkMode ? "bg-gray-950/90" : "bg-white/90"}
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                {navLinks.map((link) => (
                    <Link key={link.name} to={link.href} onClick={() => setIsOpen(false)}>
                        {link.name}
                    </Link>
                ))}

                <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-md bg-linear-to-b from-gray-600 to-gray-800 p-2 text-white ring-white active:ring-2"
                >
                    <XIcon />
                </button>
            </div>

            <div className="h-18" />
        </>
    );
}
