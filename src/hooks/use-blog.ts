import { useQuery, useInfiniteQuery, useMutation } from '@tanstack/react-query';
import type {
  BlogPost,
  BlogCategory,
  BlogTag,
  BlogSettings,
  BlogPostListParams,
  BlogSubscription,
  PaginatedResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions, SpwigInfiniteQueryOptions } from '../types.js';

function extractPage(url: string | null): number | undefined {
  if (!url) return undefined;
  const match = /[?&]page=(\d+)/.exec(url);
  return match ? Number(match[1]) : undefined;
}

/** Fetch a paginated list of blog posts. */
export function useBlogPosts(params?: BlogPostListParams, options?: SpwigQueryOptions<PaginatedResponse<BlogPost>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<BlogPost>, SpwigError>({
    queryKey: spwigKeys.blog.posts.list(params as Record<string, unknown>),
    queryFn: () => client.blog.posts.list(params),
    staleTime: 2 * 60_000,
    ...options,
  });
}

/** Fetch a single blog post by ID. */
export function useBlogPost(id: number, options?: SpwigQueryOptions<BlogPost>) {
  const client = useSpwig();
  return useQuery<BlogPost, SpwigError>({
    queryKey: spwigKeys.blog.posts.detail(id),
    queryFn: () => client.blog.posts.get(id),
    enabled: id > 0,
    ...options,
  });
}

/** Infinite-scroll blog post listing. */
export function useInfiniteBlogPosts(
  params?: Omit<BlogPostListParams, 'page'>,
  options?: SpwigInfiniteQueryOptions<PaginatedResponse<BlogPost>>,
) {
  const client = useSpwig();
  return useInfiniteQuery<PaginatedResponse<BlogPost>, SpwigError, PaginatedResponse<BlogPost>, readonly unknown[], number>({
    queryKey: ['blog', 'posts', 'infinite', params ?? {}],
    queryFn: ({ pageParam }) => client.blog.posts.list({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => extractPage(lastPage.next),
    ...(options as Record<string, unknown>),
  });
}

/** Fetch all blog categories. */
export function useBlogCategories(options?: SpwigQueryOptions<BlogCategory[]>) {
  const client = useSpwig();
  return useQuery<BlogCategory[], SpwigError>({
    queryKey: spwigKeys.blog.categories.list,
    queryFn: () => client.blog.categories.list(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch all blog tags. */
export function useBlogTags(options?: SpwigQueryOptions<BlogTag[]>) {
  const client = useSpwig();
  return useQuery<BlogTag[], SpwigError>({
    queryKey: spwigKeys.blog.tags.list,
    queryFn: () => client.blog.tags.list(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Fetch blog settings. */
export function useBlogSettings(options?: SpwigQueryOptions<BlogSettings>) {
  const client = useSpwig();
  return useQuery<BlogSettings, SpwigError>({
    queryKey: spwigKeys.blog.settings,
    queryFn: () => client.blog.getSettings(),
    staleTime: Infinity,
    ...options,
  });
}

/** Subscribe to the blog newsletter. */
export function useBlogSubscribe(options?: SpwigMutationOptions<BlogSubscription, string>) {
  const client = useSpwig();
  return useMutation<BlogSubscription, SpwigError, string>({
    mutationFn: (email) => client.blog.subscribe(email),
    ...options,
  });
}

/** Fetch a single blog category by ID. */
export function useBlogCategory(id: number, options?: SpwigQueryOptions<BlogCategory>) {
  const client = useSpwig();
  return useQuery<BlogCategory, SpwigError>({
    queryKey: spwigKeys.blog.categories.detail(id),
    queryFn: () => client.blog.categories.get(id),
    staleTime: 10 * 60_000,
    enabled: id > 0,
    ...options,
  });
}

/** Fetch a single blog tag by ID. */
export function useBlogTag(id: number, options?: SpwigQueryOptions<BlogTag>) {
  const client = useSpwig();
  return useQuery<BlogTag, SpwigError>({
    queryKey: spwigKeys.blog.tags.detail(id),
    queryFn: () => client.blog.tags.get(id),
    staleTime: 10 * 60_000,
    enabled: id > 0,
    ...options,
  });
}

/** Verify a blog subscription using a token. */
export function useVerifyBlogSubscription(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, string>({
    mutationFn: (token) => client.blog.verifySubscription(token),
    ...options,
  });
}

/** Unsubscribe from blog newsletter using a token. */
export function useUnsubscribeBlog(options?: SpwigMutationOptions<void, string>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, string>({
    mutationFn: (token) => client.blog.unsubscribe(token),
    ...options,
  });
}

/** Get blog subscription preferences using a token. */
export function useBlogPreferences(token: string, options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: ['blog', 'preferences', token],
    queryFn: () => client.blog.getPreferences(token),
    enabled: !!token,
    ...options,
  });
}
