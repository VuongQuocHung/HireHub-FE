"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { CompanyCardItem } from "@/app/components/card/CompanyCardItem"

export const Section2 = () => {
	const [companyList, setCompanyList] = useState<any[]>([]);
	useEffect(() => {
		fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/list?limitItems=9`)
			.then(res => res.json())
			.then(data => {
				if(data.code == 'success'){
					setCompanyList(data.companyList);
				}
			})
	}, [])
	return (
		<>
			<div className="py-[60px]">
        <div className="container">
          <h2 className="font-[700] sm:text-[28px] text-[24px]  text-[#121212] text-center mb-[30px]">
            Nhà tuyển dụng hàng đầu
          </h2>
          {/* List */}
          <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-x-[20px] gap-x-[10px] sm:gap-y-[20px] gap-y-[10px]">
						{companyList.map((item) => (
							<CompanyCardItem key={item.id} item={item} />
						))}

          </div>
        </div>
      </div>
		</>
	)
}