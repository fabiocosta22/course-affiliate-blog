import { createContext, useContext } from "react";

const IMPACT_HOST = "imp.i384100.net";

/**
 * Adds Impact sub IDs to an affiliate tracking link so commission reports
 * show which post (subId1) and which spot on the page (subId2) earned it.
 * Only full tracking links (/c/...) carry sub IDs; other URLs pass through.
 */
export function withSubIds(href, { slug, placement }) {
  let url;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (url.hostname !== IMPACT_HOST || !url.pathname.startsWith("/c/")) {
    return href;
  }
  if (slug) url.searchParams.set("subId1", slug);
  if (placement) url.searchParams.set("subId2", placement);
  return url.toString();
}

// The post being rendered, so links deep in the Notion content can be tagged.
export const PostContext = createContext({ slug: null });
export const usePostSlug = () => useContext(PostContext).slug;
