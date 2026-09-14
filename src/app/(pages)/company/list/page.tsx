import { Metadata } from "next"
import { Section2 } from "./Section2"
import { getPublicCompanies } from "@/lib/public-api";

export const metadata: Metadata = {
  title: "Danh sách công ty tuyển dụng IT",
  description:
    "Khám phá các công ty công nghệ đang tuyển dụng và những cơ hội việc làm IT mới nhất tại ITJobs.",
  alternates: {
    canonical: "/company/list",
  },
}

type PageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function CompanyListPage({ searchParams }: PageProps){
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const page = Math.max(Number.parseInt(rawPage ?? "1", 10) || 1, 1);
  const { companies, totalPage } = await getPublicCompanies(page, 12);

  return (
    <>
      {/* Section 2 */}
      <div className="py-[60px]">
        <div className="container">
          <h1 className="font-[700] text-[28px] text-center text-[#121212] mb-[30px]">Danh sách công ty</h1>
          <Section2 companies={companies} page={page} totalPage={totalPage} />
        </div>
      </div>
      {/* End Section 2 */}
    </>
  )
}
