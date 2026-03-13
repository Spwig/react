import { useQuery, useMutation } from '@tanstack/react-query';
import type {
  Message,
  ContactFormInput,
  ContactSubject,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch the authenticated user's messages. */
export function useMessages(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Message>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Message>, SpwigError>({
    queryKey: spwigKeys.messages.list(params as Record<string, unknown>),
    queryFn: () => client.messages.list(params),
    ...options,
  });
}

/** Fetch a single message by ID. */
export function useMessage(id: number, options?: SpwigQueryOptions<Message>) {
  const client = useSpwig();
  return useQuery<Message, SpwigError>({
    queryKey: spwigKeys.messages.detail(id),
    queryFn: () => client.messages.get(id),
    enabled: id > 0,
    ...options,
  });
}

/** Fetch available contact form subjects. */
export function useContactSubjects(options?: SpwigQueryOptions<ContactSubject[]>) {
  const client = useSpwig();
  return useQuery<ContactSubject[], SpwigError>({
    queryKey: spwigKeys.messages.contactSubjects,
    queryFn: () => client.messages.getContactSubjects(),
    staleTime: Infinity,
    ...options,
  });
}

/** Submit a public contact form. */
export function useSubmitContactForm(options?: SpwigMutationOptions<void, ContactFormInput>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, ContactFormInput>({
    mutationFn: (data) => client.messages.submitContactForm(data),
    ...options,
  });
}
