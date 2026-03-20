import { LockIcon, MailIcon, UserIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import API_URL from "../config/api";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await axios.post(`${API_URL}/api/auth/register`, {
                username,
                email,
                password
            });

            if (response.data.success) {
                login(response.data.token);
                toast.success("Account created! Welcome to README GEN.");
                navigate("/");
            }
        } catch (err: any) {
            const msg = err.response?.data?.message || "Registration failed. Please try again.";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center min-h-screen justify-center max-w-6xl px-4 mx-auto py-10">
            <div className="flex-1 flex flex-col items-center justify-center">
                <form onSubmit={handleSubmit} className="md:w-96 w-full flex flex-col items-center justify-center">
                    <h2 className="text-4xl text-white font-medium font-outfit text-center">Join Us</h2>
                    <p className="text-sm text-gray-400 mt-3 mb-10 text-center">Start generating professional READMEs in seconds</p>

                    <div className="flex items-center w-full bg-transparent border border-gray-800 focus-within:border-indigo-500 h-12 rounded-full overflow-hidden pl-5 gap-2 transition-all shadow-sm">
                        <UserIcon size={18} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Username"
                            className="bg-transparent placeholder-gray-600 outline-none text-sm w-full h-full text-white"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex items-center mt-4 w-full bg-transparent border border-gray-800 focus-within:border-indigo-500 h-12 rounded-full overflow-hidden pl-5 gap-2 transition-all shadow-sm">
                        <MailIcon size={18} className="text-gray-500" />
                        <input
                            type="email"
                            placeholder="Email address"
                            className="bg-transparent placeholder-gray-600 outline-none text-sm w-full h-full text-white"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="flex items-center mt-4 w-full bg-transparent border border-gray-800 focus-within:border-indigo-500 h-12 rounded-full overflow-hidden pl-5 gap-2 transition-all shadow-sm">
                        <LockIcon size={18} className="text-gray-500" />
                        <input
                            type="password"
                            placeholder="Create Password"
                            className="bg-transparent placeholder-gray-600 outline-none text-sm w-full h-full text-white"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-10 w-full h-11 rounded-full text-white font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 active:scale-[0.98]"
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>

                    <p className="text-gray-500 text-sm mt-6">
                        Already have an account? <Link className="text-indigo-400 hover:text-indigo-300 underline font-medium" to="/login">Sign in</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
