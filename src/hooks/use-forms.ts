import { useQuery, useMutation } from '@tanstack/react-query';
import type { Form, FormSubmission, SpwigError } from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch a form by its slug. */
export function useForm(slug: string, options?: SpwigQueryOptions<Form>) {
  const client = useSpwig();
  return useQuery<Form, SpwigError>({
    queryKey: spwigKeys.forms.detail(slug),
    queryFn: () => client.forms.get(slug),
    staleTime: 5 * 60_000,
    enabled: !!slug,
    ...options,
  });
}

/** Submit a completed form. */
export function useSubmitForm(
  options?: SpwigMutationOptions<FormSubmission, { slug: string; data: Record<string, unknown> }>,
) {
  const client = useSpwig();
  return useMutation<FormSubmission, SpwigError, { slug: string; data: Record<string, unknown> }>({
    mutationFn: ({ slug, data }) => client.forms.submit(slug, data),
    ...options,
  });
}

/** Save partial form progress. */
export function useSavePartialForm(
  options?: SpwigMutationOptions<
    { success: boolean; response_id: number; current_step: number },
    { slug: string; data: Record<string, unknown> }
  >,
) {
  const client = useSpwig();
  return useMutation<
    { success: boolean; response_id: number; current_step: number },
    SpwigError,
    { slug: string; data: Record<string, unknown> }
  >({
    mutationFn: ({ slug, data }) => client.forms.savePartial(slug, data),
    ...options,
  });
}

/** Upload a file for a form field. */
export function useUploadFormFile(
  options?: SpwigMutationOptions<
    { success: boolean; file_path: string; file_name: string; file_size: number },
    { slug: string; file: File; fieldName?: string }
  >,
) {
  const client = useSpwig();
  return useMutation<
    { success: boolean; file_path: string; file_name: string; file_size: number },
    SpwigError,
    { slug: string; file: File; fieldName?: string }
  >({
    mutationFn: ({ slug, file, fieldName }) => client.forms.uploadFile(slug, file, fieldName),
    ...options,
  });
}
