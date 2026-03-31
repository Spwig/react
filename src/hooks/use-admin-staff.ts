import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  StaffListResponse,
  StaffListParams,
  StaffMemberDetail,
  StaffInviteInput,
  StaffUpdateInput,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch staff members with filtering and pagination. */
export function useAdminStaff(params?: StaffListParams, options?: SpwigQueryOptions<StaffListResponse>) {
  const client = useSpwig();
  return useQuery<StaffListResponse, SpwigError>({
    queryKey: spwigKeys.admin.staff.list(params as Record<string, unknown>),
    queryFn: () => client.admin.staff.list(params),
    ...options,
  });
}

/** Invite a new staff member by email. */
export function useAdminInviteStaff(options?: SpwigMutationOptions<StaffMemberDetail, StaffInviteInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<StaffMemberDetail, SpwigError, StaffInviteInput>({
    mutationFn: (data) => client.admin.staff.invite(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.staff.all });
    },
    ...options,
  });
}

/** Update a staff member's roles, status, or name. */
export function useAdminUpdateStaff(
  options?: SpwigMutationOptions<StaffMemberDetail, { staffId: number; data: StaffUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<StaffMemberDetail, SpwigError, { staffId: number; data: StaffUpdateInput }>({
    mutationFn: ({ staffId, data }) => client.admin.staff.update(staffId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.staff.all });
    },
    ...options,
  });
}

/** Delete (deactivate) a staff member and revoke their tokens. */
export function useAdminDeleteStaff(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (staffId) => client.admin.staff.delete(staffId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.staff.all });
    },
    ...options,
  });
}
