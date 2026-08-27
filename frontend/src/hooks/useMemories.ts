import { useQuery, UseMutationResult, useMutation } from '@tanstack/react-query';
import apiClient from '../lib/api';
import { Memory, SearchResult } from '../types';

export function useMemories(limit = 50, offset = 0) {
  return useQuery({
    queryKey: ['memories', limit, offset],
    queryFn: async () => {
      const response = await apiClient.get('/api/memories', {
        params: { limit, offset },
      });
      return response.data.data as Memory[];
    },
  });
}

export function useMemory(id: string) {
  return useQuery({
    queryKey: ['memory', id],
    queryFn: async () => {
      const response = await apiClient.get(`/api/memories/${id}`);
      return response.data.data as Memory;
    },
  });
}

export function useDeleteMemory() {
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/api/memories/${id}`);
    },
  });
}

export function useSearchMemories() {
  return useMutation({
    mutationFn: async (query: string) => {
      const response = await apiClient.post('/api/search/semantic', { query });
      return response.data.data as SearchResult[];
    },
  });
}
