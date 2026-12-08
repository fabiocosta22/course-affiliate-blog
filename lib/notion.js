import { Client } from "@notionhq/client";
import slugify from "slugify";

const RETRY_STATUSES = new Set([429, 500, 502, 503, 504]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Notion occasionally returns 502s and rate-limits bursts. A build makes
// dozens of requests, so one transient failure used to fail the whole deploy.
async function fetchWithRetry(url, init, attempt = 0) {
  try {
    const res = await fetch(url, init);
    if (!RETRY_STATUSES.has(res.status) || attempt >= 4) return res;
    const retryAfter = Number(res.headers.get("retry-after")) * 1000;
    await sleep(retryAfter || 500 * 2 ** attempt);
  } catch (error) {
    if (attempt >= 4) throw error;
    await sleep(500 * 2 ** attempt);
  }
  return fetchWithRetry(url, init, attempt + 1);
}

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
  fetch: fetchWithRetry,
});
export const databaseId = process.env.NOTION_DATABASE_ID;

const normalizeId = (id) => (id || "").replace(/-/g, "");

// Notion-hosted files come back as signed S3 URLs that expire after an hour,
// which is shorter than a statically generated page can live. Point them at
// our own route, which looks up a fresh URL on every (CDN-cached) request.
export function fileUrl(file, { kind, id }) {
  if (!file) return null;
  if (file.type === "external") return file.external?.url || null;
  if (file.type === "file") return `/api/notion-image?kind=${kind}&id=${id}`;
  return null;
}

function toPost(page) {
  const props = page.properties;
  const title = props.Post?.title?.[0]?.plain_text || "Untitled";
  const slug =
    props.Slug?.rich_text?.[0]?.plain_text ||
    slugify(title, { lower: true, strict: true });

  return {
    id: page.id,
    title,
    slug,
    description: props.Description?.rich_text?.[0]?.plain_text || "",
    date: props.Date?.date?.start || null,
    updated: page.last_edited_time || null,
    coverImage: fileUrl(props.CoverImage?.files?.[0], {
      kind: "cover",
      id: page.id,
    }),
    categories: props.Category?.multi_select?.map((cat) => cat.name) || [],
    relatedIds: props.RelatedPosts?.relation?.map((rel) => rel.id) || [],
    ctaUrl: props.URL?.url || null,
    ctaLabel: props["CTA Label"]?.rich_text?.[0]?.plain_text || null,
    readingTime: props["Reading Time"]?.number || null,
    featured: props.Featured?.checkbox === true,
  };
}

/**
 * All published posts, newest first. A post ticked Published with a future
 * Date stays hidden until that day (UTC), which lets us schedule posts:
 * pages revalidate every 60 seconds, so it appears on its own.
 */
export async function getAllPosts() {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [];
  let cursor;
  do {
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        and: [
          { property: "Published", checkbox: { equals: true } },
          { property: "Date", date: { on_or_before: today } },
        ],
      },
      sorts: [{ property: "Date", direction: "descending" }],
      start_cursor: cursor,
    });
    pages.push(...response.results);
    cursor = response.has_more ? response.next_cursor : undefined;
  } while (cursor);

  return pages.map(toPost);
}

export async function getBlocks(blockId) {
  const blocks = [];
  let cursor;
  do {
    const { results, has_more, next_cursor } =
      await notion.blocks.children.list({
        block_id: blockId,
        start_cursor: cursor,
      });
    // Keep only what the renderer uses; the rest (authors, timestamps,
    // parents) roughly doubles the page data sent to the browser.
    blocks.push(
      ...results.map(({ id, type, has_children, [type]: value }) => ({
        id,
        type,
        has_children,
        [type]: value,
      })),
    );
    cursor = has_more ? next_cursor : undefined;
  } while (cursor);
  return blocks;
}

/**
 * Blocks of a page with nested children attached as block[type].children.
 */
export async function getBlocksDeep(blockId, depth = 0) {
  const blocks = await getBlocks(blockId);
  if (depth >= 3) return blocks;

  await Promise.all(
    blocks
      .filter((block) => block.has_children)
      .map(async (block) => {
        block[block.type].children = await getBlocksDeep(block.id, depth + 1);
      }),
  );
  return blocks;
}

/**
 * True if the page is a published post in our database.
 */
export async function isPublishedPost(pageId) {
  const page = await notion.pages.retrieve({ page_id: pageId });
  return (
    normalizeId(page.parent?.database_id) === normalizeId(databaseId) &&
    page.properties?.Published?.checkbox === true &&
    (page.properties?.Date?.date?.start || "") <=
      new Date().toISOString().slice(0, 10)
  );
}
