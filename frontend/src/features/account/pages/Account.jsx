
import { useState } from "react";
import {
    UserRound,
    Mail,
    ShieldCheck,
    Pencil,
    Save,
    X,
    Loader2,
    CheckCircle2,
    AlertCircle,
    CalendarDays,
    LockKeyhole,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";

const Account = () => {
    const { user, updateProfile } = useAuth();

    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
    });

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState({
        type: "",
        text: "",
    });

    // Common input styling
    const inputClasses =
        "block w-full min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-zinc-600 disabled:cursor-default disabled:text-zinc-400";

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Enable edit mode
    const handleEdit = () => {
        setFormData({
            name: user?.name || "",
            email: user?.email || "",
        });

        setMessage({ type: "", text: "" });
        setIsEditing(true);
    };

    // Cancel editing
    const handleCancel = () => {
        setFormData({
            name: user?.name || "",
            email: user?.email || "",
        });

        setIsEditing(false);
        setMessage({ type: "", text: "" });
    };

    // Update profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        const name = formData.name.trim();
        const email = formData.email.trim().toLowerCase();

        if (!name || !email) {
            setMessage({
                type: "error",
                text: "Name and email are required.",
            });
            return;
        }

        if (name.length > 100) {
            setMessage({
                type: "error",
                text: "Name cannot exceed 100 characters.",
            });
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setMessage({
                type: "error",
                text: "Please enter a valid email address.",
            });
            return;
        }

        // Avoid unnecessary API requests
        if (
            name === user?.name &&
            email === user?.email?.toLowerCase()
        ) {
            setIsEditing(false);
            return;
        }

        setLoading(true);
        setMessage({ type: "", text: "" });

        try {
            await updateProfile({ name, email });

            setIsEditing(false);

            setMessage({
                type: "success",
                text: "Your profile has been updated successfully.",
            });
        } catch (error) {
            setMessage({
                type: "error",
                text:
                    error.response?.data?.message ||
                    "Unable to update profile. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    const initial = user?.name?.charAt(0)?.toUpperCase() || "U";

    // Reusable input wrapper
    const inputWrapper =
        "flex w-full min-w-0 items-center gap-1 rounded-xl border border-white/[0.08] bg-[#111113] px-3.5 transition duration-200 focus-within:border-emerald-500/50 focus-within:ring-2 focus-within:ring-emerald-500/10";

    // Reusable section heading
    const labelClasses =
        "mb-2 block text-xs font-medium text-zinc-400";

    return (
        <div className="min-h-full space-y-6 bg-black p-4 text-white sm:space-y-7 sm:p-6 lg:p-8">

            {/* Page Header */}
            <header>
                <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
                    <span>Dashboard</span>
                    <span>/</span>
                    <span className="text-emerald-400">Account</span>
                </div>

                <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    Account Settings
                </h1>

                <p className="mt-1 text-xs leading-relaxed text-zinc-500 sm:text-sm">
                    Manage your personal information and account details.
                </p>
            </header>

            {/* Feedback Message */}
            {message.text && (
                <div
                    role="alert"
                    className={`flex items - start gap - 3 rounded - xl border px - 4 py - 3 text - xs sm: text - sm ${message.type === "success"
                        ? "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-400"
                        : "border-red-500/20 bg-red-500/[0.06] text-red-400"
                        } `}
                >
                    {message.type === "success" ? (
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    ) : (
                        <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    )}

                    <span>{message.text}</span>
                </div>
            )}

            {/* Main Layout */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">

                {/* Personal Information */}
                <section className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11141a] lg:col-span-2">

                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-5 sm:px-6 lg:px-7">
                        <div>
                            <h2 className="text-sm font-semibold sm:text-base">
                                Personal Information
                            </h2>

                            <p className="mt-1 text-[11px] text-zinc-500 sm:text-xs">
                                Your basic account information.
                            </p>
                        </div>

                        {!isEditing && (
                            <button
                                type="button"
                                onClick={handleEdit}
                                className="flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-emerald-500/30 hover:bg-emerald-500/[0.05] hover:text-emerald-400"
                            >
                                <Pencil size={14} />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    <div className="p-4 sm:p-6 lg:p-7">

                        {/* Profile Identity */}
                        <div className="mb-7 flex min-w-0 items-center gap-3 sm:gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-xl font-semibold text-emerald-400 sm:h-16 sm:w-16 sm:text-2xl">
                                {initial}
                            </div>

                            <div className="min-w-0">
                                <h3 className="truncate text-base font-semibold sm:text-lg">
                                    {user?.name || "User"}
                                </h3>

                                <p className="mt-1 break-all text-xs text-zinc-500 sm:text-sm">
                                    {user?.email || "No email available"}
                                </p>

                                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-2.5 py-1 text-[9px] font-medium uppercase tracking-wider text-emerald-400 sm:text-[10px]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    Active Account
                                </div>
                            </div>
                        </div>

                        {/* Profile Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Name and Email */}
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                {/* Full Name */}
                                <div className="min-w-0">
                                    <label
                                        htmlFor="account-name"
                                        className={labelClasses}
                                    >
                                        Full Name
                                    </label>

                                    <div className={inputWrapper}>
                                        <UserRound
                                            size={17}
                                            className="shrink-0 text-zinc-500"
                                        />

                                        <input
                                            id="account-name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={!isEditing || loading}
                                            maxLength={100}
                                            autoComplete="name"
                                            placeholder="Enter your full name"
                                            className={inputClasses}
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="min-w-0">
                                    <label
                                        htmlFor="account-email"
                                        className={labelClasses}
                                    >
                                        Email Address
                                    </label>

                                    <div className={inputWrapper}>
                                        <Mail
                                            size={17}
                                            className="shrink-0 text-zinc-500"
                                        />

                                        <input
                                            id="account-email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={!isEditing || loading}
                                            maxLength={254}
                                            autoComplete="email"
                                            placeholder="Enter your email address"
                                            className={inputClasses}
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* Account Role */}
                            <div>
                                <label
                                    htmlFor="account-role"
                                    className={labelClasses}
                                >
                                    Account Role
                                </label>

                                <div className={inputWrapper}>
                                    <ShieldCheck
                                        size={17}
                                        className="shrink-0 text-zinc-500"
                                    />

                                    <input
                                        id="account-role"
                                        type="text"
                                        value={user?.role || "User"}
                                        disabled
                                        className={inputClasses}
                                    />
                                </div>

                                <p className="mt-2 text-[10px] text-zinc-600 sm:text-[11px]">
                                    Your account role cannot be changed here.
                                </p>
                            </div>

                            {/* Form Actions */}
                            {isEditing && (
                                <div className="flex flex-col-reverse gap-3 border-t border-white/[0.06] pt-5 sm:flex-row sm:justify-end">

                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        disabled={loading}
                                        className="flex items-center justify-center gap-2 rounded-lg border border-white/[0.08] px-4 py-2.5 text-xs font-medium text-zinc-400 transition hover:bg-white/[0.04] disabled:opacity-50"
                                    >
                                        <X size={15} />
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2
                                                    size={15}
                                                    className="animate-spin"
                                                />
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <Save size={15} />
                                                Save Changes
                                            </>
                                        )}
                                    </button>

                                </div>
                            )}
                        </form>
                    </div>
                </section>

                {/* Right Sidebar */}
                <aside className="min-w-0 space-y-5">

                    {/* Security Card */}
                    <section className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-4 sm:p-5">

                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-emerald-400">
                                <LockKeyhole size={18} />
                            </div>

                            <div>
                                <h2 className="text-sm font-semibold">
                                    Account Security
                                </h2>

                                <p className="mt-1 text-[11px] text-zinc-500">
                                    Authentication status
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">

                            <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-zinc-300">
                                        Password
                                    </p>

                                    <p className="mt-1 text-[11px] text-zinc-600">
                                        Protected by encryption
                                    </p>
                                </div>

                                <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
                                    Secured
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <p className="text-xs font-medium text-zinc-300">
                                        Authentication
                                    </p>

                                    <p className="mt-1 text-[11px] text-zinc-600">
                                        JWT-based session
                                    </p>
                                </div>

                                <span className="shrink-0 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-400">
                                    Active
                                </span>
                            </div>

                        </div>
                    </section>

                    {/* Account Overview */}
                    <section className="rounded-2xl border border-white/[0.08] bg-[#11141a] p-4 sm:p-5">

                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5 text-zinc-400">
                                <CalendarDays size={18} />
                            </div>

                            <div>
                                <h2 className="text-sm font-semibold">
                                    Account Overview
                                </h2>

                                <p className="mt-1 text-[11px] text-zinc-500">
                                    Your account information
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">

                            <div className="min-w-0">
                                <p className="text-[11px] text-zinc-600">
                                    Account ID
                                </p>

                                <p className="mt-1 break-all font-mono text-xs text-zinc-300">
                                    {user?.id || "Not available"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[11px] text-zinc-600">
                                    Account Type
                                </p>

                                <p className="mt-1 text-xs capitalize text-zinc-300">
                                    {user?.role || "User"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[11px] text-zinc-600">
                                    Platform
                                </p>

                                <p className="mt-1 text-xs text-zinc-300">
                                    DeployPulse
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* Information Card */}
                    <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-4">
                        <div className="flex gap-3">
                            <ShieldCheck
                                size={17}
                                className="mt-0.5 shrink-0 text-emerald-400"
                            />

                            <p className="text-[11px] leading-relaxed text-zinc-400">
                                Keep your account information accurate.
                                Your profile details are used across
                                DeployPulse.
                            </p>
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    );
};

export default Account;
