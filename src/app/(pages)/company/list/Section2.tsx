import { CompanyCardItem } from "@/app/components/card/CompanyCardItem"
import type { CompanySummary } from "@/lib/public-api";
import Link from "next/link";

type Section2Props = {
  companies: CompanySummary[];
  page: number;
  totalPage: number;
};

export const Section2 = ({ companies, page, totalPage }: Section2Props) => {
  return (
    <>
      {/* List */}
      <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-[20px] gap-[10px] text-center mb-[30px]">
        {companies.map((item) => (
          <CompanyCardItem key={item.id} item={item} />
        ))}
      </div>
      
      {totalPage > 1 && (
        <nav aria-label="Phân trang công ty" className="mt-[30px] mb-[60px] flex flex-wrap justify-center gap-[8px]">
          {Array.from({ length: totalPage }, (_, index) => index + 1).map((pageNumber) => (
            <Link
              key={pageNumber}
              href={pageNumber === 1 ? "/company/list" : `/company/list?page=${pageNumber}`}
              aria-current={pageNumber === page ? "page" : undefined}
              className={`border rounded-[8px] py-[8px] px-[14px] font-[500] text-[14px] ${
                pageNumber === page
                  ? "border-[#0088FF] bg-[#0088FF] text-white"
                  : "border-[#DEDEDE] text-[#414042]"
              }`}
            >
              {pageNumber}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}
