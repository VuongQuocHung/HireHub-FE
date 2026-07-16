"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { CompanyCardItem } from "@/app/components/card/CompanyCardItem"

export const Section2 = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [companyList, setCompanyList] = useState<any[]>([]);

  const page = searchParams.get('page') || '';
  const [totalPage, setTotalPage] = useState(1);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/list?limitItems=2&page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "success") {
          setCompanyList(data.companyList);
          setTotalPage(data.totalPage);
        }
      })
  }, [page])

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
      {/* List */}
      <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-[20px] gap-[10px] text-center mb-[30px]">
        {companyList.map((item) => (
          <CompanyCardItem key={item.id} item={item} />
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
    </>
  )
}
