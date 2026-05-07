import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fortuneService } from '@/services/fortune.service';
import { FortuneRequest } from '@fortune-teller/shared';

export function useFortune(fortuneId?: string) {
  return useQuery({
    queryKey: ['fortune', fortuneId],
    queryFn: () => fortuneService.getFortuneById(fortuneId!),
    enabled: !!fortuneId,
  });
}

export function useFortuneHistory(params?: {
  category?: string;
  page?: number;
  pageSize?: number;
}) {
  return useQuery({
    queryKey: ['fortunes', params],
    queryFn: () => fortuneService.getFortuneHistory(params),
  });
}

export function useCreateFortune() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: FortuneRequest) => fortuneService.createFortune(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fortunes'] });
    },
  });
}

export function useDeleteFortune() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => fortuneService.deleteFortune(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['fortunes'] });
    },
  });
}
