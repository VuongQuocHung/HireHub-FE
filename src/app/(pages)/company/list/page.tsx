import { Metadata } from "next"
import { Suspense } from "react"
import { Section2 } from "./Section2"

export const metadata: Metadata = {
  title: "Danh sách công ty",
  description: "Mô tả trang danh sách công ty...",
}

export default function CompanyListPage(){
  return (
    <>
      {/* Section 2 */}
      <div className="py-[60px]">
        <div className="container">
          <h2 className="font-[700] text-[28px] text-center text-[#121212] mb-[30px]">Danh sách công ty</h2>
          <Suspense fallback={null}>
            <Section2 />
          </Suspense>
        </div>
      </div>
      {/* End Section 2 */}
    </>
  )
}
