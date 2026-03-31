import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  MessageListResponse,
  AdminMessageListParams,
  MessageCounts,
  UnreadCount,
  AdminMessageDetail,
  MessageStatusUpdateInput,
  MessageReplyInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch admin messages with filtering and pagination. */
export function useAdminMessages(params?: AdminMessageListParams, options?: SpwigQueryOptions<MessageListResponse>) {
  const client = useSpwig();
  return useQuery<MessageListResponse, SpwigError>({
    queryKey: spwigKeys.admin.messages.list(params as Record<string, unknown>),
    queryFn: () => client.admin.messages.list(params),
    ...options,
  });
}

/** Fetch message count statistics. */
export function useAdminMessageCounts(options?: SpwigQueryOptions<MessageCounts>) {
  const client = useSpwig();
  return useQuery<MessageCounts, SpwigError>({
    queryKey: spwigKeys.admin.messages.counts,
    queryFn: () => client.admin.messages.getCounts(),
    ...options,
  });
}

/** Fetch unread message count. */
export function useAdminUnreadCount(options?: SpwigQueryOptions<UnreadCount>) {
  const client = useSpwig();
  return useQuery<UnreadCount, SpwigError>({
    queryKey: spwigKeys.admin.messages.unread,
    queryFn: () => client.admin.messages.getUnreadCount(),
    ...options,
  });
}

/** Fetch a single message detail. */
export function useAdminMessage(
  source: 'contact_form' | 'order_note',
  messageId: number,
  options?: SpwigQueryOptions<AdminMessageDetail>,
) {
  const client = useSpwig();
  return useQuery<AdminMessageDetail, SpwigError>({
    queryKey: spwigKeys.admin.messages.detail(source, messageId),
    queryFn: () => client.admin.messages.get(source, messageId),
    enabled: messageId > 0,
    ...options,
  });
}

/** Update message read status. */
export function useAdminUpdateMessageStatus(
  options?: SpwigMutationOptions<
    AdminMessageDetail,
    { source: 'contact_form' | 'order_note'; messageId: number; data: MessageStatusUpdateInput }
  >,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<
    AdminMessageDetail,
    SpwigError,
    { source: 'contact_form' | 'order_note'; messageId: number; data: MessageStatusUpdateInput }
  >({
    mutationFn: ({ source, messageId, data }) => client.admin.messages.updateStatus(source, messageId, data),
    onSuccess: (data, { source, messageId }) => {
      queryClient.setQueryData(spwigKeys.admin.messages.detail(source, messageId), data);
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.messages.all });
    },
    ...options,
  });
}

/** Reply to a contact form message. */
export function useAdminReplyToMessage(
  options?: SpwigMutationOptions<unknown, { messageId: number; data: MessageReplyInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<unknown, SpwigError, { messageId: number; data: MessageReplyInput }>({
    mutationFn: ({ messageId, data }) => client.admin.messages.reply(messageId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.messages.all });
    },
    ...options,
  });
}
