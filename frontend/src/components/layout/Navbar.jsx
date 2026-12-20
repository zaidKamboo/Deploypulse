import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Activity,
    AlertCircle,
    Bell,
    ChevronDown,
    Command,
    FolderKanban,
    LayoutDashboard,
    LogOut,
    Menu,
    Rocket,
    Search,
    UserRound,
    X,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const searchItems = [
    {
        title: "Dashboard",
        description: "View workspace overview",
        path: "/dashboard",
        icon: LayoutDashboard,
        keywords: "home overview analytics",
    },
    {
        title: "Projects",
        description: "Manage your projects",
        path: "/projects",
        icon: FolderKanban,
        keywords: "workspace repositories",
    },
    {
        title: "Deployments",
        description: "Track deployment activity",
        path: "/deployments",
        icon: Rocket,
        keywords: "release production staging",
    },
    {
        title: "Incidents",
        description: "Monitor and resolve incidents",
        path: "/incidents",
        icon: AlertCircle,
        keywords: "errors issues bugs",
    },
    {
        title: "Activity Logs",
        description: "View recent workspace activity",
        path: "/activity",
        icon: Activity,
        keywords: "history events logs",
    },
];

const Navbar = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [profileOpen, setProfileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);

    const searchInputRef = useRef(null);

    const userName = user?.name || "Developer";
    const userEmail = user?.email || "";
    const initial = userName.charAt(0).toUpperCase();

    // Filter searchable navigation items
    const filteredItems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        if (!query) return searchItems;

        return searchItems.filter((item) => {
            const searchableText = [
                item.title,
                item.description,
                item.keywords,
            ]
                .join(" ")
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [searchQuery]);

    // Open and close search
    const openSearch = () => {
        setProfileOpen(false);
        setSearchOpen(true);
        setSearchQuery("");
        setActiveIndex(0);
    };

    const closeSearch = () => {
        setSearchOpen(false);
        setSearchQuery("");
        setActiveIndex(0);
    };

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event) => {
            const isSearchShortcut =
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k";

            if (isSearchShortcut) {
                event.preventDefault();
                setProfileOpen(false);
                setSearchOpen((open) => !open);
                setSearchQuery("");
                setActiveIndex(0);
                return;
            }

            if (!searchOpen) return;

            if (event.key === "Escape") {
                closeSearch();
            }

            if (event.key === "ArrowDown") {
                event.preventDefault();

                setActiveIndex((current) =>
                    Math.min(current + 1, filteredItems.length - 1)
                );
            }

            if (event.key === "ArrowUp") {
                event.preventDefault();

                setActiveIndex((current) =>
                    Math.max(current - 1, 0)
                );
            }

            if (event.key === "Enter" && filteredItems.length > 0) {
                event.preventDefault();

                const selectedItem = filteredItems[activeIndex];

                if (selectedItem) {
                    navigate(selectedItem.path);
                    closeSearch();
                }
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [searchOpen, filteredItems, activeIndex, navigate]);

    // Automatically focus search input
    useEffect(() => {
        if (searchOpen) {
            const timer = setTimeout(() => {
                searchInputRef.current?.focus();
            }, 50);

            return () => clearTimeout(timer);
        }
    }, [searchOpen]);

    // Reset active selection when search results change
    useEffect(() => {
        setActiveIndex(0);
    }, [searchQuery]);

    const handleNavigate = (path) => {
        navigate(path);
        closeSearch();
    };

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <>
            <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-white/[0.07] bg-[#090b0f]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">

                {/* Left section */}
                <div className="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open navigation menu"
                        className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white lg:hidden"
                    >
                        <Menu size={21} />
                    </button>

                    <div className="hidden items-center gap-2 text-sm sm:flex">
                        <span className="text-zinc-500">Workspace</span>
                        <span className="text-zinc-700">/</span>
                        <span className="font-medium text-zinc-200">Overview</span>
                    </div>

                    <span className="text-sm font-medium text-zinc-200 sm:hidden">
                        DeployPulse
                    </span>
                </div>

                {/* Right section */}
                <div className="flex items-center gap-2 sm:gap-4">

                    {/* Global Search */}
                    <button
                        type="button"
                        onClick={openSearch}
                        aria-label="Open global search"
                        className="hidden h-9 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-xs text-zinc-500 transition hover:border-emerald-400/30 hover:text-zinc-300 sm:flex"
                    >
                        <Search size={15} />
                        <span>Search...</span>

                        <kbd className="ml-5 flex items-center gap-1 rounded border border-white/10 px-1.5 py-0.5 text-[10px]">
                            <Command size={10} />
                            K
                        </kbd>
                    </button>

                    {/* Mobile Search */}
                    <button
                        type="button"
                        onClick={openSearch}
                        aria-label="Open search"
                        className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white sm:hidden"
                    >
                        <Search size={18} />
                    </button>



                    <div className="mx-1 hidden h-7 w-px bg-white/10 sm:block" />

                    {/* Profile */}
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setProfileOpen((open) => !open)}
                            aria-expanded={profileOpen}
                            aria-label="Open profile menu"
                            className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-white/[0.05]"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-sm font-semibold text-emerald-400">
                                {initial}
                            </div>

                            <div className="hidden text-left md:block">
                                <p className="max-w-32 truncate text-xs font-medium text-zinc-200">
                                    {userName}
                                </p>
                                <p className="text-[10px] text-zinc-500">
                                    {user?.role || "Developer"}
                                </p>
                            </div>

                            <ChevronDown
                                size={14}
                                className="hidden text-zinc-500 md:block"
                            />
                        </button>

                        {profileOpen && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Close profile menu"
                                    className="fixed inset-0 z-40 cursor-default"
                                    onClick={() => setProfileOpen(false)}
                                />

                                <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-xl border border-white/10 bg-[#12151b] shadow-2xl shadow-black/40">
                                    <div className="border-b border-white/[0.07] px-4 py-3">
                                        <p className="truncate text-sm font-medium text-zinc-200">
                                            {userName}
                                        </p>
                                        <p className="mt-1 truncate text-xs text-zinc-500">
                                            {userEmail}
                                        </p>
                                    </div>

                                    <div className="p-1.5">
                                        <button
                                            type="button"
                                            onClick={() => { setProfileOpen(false); navigate("/account") }}
                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-zinc-400 transition hover:bg-white/5 hover:text-white"
                                        >
                                            <UserRound size={15} />
                                            Account
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-red-400 transition hover:bg-red-400/10"
                                        >
                                            <LogOut size={15} />
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Global Search Modal */}
            {searchOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[15vh] backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeSearch();
                        }
                    }}
                >
                    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#11141a] shadow-2xl shadow-black/50">

                        {/* Search Input */}
                        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
                            <Search size={19} className="shrink-0 text-emerald-400" />

                            <input
                                ref={searchInputRef}
                                type="text"
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                                placeholder="Search pages and workspace..."
                                className="h-14 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-600"
                            />

                            <button
                                type="button"
                                onClick={closeSearch}
                                className="rounded-md p-1.5 text-zinc-500 hover:bg-white/5 hover:text-white"
                                aria-label="Close search"
                            >
                                <X size={17} />
                            </button>
                        </div>

                        {/* Search Results */}
                        <div className="max-h-[350px] overflow-y-auto p-2">
                            <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                                Navigation
                            </p>

                            {filteredItems.length > 0 ? (
                                filteredItems.map((item, index) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.path}
                                            type="button"
                                            onClick={() => handleNavigate(item.path)}
                                            onMouseEnter={() => setActiveIndex(index)}
                                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition ${activeIndex === index
                                                ? "bg-emerald-400/10"
                                                : "hover:bg-white/[0.04]"
                                                }`}
                                        >
                                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] text-zinc-400">
                                                <Icon size={17} />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-medium text-zinc-200">
                                                    {item.title}
                                                </p>

                                                <p className="mt-0.5 text-xs text-zinc-500">
                                                    {item.description}
                                                </p>
                                            </div>

                                            {activeIndex === index && (
                                                <span className="text-[10px] text-zinc-500">
                                                    Enter ↵
                                                </span>
                                            )}
                                        </button>
                                    );
                                })
                            ) : (
                                <div className="py-10 text-center">
                                    <Search
                                        size={24}
                                        className="mx-auto mb-3 text-zinc-600"
                                    />

                                    <p className="text-sm text-zinc-400">
                                        No results found
                                    </p>

                                    <p className="mt-1 text-xs text-zinc-600">
                                        Try another search term.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-3">
                            <div className="flex items-center gap-3 text-[10px] text-zinc-600">
                                <span>↑↓ Navigate</span>
                                <span>↵ Select</span>
                                <span>ESC Close</span>
                            </div>

                            <span className="text-[10px] font-medium text-emerald-400">
                                DeployPulse Search
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;