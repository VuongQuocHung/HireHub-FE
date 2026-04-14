import { Pagination } from "@/app/components/pagination/Pagination"
import { Metadata } from "next"
import Link from "next/link"
import { CvCardItem } from "@/app/components/card/CvCardItem"

export const metadata: Metadata = {
  title: "Quản lý CV",
  description: "Mô tả trang quản lý CV...",
}

export default function CompanyManageCVListPage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container mx-auto px-[16px]">
          <h2 className="font-[700] sm:text-[28px] text-[24px] sm:w-auto w-[100%] text-[#121212] mb-[20px]">
            Quản lý CV
          </h2>

          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            <CvCardItem />
            <CvCardItem />
            <CvCardItem />
            <CvCardItem />
            <CvCardItem />
            <CvCardItem />
          </div>
          <Pagination />
        </div>
      </div>
    </>
  )
}
