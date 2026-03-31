import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AdminMenu,
  AdminMenuDetail,
  MenuInput,
  AdminMenuItem,
  MenuItemInput,
  MenuItemReorderEntry,
  MenuSource,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

// ─── Menus ───────────────────────────────────────────────────────────────────

/** List all menus. */
export function useAdminMenus(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminMenu>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminMenu>, SpwigError>({
    queryKey: spwigKeys.admin.menus.list(params),
    queryFn: () => client.admin.menus.list(params),
    ...options,
  });
}

/** Get a menu with its full item tree. */
export function useAdminMenu(id: number, options?: SpwigQueryOptions<AdminMenuDetail>) {
  const client = useSpwig();
  return useQuery<AdminMenuDetail, SpwigError>({
    queryKey: spwigKeys.admin.menus.detail(id),
    queryFn: () => client.admin.menus.get(id),
    ...options,
  });
}

/** Create a new menu. */
export function useAdminCreateMenu() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminMenuDetail, SpwigError, MenuInput>({
    mutationFn: (data) => client.admin.menus.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.all });
    },
  });
}

/** Update a menu. */
export function useAdminUpdateMenu() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminMenuDetail, SpwigError, { id: number; data: Partial<MenuInput> }>({
    mutationFn: ({ id, data }) => client.admin.menus.update(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.detail(id) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.all });
    },
  });
}

/** Delete a menu. */
export function useAdminDeleteMenu() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.admin.menus.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.all });
    },
  });
}

/** Preview a menu as it would render on the storefront. */
export function useAdminMenuPreview(id: number, options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: [...spwigKeys.admin.menus.detail(id), 'preview'] as const,
    queryFn: () => client.admin.menus.preview(id),
    enabled: false, // On-demand only
    ...options,
  });
}

/** Save the full menu item structure (batch). */
export function useAdminSaveMenuStructure() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { id: number; data: Record<string, unknown> }>({
    mutationFn: ({ id, data }) => client.admin.menus.saveStructure(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.detail(id) });
    },
  });
}

// ─── Menu Items ──────────────────────────────────────────────────────────────

/** List menu items (flat, all menus). */
export function useAdminMenuItems(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<AdminMenuItem>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<AdminMenuItem>, SpwigError>({
    queryKey: spwigKeys.admin.menus.items.list(params),
    queryFn: () => client.admin.menus.items.list(params),
    ...options,
  });
}

/** Get a menu item by ID. */
export function useAdminMenuItem(id: number, options?: SpwigQueryOptions<AdminMenuItem>) {
  const client = useSpwig();
  return useQuery<AdminMenuItem, SpwigError>({
    queryKey: spwigKeys.admin.menus.items.detail(id),
    queryFn: () => client.admin.menus.items.get(id),
    ...options,
  });
}

/** Create a menu item. */
export function useAdminCreateMenuItem() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminMenuItem, SpwigError, MenuItemInput>({
    mutationFn: (data) => client.admin.menus.items.create(data),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.items.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.detail(vars.menu) });
    },
  });
}

/** Update a menu item. */
export function useAdminUpdateMenuItem() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminMenuItem, SpwigError, { id: number; data: Partial<MenuItemInput> }>({
    mutationFn: ({ id, data }) => client.admin.menus.items.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.items.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.all });
    },
  });
}

/** Delete a menu item. */
export function useAdminDeleteMenuItem() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.admin.menus.items.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.items.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.all });
    },
  });
}

/** Reorder menu items (supports parent changes for drag-and-drop). */
export function useAdminReorderMenuItems() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, MenuItemReorderEntry[]>({
    mutationFn: (items) => client.admin.menus.items.reorder(items),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.items.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.menus.all });
    },
  });
}

// ─── Sources & Tokens ────────────────────────────────────────────────────────

/** Get quick-add sources (pages, categories, etc.). */
export function useAdminMenuSources(options?: SpwigQueryOptions<MenuSource[]>) {
  const client = useSpwig();
  return useQuery<MenuSource[], SpwigError>({
    queryKey: spwigKeys.admin.menus.sources,
    queryFn: () => client.admin.menus.getSources(),
    staleTime: 60_000,
    ...options,
  });
}

/** Get menu design tokens (for theming). */
export function useAdminMenuTokens(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.admin.menus.tokens,
    queryFn: () => client.admin.menus.getTokens(),
    staleTime: 300_000,
    ...options,
  });
}
