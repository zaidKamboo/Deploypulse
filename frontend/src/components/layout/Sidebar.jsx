import { NavLink } from "react-router-dom";
import {
    Activity,
    Box,
    ChartNoAxesCombined,
    CircleAlert,
    Command,
    LayoutDashboard,
    Rocket,
    X,
} from "lucide-react";

const navigation = [
    {
        label: "OVERVIEW",
        items: [
            { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
            { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
        ],
    },
    {
        label: "WORKSPACE",
        items: [
            { name: "Projects", path: "/projects", icon: Box },
            { name: "Deployments", path: "/deployments", icon: Rocket },
            { name: "Incidents", path: "/incidents", icon: CircleAlert },
            { name: "Activity Logs", path: "/activity", icon: Activity },
        ],
    },
];

const Sidebar = ({ isOpen, onClose }) => {
    return (
        <aside
            className={`
                fixed inset-y-0 left-0 z-50 flex w-64 flex-col
                border-r border-white/[0.07] bg-[#0c0e12]
                transition-transform duration-200 ease-out
                lg:translate-x-0
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
            `}
        >
            {/* Brand */}
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-[#07110c]">
                        <Command size={20} strokeWidth={2.5} />
                    </div>

                    <div>
                        <h1 className="text-[15px] font-semibold tracking-wide text-white">
                            DeployPulse
                        </h1>
                        <p className="text-[10px] tracking-wider text-zinc-500">
                            DEPLOYMENT CONTROL
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white lg:hidden"
                >
                    <X size={18} />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-3 py-6">
                {navigation.map((section) => (
                    <div key={section.label} className="mb-7">
                        <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.14em] text-zinc-600">
                            {section.label}
                        </p>

                        <div className="space-y-1">
                            {section.items.map(({ name, path, icon: Icon }) => (
                                <NavLink
                                    key={path}
                                    to={path}
                                    end
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${isActive
                                            ? "bg-emerald-400/10 text-emerald-400"
                                            : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <Icon
                                                size={17}
                                                strokeWidth={1.8}
                                                className={
                                                    isActive
                                                        ? "text-emerald-400"
                                                        : "text-zinc-500 group-hover:text-zinc-300"
                                                }
                                            />

                                            <span>{name}</span>

                                            {isActive && (
                                                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Bottom status */}
            <div className="shrink-0 border-t border-white/[0.07] p-4">
                <div className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>

                    <div>
                        <p className="text-xs font-medium text-zinc-300">
                            All systems operational
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-600">
                            Platform status
                        </p>
                    </div>
                </div>

                <div className="mt-4 flex items-center justify-between px-1 text-[10px] text-zinc-600">
                    <span>DeployPulse</span>
                    <span>v1.0.0</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;