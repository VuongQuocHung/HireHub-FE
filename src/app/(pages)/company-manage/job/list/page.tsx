import { Pagination } from "@/app/components/pagination/Pagination"
import { Metadata } from "next"
import Link from "next/link"
import { CompanyManageJobCardItem } from "@/app/components/card/CompanyManageJobCardItem"
import { mockJobs } from "@/app/data/mockData"

export const metadata: Metadata = {
  title: "Quản lý công việc",
  description: "Mô tả trang quản lý công việc...",
}

export default function CompanyManageJobListPage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <div className="flex items-center justify-between mb-[20px]">
            <h2 className="font-[700] text-[28px] text-[#121212]">
              Quản lý công việc
            </h2>
            <Link href="/company-manage/job/create" className="bg-[#0088FF] rounded-[4px] font-[400] text-[14px] text-white inline-block py-[8px] px-[20px]">
              Thêm mới
            </Link>
          </div>

          {/* Item */}
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            {mockJobs.map((job) => (
              <CompanyManageJobCardItem
                key={job.id}
                id={job.id}
                title={job.title}
                salary={job.salary}
                level={job.level}
                workingForm={job.workingForm}
                tags={job.tags}
                image={job.image}
              />
            ))}
          </div>

          <Pagination />
        </div>
      </div>
    </>
  )
}
