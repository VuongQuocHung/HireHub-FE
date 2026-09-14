import { Section1 } from "@/app/components/section/Section1";
import { Suspense } from "react";
import { SearchResult } from "./SearchResult";
import type { Metadata } from "next";
import { getPublicJobs } from "@/lib/public-api";

type SearchParams = Record<string, string | string[] | undefined>;

type PageProps = {
  searchParams: Promise<SearchParams>;
};

function getSingleParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const keyword = getSingleParam(params.keyword);
  const technology = getSingleParam(params.technology);
  const city = getSingleParam(params.city);
  const searchLabel = [keyword, technology, city].filter(Boolean).join(" tại ");

  return {
    title: searchLabel
      ? `Tìm việc làm ${searchLabel}`
      : "Tìm kiếm việc làm IT",
    description: searchLabel
      ? `Kết quả tìm kiếm việc làm ${searchLabel} trên ITJobs.`
      : "Tìm kiếm việc làm IT theo công nghệ, vị trí và hình thức làm việc trên ITJobs.",
    alternates: {
      canonical: "/search",
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function Page({ searchParams }: PageProps){
  const params = await searchParams;
  const { jobs, totalPage } = await getPublicJobs(params);

  return (
    <>
      {/* Section 1 */}
      <Suspense fallback={null}>
        <Section1 />
      </Suspense>
      {/* End Section 1  */}

      {/* Trang kết quả tìm kiếm */}
      <SearchResult jobList={jobs} totalPage={totalPage} />
    </>
  )
}
