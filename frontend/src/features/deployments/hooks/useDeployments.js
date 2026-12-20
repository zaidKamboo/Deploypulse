import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getDeployments,
    createDeployment,
    updateDeployment,
} from "../services/deploymentService";

// Fetch deployments
export const useDeployments = (filters = {}) => {
    return useQuery({
        queryKey: ["deployments", filters],
        queryFn: () => getDeployments(filters),
        placeholderData: (previousData) => previousData,
    });
};

// Create deployment
export const useCreateDeployment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createDeployment,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["deployments"],
            });
        },
    });
};

// Update deployment
export const useUpdateDeployment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateDeployment,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["deployments"],
            });
        },
    });
};