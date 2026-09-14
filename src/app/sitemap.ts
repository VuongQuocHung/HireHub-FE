import type { MetadataRoute } from "next";
import { getPublicCompanies, getPublicJobs } from "@/lib/public-api";
import { createEntitySlug, getSiteUrl } from "@/lib/seo";

async function getAllCompanies() {
  const firstPage = await getPublicCompanies(1, 100);
  const additionalPages = await Promise.all(
    Array.from(
      { length: Math.max(firstPage.totalPage - 1, 0) },
      (_, index) => getPublicCompanies(index + 2, 100),
    ),
  );

  return [
    ...firstPage.companies,
    ...additionalPages.flatMap((page) => page.companies),
  ];
}

async function getAllJobs() {
  const firstPage = await getPublicJobs({ page: "1" });
  const additionalPages = await Promise.all(
    Array.from(
      { length: Math.max(firstPage.totalPage - 1, 0) },
      (_, index) => getPublicJobs({ page: String(index + 2) }),
    ),
  );

  return [firstPage.jobs, ...additionalPages.map((page) => page.jobs)].flat();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const [companies, jobs] = await Promise.all([
    getAllCompanies(),
    getAllJobs(),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: new URL("/", siteUrl).toString(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: new URL("/company/list", siteUrl).toString(),
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const companyPages: MetadataRoute.Sitemap = companies.map((company) => ({
    url: new URL(
      `/company/detail/${createEntitySlug(company.companyName, company.id)}`,
      siteUrl,
    ).toString(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const jobPages: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: new URL(
      `/job/detail/${createEntitySlug(job.title, job.id)}`,
      siteUrl,
    ).toString(),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [...staticPages, ...companyPages, ...jobPages];
}
