import { useState } from "react";
import { CalendarDays, Check, ChevronDown } from "lucide-react";

const ranges = [
    { label: "Last 7 days", value: "7d" },
    { label: "Last 30 days", value: "30d" },
    { label: "Last 90 days", value: "90d" },
];

const getLocalDate = () => {
    const date = new Date();
    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset)
        .toISOString()
        .slice(0, 10);
};

const AnalyticsDateFilter = ({
    range = "30d",
    startDate = "",
    endDate = "",
    onRangeChange,
    onCustomRange,
}) => {
    const [showCustom, setShowCustom] = useState(false);
    const [customStart, setCustomStart] = useState(startDate);
    const [customEnd, setCustomEnd] = useState(endDate);

    const validRange =
        customStart &&
        customEnd &&
        customStart <= customEnd &&
        customEnd <= getLocalDate();

    const applyCustomRange = () => {
        if (!validRange) return;

        onCustomRange(customStart, customEnd);
        setShowCustom(false);
    };

    return (
        <div className="relative flex flex-wrap items-center gap-2">

            {/* Preset Ranges */}
            <div className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#11141a] p-1">

                {ranges.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        onClick={() => {
                            setShowCustom(false);
                            onRangeChange(item.value);
                        }}
                        className={`rounded-lg px-3 py-2 text-xs font-medium transition-all sm:text-sm ${range === item.value
                            ? "bg-emerald-400/10 text-emerald-400 shadow-sm"
                            : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}

            </div>

            {/* Custom Range Toggle */}
            <button
                type="button"
                onClick={() => setShowCustom((previous) => !previous)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition-all ${showCustom || (startDate && endDate)
                    ? "border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-400"
                    : "border-white/[0.08] bg-[#11141a] text-zinc-400 hover:border-white/[0.15] hover:text-white"
                    }`}
            >
                <CalendarDays size={15} />
                Custom

                <ChevronDown
                    size={14}
                    className={`transition-transform ${showCustom ? "rotate-180" : ""
                        }`}
                />
            </button>

            {/* Custom Date Picker */}
            {showCustom && (
                <div className="absolute right-0 top-full z-30 mt-2 w-full rounded-xl border border-white/[0.10] bg-[#111113] p-4 shadow-2xl shadow-black/50 sm:w-80">

                    <h3 className="mb-4 text-sm font-semibold text-white">
                        Custom date range
                    </h3>

                    <div className="space-y-3">

                        {/* Start Date */}
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
                                Start date
                            </label>

                            <input
                                type="date"
                                value={customStart}
                                max={customEnd || getLocalDate()}
                                onChange={(event) =>
                                    setCustomStart(event.target.value)
                                }
                                className="w-full rounded-lg border border-white/[0.08] bg-[#11141a] px-3 py-2.5 text-sm text-zinc-200 outline-none transition focus:border-emerald-400/40 focus:ring-1 focus:ring-emerald-400/20"
                            />
                        </div>

                        {/* End Date */}
                        <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
                                End date
                            </label>

                            <input
                                type="date"
                                value={customEnd}
                                min={customStart || undefined}
                                max={getLocalDate()}
                                onChange={(event) =>
                                    setCustomEnd(event.target.value)
                                }
                                className="w-full rounded-lg border border-white/[0.08] bg-[#11141a] px-3 py-2.5 text-sm text-zinc-200 outline-none transition focus:border-emerald-400/40 focus:ring-1 focus:ring-emerald-400/20"
                            />
                        </div>

                    </div>

                    {/* Apply Button */}
                    <button
                        type="button"
                        disabled={!validRange}
                        onClick={applyCustomRange}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-3 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <Check size={15} />
                        Apply date range
                    </button>

                </div>
            )}

        </div>
    );
};

export default AnalyticsDateFilter;