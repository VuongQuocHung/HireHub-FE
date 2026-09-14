import Link from "next/link"
import { FaUserTie } from "react-icons/fa6"
import { createEntitySlug } from "@/lib/seo";
import type { CompanySummary } from "@/lib/public-api";

export const CompanyCardItem = (props: {
  item: CompanySummary
}) => {
  const { item } = props;

  return (
    <>
      {/* Item */}
      <Link 
        href={`/company/detail/${createEntitySlug(item.companyName, item.id)}`}
        className="border border-[#DEDEDE] rounded-[8px] relative"
        style={{
          background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
        }}
      >
        <img 
          src="/assets/images/card-bg.svg" 
          alt="" 
          className="absolute top-0 left-0 w-full" 
        />
        <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
          <div 
            className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
            style={{
              boxShadow: "0px 4px 24px 0px #0000001F"
            }}
          >
            <img 
              src={item.logo}
              alt={item.companyName}
              className="w-full h-full object-contain p-[10px]" 
            />
          </div>
          <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
            {item.companyName}
          </h3>
        </div>  
        <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
          <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
            {item.cityName}
          </div>
          <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
            <FaUserTie className="text-[16px] text-[#000096]" /> {item.totalJob} Việc làm
          </div>
        </div>
      </Link>
    </>
  )
}
