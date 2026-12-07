import { notion, isPublishedPost } from "../../lib/notion";

const ID =
  /^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$/i;

// Walk up from a block to the page that contains it.
async function owningPageId(block) {
  let parent = block.parent;
  for (let i = 0; i < 6 && parent; i++) {
    if (parent.type === "page_id") return parent.page_id;
    if (parent.type !== "block_id") return null;
    parent = (await notion.blocks.retrieve({ block_id: parent.block_id }))
      .parent;
  }
  return null;
}

async function findFile(kind, id) {
  if (kind === "cover") {
    if (!(await isPublishedPost(id))) return null;
    const page = await notion.pages.retrieve({ page_id: id });
    return page.properties?.CoverImage?.files?.[0];
  }

  const block = await notion.blocks.retrieve({ block_id: id });
  if (block.type !== "image" && block.type !== "video") return null;
  const pageId = await owningPageId(block);
  if (!pageId || !(await isPublishedPost(pageId))) return null;
  return block[block.type];
}

/**
 * Redirects to a fresh signed URL for a Notion-hosted image.
 * kind=cover&id=<page id>  or  kind=block&id=<image block id>
 */
export default async function handler(req, res) {
  const { kind, id } = req.query;
  if (
    !["cover", "block"].includes(kind) ||
    typeof id !== "string" ||
    !ID.test(id)
  ) {
    return res.status(400).end();
  }

  try {
    const file = await findFile(kind, id);
    const url = file?.type === "file" ? file.file.url : file?.external?.url;
    if (!url) return res.status(404).end();

    // Cache the redirect at the CDN, but never past the signed URL's expiry.
    const expiresIn = file.file?.expiry_time
      ? Math.floor((Date.parse(file.file.expiry_time) - Date.now()) / 1000)
      : 3600;
    const maxAge = Math.max(0, Math.min(1800, expiresIn - 600));
    res.setHeader("Cache-Control", `public, max-age=0, s-maxage=${maxAge}`);
    return res.redirect(302, url);
  } catch (error) {
    console.error("notion-image", kind, id, error.message);
    return res.status(404).end();
  }
}
