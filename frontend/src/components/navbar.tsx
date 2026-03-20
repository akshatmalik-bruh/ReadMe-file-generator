import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface NavLink {
    name: string;
    href: string;
}

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(true);
    const lastScrollY = useRef(0);

    const navLinks: NavLink[] = [
        { name: "Home", href: "/" },
        { name: "ReadMe's", href: "/readmes" },
        { name: "Generate", href: "/generate" },
    ];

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

    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout("manual");
        navigate("/");
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-40 backdrop-blur-md transition-transform duration-400 border-b bg-gray-950/60 border-gray-800
                    ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
            >
                <div className="flex items-center justify-between px-4 py-4 md:px-16 lg:px-24 xl:px-32">
                    {/* Left: Brand */}
                    <Link to="/" className="text-xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-300 hover:scale-105 transition-transform duration-200">
                        README
                    </Link>

                    {/* Right: Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`hover:opacity-80 transition font-medium text-gray-300`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="h-6 w-px bg-gray-800 mx-2" />

                        {isLoggedIn ? (
                            <button
                                onClick={handleLogout}
                                className="px-6 py-2 rounded-full border border-white text-sm font-semibold hover:bg-white hover:text-black transition duration-300 active:scale-95"
                            >
                                Logout
                            </button>
                        ) : (
                            <Link
                                to="/login"
                                className="px-6 py-2 rounded-full bg-white text-black text-sm font-semibold hover:shadow-lg transition duration-300 active:scale-95"
                            >
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile: Hamburger */}
                    <div className="flex items-center gap-3 md:hidden">
                        <button onClick={() => setIsOpen(true)} className="transition active:scale-90 text-white">
                            <MenuIcon className="size-6.5" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 z-50 backdrop-blur-md transition-all duration-300 bg-gray-950/90
                    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                {navLinks.map((link) => (
                    <Link key={link.name} to={link.href} onClick={() => setIsOpen(false)} className="hover:scale-110 transition-transform text-gray-100">
                        {link.name}
                    </Link>
                ))}

                {isLoggedIn ? (
                    <button onClick={handleLogout} className="text-red-500 font-bold mt-4">
                        Logout
                    </button>
                ) : (
                    <Link to="/login" onClick={() => setIsOpen(false)} className="px-8 py-3 rounded-full bg-white text-black font-bold">
                        Login
                    </Link>
                )}

                <button
                    onClick={() => setIsOpen(false)}
                    className="mt-8 rounded-full bg-gray-800 p-4 text-gray-100 hover:rotate-90 transition-transform"
                >
                    <XIcon className="size-8" />
                </button>
            </div>

            <div className="h-18" />
        </>
    );
}
