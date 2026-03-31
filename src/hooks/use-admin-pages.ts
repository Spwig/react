import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  AdminPage,
  AdminPageElement,
  ElementCreateInput,
  ElementUpdateInput,
  ElementConfig,
  PageVersion,
  PageSettings,
  VisibilityRule,
  RuleGroup,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

// ─── Pages ───────────────────────────────────────────────────────────────────

/** Get a page with all its elements. */
export function useAdminPage(pageId: number, options?: SpwigQueryOptions<AdminPage>) {
  const client = useSpwig();
  return useQuery<AdminPage, SpwigError>({
    queryKey: spwigKeys.admin.pages.detail(pageId),
    queryFn: () => client.admin.pages.getPage(pageId),
    ...options,
  });
}

/** Get page settings. */
export function useAdminPageSettings(pageId: number, options?: SpwigQueryOptions<PageSettings>) {
  const client = useSpwig();
  return useQuery<PageSettings, SpwigError>({
    queryKey: spwigKeys.admin.pages.settings(pageId),
    queryFn: () => client.admin.pages.getSettings(pageId),
    ...options,
  });
}

/** Update page settings (SEO, custom CSS/JS, etc.). */
export function useAdminUpdatePageSettings() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<PageSettings, SpwigError, { pageId: number; data: Partial<PageSettings> }>({
    mutationFn: ({ pageId, data }) => client.admin.pages.updateSettings(pageId, data),
    onSuccess: (_data, { pageId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.settings(pageId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.detail(pageId) });
    },
  });
}

/** Capture a page thumbnail. */
export function useAdminCapturePageThumbnail() {
  const client = useSpwig();
  return useMutation<{ thumbnail_url: string }, SpwigError, number>({
    mutationFn: (pageId) => client.admin.pages.captureThumbnail(pageId),
  });
}

// ─── Elements ────────────────────────────────────────────────────────────────

/** List elements for a page. */
export function useAdminPageElements(params?: Record<string, unknown>, options?: SpwigQueryOptions<AdminPageElement[]>) {
  const client = useSpwig();
  return useQuery<AdminPageElement[], SpwigError>({
    queryKey: spwigKeys.admin.pages.elements.list(params),
    queryFn: () => client.admin.pages.elements.list(params),
    ...options,
  });
}

/** Get an element by ID. */
export function useAdminPageElement(id: number, options?: SpwigQueryOptions<AdminPageElement>) {
  const client = useSpwig();
  return useQuery<AdminPageElement, SpwigError>({
    queryKey: spwigKeys.admin.pages.elements.detail(id),
    queryFn: () => client.admin.pages.elements.get(id),
    ...options,
  });
}

/** Get configuration schema for an element type. */
export function useAdminElementConfig(elementType: string, options?: SpwigQueryOptions<ElementConfig>) {
  const client = useSpwig();
  return useQuery<ElementConfig, SpwigError>({
    queryKey: [...spwigKeys.admin.pages.elements.all, 'config', elementType] as const,
    queryFn: () => client.admin.pages.elements.getConfig(elementType),
    staleTime: 300_000,
    ...options,
  });
}

/** Create a page element. */
export function useAdminCreatePageElement() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminPageElement, SpwigError, ElementCreateInput>({
    mutationFn: (data) => client.admin.pages.elements.create(data),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.elements.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.detail(vars.page) });
    },
  });
}

/** Update a page element. */
export function useAdminUpdatePageElement() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<AdminPageElement, SpwigError, { id: number; data: ElementUpdateInput }>({
    mutationFn: ({ id, data }) => client.admin.pages.elements.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.elements.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.all });
    },
  });
}

/** Delete a page element. */
export function useAdminDeletePageElement() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.admin.pages.elements.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.elements.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.all });
    },
  });
}

/** Reorder elements on a page. */
export function useAdminReorderPageElements() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { page_id: number; order: number[] }>({
    mutationFn: (data) => client.admin.pages.elements.reorder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.elements.all });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.all });
    },
  });
}

// ─── Versions ────────────────────────────────────────────────────────────────

/** List page versions. */
export function useAdminPageVersions(pageId: number, options?: SpwigQueryOptions<PageVersion[]>) {
  const client = useSpwig();
  return useQuery<PageVersion[], SpwigError>({
    queryKey: spwigKeys.admin.pages.versions(pageId),
    queryFn: () => client.admin.pages.versions.list(pageId),
    ...options,
  });
}

/** Save current page state as a draft. */
export function useAdminSavePageDraft() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<PageVersion, SpwigError, number>({
    mutationFn: (pageId) => client.admin.pages.versions.saveDraft(pageId),
    onSuccess: (_data, pageId) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.versions(pageId) });
    },
  });
}

/** Publish the current page draft. */
export function useAdminPublishPage() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<PageVersion, SpwigError, number>({
    mutationFn: (pageId) => client.admin.pages.versions.publish(pageId),
    onSuccess: (_data, pageId) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.detail(pageId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.versions(pageId) });
    },
  });
}

/** Revert a page to a specific version. */
export function useAdminRevertPage() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, { pageId: number; versionId: number }>({
    mutationFn: ({ pageId, versionId }) => client.admin.pages.versions.revert(pageId, versionId),
    onSuccess: (_data, { pageId }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.detail(pageId) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.pages.versions(pageId) });
    },
  });
}

// ─── Visibility Rules ────────────────────────────────────────────────────────

/** List visibility rules. */
export function useAdminVisibilityRules(options?: SpwigQueryOptions<VisibilityRule[]>) {
  const client = useSpwig();
  return useQuery<VisibilityRule[], SpwigError>({
    queryKey: spwigKeys.admin.pages.rules,
    queryFn: () => client.admin.pages.rules.list(),
    ...options,
  });
}

/** List rule groups. */
export function useAdminRuleGroups(options?: SpwigQueryOptions<RuleGroup[]>) {
  const client = useSpwig();
  return useQuery<RuleGroup[], SpwigError>({
    queryKey: [...spwigKeys.admin.pages.rules, 'groups'] as const,
    queryFn: () => client.admin.pages.rules.listGroups(),
    ...options,
  });
}
