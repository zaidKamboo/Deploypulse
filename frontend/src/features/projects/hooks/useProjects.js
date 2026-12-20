import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../services/projectService";

export const useProjects = (page = 1, limit = 10) => {
    return useQuery({
        queryKey: ["projects", { page, limit }],
        queryFn: () => getProjects({ page, limit }),
        staleTime: 60 * 1000,
        placeholderData: (previousData) => previousData,
    });
};

export const useCreateProject = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createProject,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["projects"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard", "stats"],
            });
        },
    });
};

export const useUpdateProject = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateProject,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["projects"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard", "stats"],
            });
        },
    });
};

export const useDeleteProject = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteProject,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["projects"],
            });

            queryClient.invalidateQueries({
                queryKey: ["dashboard", "stats"],
            });
        },
    });
};