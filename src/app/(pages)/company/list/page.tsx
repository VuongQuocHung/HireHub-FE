import { Metadata } from "next"
import { CompanyCardItem } from "@/app/components/card/CompanyCardItem"
import { Pagination } from "@/app/components/pagination/Pagination"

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
          {/* List */}
          <div className="grid lg:rid-cols-3 grid-cols-2 sm:gap-[20px] gap-[10px] text-center mb-[30px]">
              {/* Item */}
              <CompanyCardItem />
              {/* End Item */}

              {/* Item */}
              <CompanyCardItem />
              {/* End Item */}

              {/* Item */}
              <CompanyCardItem />
              {/* End Item */}

              {/* Item */}
              <CompanyCardItem />
              {/* End Item */}

              {/* Item */}
              <CompanyCardItem />
              {/* End Item */}

              {/* Item */}
              <CompanyCardItem />
              {/* End Item */}
          </div>
          <Pagination />
        </div>
      </div>
      {/* End Section 2 */}
    </>
  )
}