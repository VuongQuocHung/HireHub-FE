"use client"
import { positionList, workingFormList } from "@/config/variable";
import Link from "next/link"
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6"
import { createEntitySlug } from "@/lib/seo";
import type { JobSummary } from "@/lib/public-api";

export const JobCardItem = (props: {
  item: JobSummary
}) => {
  const {item} = props;
  const positionLabel = positionList.find((pos) => pos.value === item.position)?.label;
  const workingFormLabel = workingFormList.find((wf) => wf.value === item.workingForm)?.label;

  return (
    <>
      <Link 
        href={`/job/detail/${createEntitySlug(item.title, item.id)}`}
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
        <div className="p-[20px] relative text-center">
          <div 
            className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
            style={{
              boxShadow: "0px 4px 24px 0px #0000001F"
            }}
          >
            <img 
              src={item.companyLogo}
              alt={item.companyName}
              className="w-full h-full object-contain p-[10px]" 
            />
          </div>
          <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
            {item.title}
          </h3>
          <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">
            {item.companyName}
          </div>
          <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
            {item.salaryMin.toLocaleString("en-US")}$ - {item.salaryMax.toLocaleString("en-US")}$
          </div>

          <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
            <FaUserTie className="text-[16px]" /> {positionLabel}
          </div>

          <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
            <FaBriefcase className="text-[16px]" /> {workingFormLabel}
          </div>

          <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
            <FaLocationDot className="text-[16px]" /> {item.cityName}
          </div>

          <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
            {item.technologies.map((tech: string, index: number) => (
              <div key={index} className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                {tech}
              </div>
            ))}
          </div>
        </div>  
      </Link>
    </>
  )
}
