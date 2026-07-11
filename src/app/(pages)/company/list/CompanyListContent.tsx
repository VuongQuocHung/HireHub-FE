"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { CompanyCardItem } from "@/app/components/card/CompanyCardItem"
import { Pagination } from "@/app/components/pagination/Pagination"

export const CompanyListContent = () => {
  const searchParams = useSearchParams()
  const [companyList, setCompanyList] = useState<any[]>([])

  useEffect(() => {
    const params = new URLSearchParams({
      limitItems: "9",
    })
    const name = searchParams.get("name")

    if (name) {
      params.set("name", name)
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/list?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "success") {
          setCompanyList(data.companyList)
        }
      })
  }, [searchParams])

  return (
    <>
      {/* List */}
      <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-[20px] gap-[10px] text-center mb-[30px]">
        {companyList.map((item) => (
          <CompanyCardItem key={item.id} item={item} />
        ))}
      </div>
      <Pagination />
    </>
  )
}
