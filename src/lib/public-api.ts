import "server-only";

import { cache } from "react";
import { extractEntityId } from "@/lib/seo";

export type JobSummary = {
  id: string;
  companyLogo?: string;
  title: string;
  companyName: string;
  salaryMin: number;
  salaryMax: number;
  position: string;
  workingForm: string;
  cityName?: string;
  technologies: string[];
};

export type JobDetail = JobSummary & {
  images: string[];
  description: string;
  companyId: string;
  companyAddress?: string;
  companyModel?: string;
  companyEmployees?: string;
  companyWorkingTime?: string;
  companyWorkOvertime?: string;
};

export type CompanySummary = {
  id: string;
  logo?: string;
  companyName: string;
  cityName?: string;
  totalJob: number;
};

export type CompanyDetail = {
  id: string;
  logo?: string;
  companyName: string;
  address?: string;
  companyModel?: string;
  companyEmployees?: string;
  workingTime?: string;
  workOvertime?: string;
  description?: string;
};

type SearchParams = Record<string, string | string[] | undefined>;

type JobListResponse = {
  code: string;
  jobs?: JobSummary[];
  totalPage?: number;
};

type CompanyListResponse = {
  code: string;
  companyList?: CompanySummary[];
  totalPage?: number;
};

function getApiBaseUrl(): string | null {
  // File này chỉ chạy ở server (xem import "server-only" ở đầu file), nên có
  // thể gọi thẳng backend. Không dùng /api ở đây vì /api là URL tương đối dành
  // cho trình duyệt và Node.js không thể fetch một URL tương đối.
  return process.env.API_INTERNAL_URL?.replace(/\/$/, "") ?? null;
}

async function fetchApi<T>(path: string): Promise<T | null> {
  const apiBaseUrl = getApiBaseUrl();

  if (!apiBaseUrl) {
    return null;
  }

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function getSingleParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export const getJobDetail = cache(async (segment: string): Promise<JobDetail | null> => {
  const id = extractEntityId(segment);

  if (!id) {
    return null;
  }

  const data = await fetchApi<{ code: string; jobDetail?: JobDetail }>(
    `/job/detail/${id}`,
  );

  return data?.code === "success" && data.jobDetail ? data.jobDetail : null;
});

export const getCompanyDetail = cache(
  async (
    segment: string,
  ): Promise<{ companyDetail: CompanyDetail; jobs: JobSummary[] } | null> => {
    const id = extractEntityId(segment);

    if (!id) {
      return null;
    }

    const data = await fetchApi<{
      code: string;
      companyDetail?: CompanyDetail;
      jobs?: JobSummary[];
    }>(`/company/detail/${id}`);

    if (data?.code !== "success" || !data.companyDetail) {
      return null;
    }

    return {
      companyDetail: data.companyDetail,
      jobs: data.jobs ?? [],
    };
  },
);

export async function getPublicJobs(searchParams: SearchParams = {}): Promise<{
  jobs: JobSummary[];
  totalPage: number;
}> {
  const query = new URLSearchParams({
    page: getSingleParam(searchParams.page) || "1",
  });

  for (const key of [
    "technology",
    "city",
    "company",
    "keyword",
    "position",
    "workingForm",
  ]) {
    const value = getSingleParam(searchParams[key]);
    if (value) {
      query.set(key, value);
    }
  }

  const data = await fetchApi<JobListResponse>(`/search?${query.toString()}`);

  return {
    jobs: data?.code === "success" ? data.jobs ?? [] : [],
    totalPage: data?.code === "success" ? data.totalPage ?? 1 : 1,
  };
}

export async function getPublicCompanies(page = 1, limitItems = 12): Promise<{
  companies: CompanySummary[];
  totalPage: number;
}> {
  const data = await fetchApi<CompanyListResponse>(
    `/company/list?limitItems=${limitItems}&page=${page}`,
  );

  return {
    companies: data?.code === "success" ? data.companyList ?? [] : [],
    totalPage: data?.code === "success" ? data.totalPage ?? 1 : 1,
  };
}
