"use client"
import { JobCardItem } from "@/app/components/card/JobCardItem";
import { Pagination } from "@/app/components/pagination/Pagination";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const SearchResult = () => {
  const searchParams = useSearchParams();
  const technology = searchParams.get('technology') || '';
  const city = searchParams.get('city') || '';
  const company = searchParams.get('company') || '';
  const keyword = searchParams.get('keyword') || '';
  const [jobList, setJobList] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/search?technology=${technology}&city=${city}&company=${company}&keyword=${keyword}`, {
      method: 'GET'
    })
      .then(res => res.json())
      .then(data => {
        if(data.code == 'success'){
          setJobList(data.jobs);
        }
      })
  }, [technology, city, company, keyword]); 
  
  return (
    <>
      <div className="">
        <div className="container">
          <h2 className="font-[700] text-[28px] text-[#121212] mb-[30px]">
            {jobList.length} việc làm 
            <span className="text-[#0088FF]">
              {technology} {city} {company} {keyword}
            </span> 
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
              <option value="">Junior</option>
              <option value="">Middle</option>
              <option value="">Senior</option>
              <option value="">Manager</option>
            </select>
            <select className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
              <option value="">Hình thức làm việc</option>
              <option value="">Tại văn phòng</option>
              <option value="">Làm từ xa</option>
              <option value="">Linh hoạt</option>
            </select>
          </div>

          {/* List */}
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[20px] ">
            {jobList.map((item) => (
              <JobCardItem key={item.id} item={item} />
            ))}
          </div> 
          <Pagination />
        </div>
      </div>
    </>
  )
};