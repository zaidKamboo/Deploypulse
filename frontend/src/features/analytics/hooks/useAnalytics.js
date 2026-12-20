import { useQuery } from "@tanstack/react-query";
import { getAnalyticsData } from "../services/analyticsService";

// Query keys
export const analyticsKeys = {
    all: ["analytics"],

    data: (filters) => [
        ...analyticsKeys.all,
        filters,
    ],
};

const DEFAULT_FILTERS = {
    range: "30d",
    startDate: "",
    endDate: "",
};

export const useAnalytics = (filters = DEFAULT_FILTERS) => {
    // Normalize filters to maintain consistent query keys
    const normalizedFilters = {
        range: filters.range || "30d",
        startDate: filters.startDate || "",
        endDate: filters.endDate || "",
    };

    // Use custom date range only when both dates are provided
    const queryFilters =
        normalizedFilters.startDate && normalizedFilters.endDate
            ? {
                startDate: normalizedFilters.startDate,
                endDate: normalizedFilters.endDate,
            }
            : {
                range: normalizedFilters.range,
            };

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: analyticsKeys.data(queryFilters),

        queryFn: () => getAnalyticsData(queryFilters),

        staleTime: 60 * 1000,

        gcTime: 5 * 60 * 1000,

        retry: 1,

        refetchOnWindowFocus: false,
    });

    return {
        analytics: data,

        overview: data?.overview || {},

        deploymentTrends: data?.deploymentTrends || [],

        environmentStats: data?.environmentStats || [],

        incidentStats: data?.incidentStats || {
            status: {},
            severity: {},
        },

        projectPerformance: data?.projectPerformance || [],

        recentFailures: data?.recentFailures || {
            count: 0,
            failures: [],
        },

        isLoading,
        isFetching,
        isError,
        error,
        refetch,
    };
};