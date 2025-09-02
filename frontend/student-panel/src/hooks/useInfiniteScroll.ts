import { useInfiniteQuery } from '@tanstack/react-query';
import { PaginatedResponse } from '@/types';

interface UseInfiniteScrollOptions<T> {
    queryKey: (string | number | object)[];
    queryFn: ({ pageParam }: { pageParam?: string }) => Promise<PaginatedResponse<T>>;
    getNextPageParam?: (lastPage: PaginatedResponse<T>) => string | undefined;
    enabled?: boolean;
}

export function useInfiniteScroll<T>({
    queryKey,
    queryFn,
    getNextPageParam,
    enabled = true,
}: UseInfiniteScrollOptions<T>) {
    return useInfiniteQuery({
        queryKey,
        queryFn,
        getNextPageParam: getNextPageParam || ((lastPage) => {
            return lastPage.pagination.has_more ? lastPage.pagination.after : undefined;
        }),
        enabled,
        initialPageParam: undefined as string | undefined,
    });
}

export default useInfiniteScroll;
