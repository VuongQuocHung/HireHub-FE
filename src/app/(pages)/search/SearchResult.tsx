"use client"
import { JobCardItem } from "@/app/components/card/JobCardItem";
import { positionList, workingFormList } from "@/config/variable";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export const SearchResult = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const technology = searchParams.get('technology') || '';
  const city = searchParams.get('city') || '';
  const company = searchParams.get('company') || '';
  const keyword = searchParams.get('keyword') || '';
  const workingForm = searchParams.get('workingForm') || '';
  const position = searchParams.get('position') || '';
  const page = searchParams.get('page') || '';
  const [totalPage, setTotalPage] = useState(1);

  const [jobList, setJobList] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/search?technology=${technology}&city=${city}&company=${company}&keyword=${keyword}&position=${position}&workingForm=${workingForm}&page=${page}`, {
      method: 'GET'
    })
      .then(res => res.json())
      .then(data => {
        if(data.code == 'success'){
          setJobList(data.jobs);
          setTotalPage(data.totalPage);
          console.log(totalPage);
        }
      })
  }, [technology, city, company, keyword, position, workingForm, page]); 
  
  const handleFilterPosition = (event: any) => {
    const value = event.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if(value){
      params.set('position', value);
    } else {
      params.delete('position');
    }
    router.push(`?${params.toString()}`)
  }

  const handleFilterWorkingForm  = (event: any) => {
    const value = event.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if(value){
      params.set('workingForm', value);
    } else {
      params.delete('workingForm');
    }
    router.push(`?${params.toString()}`)
  }

  const handlePagination = (event: any) => {
    const value = event.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if(value){
      params.set('page', value);
    } else {
      params.delete('page');
    }
    router.push(`?${params.toString()}`)
  }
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
            <select 
              className="border border-[#DEDEDE] rounded-[20px] h-[36px] px-[18px] font-[400] text-[16px] text-[#414042]"
              onChange={handleFilterPosition}
              defaultValue={position}
            >
              {positionList.map((item, index) => (
                <option key={index} value={item.value}>
                  {item.label}
                </option>
              ))}

            </select>
            <select 
              className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]"
              onChange={handleFilterWorkingForm}
              defaultValue={workingForm}
              >
              {workingFormList.map((item, index) => (
                <option key={index} value={item.value}>
                  {item.label}
                </option>
              ))}

            </select>
          </div>

          {/* List */}
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[20px] ">
            {jobList.map((item) => (
              <JobCardItem key={item.id} item={item} />
            ))}
          </div> 

          {totalPage > 1 && (
            <div className="mt-[30px] mb-[60px]">
              <select 
                className="border border-[#DEDEDE] rounded-[8px] py-[12px] px-[18px] font-[400] text-[16px] text-[#414042]"
                onChange={handlePagination}
                defaultValue={page}
              >
                {Array(totalPage).fill("").map((_, index) => (
                  <option key={index} value={index+1}>Trang {index+1}</option>
                ))}
              </select>
            </div>
          )}
        
        </div>
      </div>
    </>
  )
};