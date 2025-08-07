import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const API = 'http://localhost:3000';

export function useSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: async () => {
      const res = await axios.post(`${API}/search`, { query });
      return res.data;
    },
    enabled: !!query,
  });
}

export function useHistory() {
  return useQuery({
    queryKey: ['history'],
    queryFn: async () => {
      const res = await axios.get(`${API}/history`);
      return res.data;
    },
  });
}

export function useDeleteHistory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (idx: number) => {
      await axios.delete(`${API}/history/${idx}`);
    },
    onSuccess: () => queryClient.invalidateQueries(['history']),
  });
}
