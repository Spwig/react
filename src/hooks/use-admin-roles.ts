import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  StaffRole,
  RoleCreateInput,
  RoleUpdateInput,
  PermissionCategory,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch all staff roles. */
export function useAdminRoles(options?: SpwigQueryOptions<StaffRole[]>) {
  const client = useSpwig();
  return useQuery<StaffRole[], SpwigError>({
    queryKey: spwigKeys.admin.roles.list,
    queryFn: () => client.admin.roles.list(),
    ...options,
  });
}

/** Create a custom role with permissions. */
export function useAdminCreateRole(options?: SpwigMutationOptions<StaffRole, RoleCreateInput>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<StaffRole, SpwigError, RoleCreateInput>({
    mutationFn: (data) => client.admin.roles.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.roles.all });
    },
    ...options,
  });
}

/** Update a custom role. */
export function useAdminUpdateRole(
  options?: SpwigMutationOptions<StaffRole, { roleId: number; data: RoleUpdateInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<StaffRole, SpwigError, { roleId: number; data: RoleUpdateInput }>({
    mutationFn: ({ roleId, data }) => client.admin.roles.update(roleId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.roles.all });
    },
    ...options,
  });
}

/** Delete a custom role. */
export function useAdminDeleteRole(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (roleId) => client.admin.roles.delete(roleId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.roles.all });
    },
    ...options,
  });
}

/** Fetch all available permission categories and their access levels. */
export function useAdminPermissions(options?: SpwigQueryOptions<PermissionCategory[]>) {
  const client = useSpwig();
  return useQuery<PermissionCategory[], SpwigError>({
    queryKey: spwigKeys.admin.roles.permissions,
    queryFn: () => client.admin.roles.listPermissions(),
    staleTime: 10 * 60_000,
    ...options,
  });
}
