import { QueryClient } from '@tanstack/react-query'

export const API_QUERY_STALE_TIME=2*60*1000

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: API_QUERY_STALE_TIME,
      gcTime: 10 * 60 * 1000,
      retry: false,
    },
  },
})

export const invalidateApiQueries = (resource) => queryClient.invalidateQueries({
  queryKey: resource ? ['api', resource] : ['api'],
})

export const clearApiQueries = () => queryClient.clear()
