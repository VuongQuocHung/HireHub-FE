import { Section1 } from "@/app/components/section/Section1";
import { Pagination } from "@/app/components/pagination/Pagination";
import { JobCardItem } from "@/app/components/card/JobCardItem";

import Link from "next/link";
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";

export default function Page(){
  return (
    <>
      {/* Section 1 */}
      <Section1 />
      {/* End Section 1  */}

      {/* Trang kết quả tìm kiếm */}
      <div className="">
        <div className="container">
          <h2 className="font-[700] text-[28px] text-[#121212] mb-[30px]">
            76 việc làm <span className="text-[#0088FF]">ReactJS</span>
          </h2>
          <div 
            className="bg-white rounded-[8px] py-[10px] px-[20px] mb-[30px] flex gap-[12px] flex-wrap"
            style={{
              boxShadow: "0px 4px 20px 0px #0000000F"
            }}
          >
            <select className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
              <option value="">Cấp bậc</option>
              <option value="">Intern</option>
              <option value="">Fresher</option>
            </select>
            <select className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
              <option value="">Hình thức làm việc</option>
              <option value="">Online</option>
              <option value="">Offine</option>
            </select>
          </div>

          {/* List */}
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[20px] ">
            {/* Item */}
            <JobCardItem />
            <JobCardItem />
            <JobCardItem />
            <JobCardItem />
            <JobCardItem />
            <JobCardItem />
            
            <Pagination />
          </div> 
        </div>
      </div>
    </>
  )
}