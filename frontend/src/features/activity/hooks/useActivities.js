import { useQuery } from "@tanstack/react-query";
import {
    getActivities,
    getActivityStats,
} from "../services/activityService";

export const activityKeys = {
    all: ["activities"],
    lists: () => [...activityKeys.all, "list"],
    list: (filters) => [...activityKeys.lists(), filters],
    stats: () => [...activityKeys.all, "stats"],
};

export const useActivities = (filters = {}) =>
    useQuery({
        queryKey: activityKeys.list(filters),
        queryFn: () => getActivities(filters),
        placeholderData: (previousData) => previousData,
        staleTime: 30 * 1000,
    });

export const useActivityStats = () =>
    useQuery({
        queryKey: activityKeys.stats(),
        queryFn: getActivityStats,
        staleTime: 30 * 1000,
    });