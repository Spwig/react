import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  MediaAsset,
  MediaAssetDetail,
  AssetUpdateInput,
  MediaFolder,
  FolderCreateInput,
  MediaTag,
  MediaJob,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions } from '../types.js';

// ─── Assets ──────────────────────────────────────────────────────────────────

/** List media assets. */
export function useAdminMediaAssets(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<MediaAsset>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<MediaAsset>, SpwigError>({
    queryKey: spwigKeys.admin.media.assets.list(params),
    queryFn: () => client.admin.media.assets.list(params),
    ...options,
  });
}

/** Get a media asset by ID. */
export function useAdminMediaAsset(id: string, options?: SpwigQueryOptions<MediaAssetDetail>) {
  const client = useSpwig();
  return useQuery<MediaAssetDetail, SpwigError>({
    queryKey: spwigKeys.admin.media.assets.detail(id),
    queryFn: () => client.admin.media.assets.get(id),
    ...options,
  });
}

/** Upload a new media asset. */
export function useAdminUploadMediaAsset() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<MediaAssetDetail, SpwigError, { file: File; data?: Record<string, unknown> }>({
    mutationFn: ({ file, data }) => client.admin.media.assets.create(file, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.assets.all });
    },
  });
}

/** Update a media asset. */
export function useAdminUpdateMediaAsset() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<MediaAssetDetail, SpwigError, { id: string; data: AssetUpdateInput }>({
    mutationFn: ({ id, data }) => client.admin.media.assets.update(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.assets.detail(id) });
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.assets.all });
    },
  });
}

/** Delete a media asset. */
export function useAdminDeleteMediaAsset() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string>({
    mutationFn: (id) => client.admin.media.assets.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.assets.all });
    },
  });
}

// ─── Folders ─────────────────────────────────────────────────────────────────

/** List media folders. */
export function useAdminMediaFolders(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<MediaFolder>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<MediaFolder>, SpwigError>({
    queryKey: spwigKeys.admin.media.folders.list(params),
    queryFn: () => client.admin.media.folders.list(params),
    ...options,
  });
}

/** Get a media folder by ID. */
export function useAdminMediaFolder(id: string, options?: SpwigQueryOptions<MediaFolder>) {
  const client = useSpwig();
  return useQuery<MediaFolder, SpwigError>({
    queryKey: spwigKeys.admin.media.folders.detail(id),
    queryFn: () => client.admin.media.folders.get(id),
    ...options,
  });
}

/** Create a media folder. */
export function useAdminCreateMediaFolder() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<MediaFolder, SpwigError, FolderCreateInput>({
    mutationFn: (data) => client.admin.media.folders.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.folders.all });
    },
  });
}

/** Update a media folder. */
export function useAdminUpdateMediaFolder() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<MediaFolder, SpwigError, { id: string; data: Partial<FolderCreateInput> }>({
    mutationFn: ({ id, data }) => client.admin.media.folders.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.folders.all });
    },
  });
}

/** Delete a media folder. */
export function useAdminDeleteMediaFolder() {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, string>({
    mutationFn: (id) => client.admin.media.folders.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.admin.media.folders.all });
    },
  });
}

// ─── Tags ────────────────────────────────────────────────────────────────────

/** List media tags. */
export function useAdminMediaTags(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<MediaTag>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<MediaTag>, SpwigError>({
    queryKey: spwigKeys.admin.media.tags.list(params),
    queryFn: () => client.admin.media.tags.list(params),
    ...options,
  });
}

// ─── Jobs ────────────────────────────────────────────────────────────────────

/** List media processing jobs. */
export function useAdminMediaJobs(params?: Record<string, unknown>, options?: SpwigQueryOptions<PaginatedResponse<MediaJob>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<MediaJob>, SpwigError>({
    queryKey: spwigKeys.admin.media.jobs.list(params),
    queryFn: () => client.admin.media.jobs.list(params),
    ...options,
  });
}

/** Get a media processing job by ID. */
export function useAdminMediaJob(id: string, options?: SpwigQueryOptions<MediaJob>) {
  const client = useSpwig();
  return useQuery<MediaJob, SpwigError>({
    queryKey: spwigKeys.admin.media.jobs.detail(id),
    queryFn: () => client.admin.media.jobs.get(id),
    ...options,
  });
}
