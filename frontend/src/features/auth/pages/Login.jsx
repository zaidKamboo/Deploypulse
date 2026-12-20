import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    Activity,
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ShieldCheck,
    Zap,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const email = formData.email.trim().toLowerCase();
        const password = formData.password;

        if (!email || !password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            await login({ email, password });

            const redirectTo = location.state?.from?.pathname;

            navigate(
                redirectTo?.startsWith("/") ? redirectTo : "/dashboard",
                { replace: true }
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to login. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="relative flex min-h-dvh overflow-hidden bg-[#09090b] text-white">

            {/* Background effects */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

            {/* Main container */}
            <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col lg:flex-row">

                {/* Left section - Desktop only */}
                <section className="hidden flex-1 flex-col justify-between p-12 lg:flex xl:p-20">

                    {/* Brand */}
                    <Link to="/login" className="inline-flex w-fit items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
                            <Activity className="h-6 w-6 text-emerald-400" />
                        </div>

                        <span className="text-2xl font-bold tracking-tight">
                            Deploy<span className="text-emerald-400">Pulse</span>
                        </span>
                    </Link>

                    {/* Hero content */}
                    <div className="my-12 max-w-xl">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-xs font-medium text-emerald-400">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                            Your deployment command center
                        </div>

                        <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
                            Ship faster.
                            <br />
                            Monitor smarter.
                            <br />
                            <span className="text-emerald-400">
                                Stay in control.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-md text-base leading-8 text-zinc-400">
                            Track deployments, monitor incidents and manage
                            your development workflow from one centralized
                            platform.
                        </p>

                        {/* Feature cards */}
                        <div className="mt-12 grid gap-4 sm:grid-cols-2">

                            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                                    <Zap className="h-5 w-5 text-emerald-400" />
                                </div>

                                <h3 className="text-sm font-semibold text-white">
                                    Deployment Tracking
                                </h3>

                                <p className="mt-2 text-xs leading-5 text-zinc-500">
                                    Keep track of every deployment and its status.
                                </p>
                            </div>

                            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                                    <ShieldCheck className="h-5 w-5 text-blue-400" />
                                </div>

                                <h3 className="text-sm font-semibold text-white">
                                    Incident Management
                                </h3>

                                <p className="mt-2 text-xs leading-5 text-zinc-500">
                                    Organize incidents and stay informed.
                                </p>
                            </div>

                        </div>
                    </div>

                    <p className="text-xs text-zinc-600">
                        © {new Date().getFullYear()} DeployPulse. Built for reliable deployments.
                    </p>

                </section>

                {/* Right section - Login */}
                <section className="flex min-h-dvh w-full items-center justify-center px-4 py-8 sm:px-8 lg:w-[520px] lg:flex-none lg:border-l lg:border-zinc-800 lg:px-12 xl:w-[580px]">

                    <div className="w-full max-w-md">

                        {/* Mobile brand */}
                        <div className="mb-8 text-center lg:hidden">

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                                <Activity className="h-7 w-7 text-emerald-400" />
                            </div>

                            <h1 className="text-3xl font-bold tracking-tight">
                                Deploy<span className="text-emerald-400">Pulse</span>
                            </h1>

                            <p className="mt-2 text-sm text-zinc-400">
                                Your deployment command center.
                            </p>

                        </div>

                        {/* Login card */}
                        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">

                            <div className="mb-8">

                                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                                    Welcome back
                                </p>

                                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                    Sign in to your account
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-zinc-400">
                                    Enter your credentials to access your workspace.
                                </p>

                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">

                                {/* Email */}
                                <div>

                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-zinc-300"
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">

                                        <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                            className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                        />

                                    </div>

                                </div>

                                {/* Password */}
                                <div>

                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-medium text-zinc-300"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">

                                        <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                            className="h-12 w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            aria-pressed={showPassword}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-white"
                                        >
                                            {showPassword ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>

                                    </div>

                                </div>

                                {/* Error message */}
                                {error && (
                                    <div
                                        role="alert"
                                        aria-live="polite"
                                        className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-5 text-red-400"
                                    >
                                        {error}
                                    </div>
                                )}

                                {/* Submit button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-semibold text-black transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            Sign in
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>

                            </form>

                            {/* Register link */}
                            <div className="mt-7 border-t border-zinc-800 pt-6 text-center">

                                <p className="text-sm text-zinc-400">
                                    Don't have an account?{" "}
                                    <Link
                                        to="/register"
                                        className="font-semibold text-emerald-400 transition hover:text-emerald-300"
                                    >
                                        Create account
                                    </Link>
                                </p>

                            </div>

                        </div>

                        {/* Footer */}
                        <p className="mt-7 text-center text-xs leading-5 text-zinc-600">
                            © {new Date().getFullYear()} DeployPulse. All rights reserved.
                        </p>

                    </div>

                </section>

            </div>

        </main>
    );
}

export default Login;