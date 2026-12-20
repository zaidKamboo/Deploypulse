import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
    getIncidents,
    createIncident,
    updateIncident,
} from "../services/incidentService";

// Query keys
export const incidentKeys = {
    all: ["incidents"],
    lists: () => [...incidentKeys.all, "list"],
    list: (filters) => [...incidentKeys.lists(), filters],
};

// Fetch incidents
export const useIncidents = (filters = {}) => {
    return useQuery({
        queryKey: incidentKeys.list(filters),

        queryFn: () => getIncidents(filters),

        placeholderData: (previousData) => previousData,
    });
};

// Create incident
export const useCreateIncident = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createIncident,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: incidentKeys.all,
            });
        },
    });
};

// Update incident
export const useUpdateIncident = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateIncident,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: incidentKeys.all,
            });
        },
    });
};