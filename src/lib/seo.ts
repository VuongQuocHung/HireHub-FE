const OBJECT_ID_PATTERN = /([a-f\d]{24})$/i;

export function toSeoSlug(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function createEntitySlug(name: string, id: string): string {
  const slug = toSeoSlug(name) || "chi-tiet";
  return `${slug}-${id}`;
}

export function extractEntityId(segment: string): string | null {
  try {
    const decodedSegment = decodeURIComponent(segment);
    return decodedSegment.match(OBJECT_ID_PATTERN)?.[1] ?? null;
  } catch {
    return null;
  }
}

export function stripHtml(value = ""): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function createMetaDescription(value: string | undefined, fallback: string): string {
  const description = stripHtml(value) || fallback;

  if (description.length <= 160) {
    return description;
  }

  return `${description.slice(0, 157).trimEnd()}...`;
}

export function getSiteUrl(): URL {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");

  return new URL(configuredUrl);
}
