import { writeJson } from "../lib/output.js";

export async function extractSEOMetadata(page) {
  const seoMeta = await page.evaluate(() => {
    return {
      title: document.title,
      description: document.querySelector("meta[name='description']")?.content,
      canonical: document.querySelector("link[rel='canonical']")?.href,
      robots: document.querySelector("meta[name='robots']")?.content,
    };
  });

  writeJson("seo-meta.json", seoMeta);
}
