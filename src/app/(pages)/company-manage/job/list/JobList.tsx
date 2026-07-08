
"use client"
import Link from "next/link"
import { useEffect, useState } from "react";
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6"
import { positionList, workingFormList } from "@/config/variable"
import { toast, Toaster } from "sonner";

export const JobList = () => {
  const [jobList, setJobList] = useState<any[]>([]);
  const [pages, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/list?page=${pages}`, {
      method: 'GET',
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        setJobList(data.jobs);
        setTotalPage(totalPage);
      })
  }, [pages, count])

  const handlePagination = (event: any) => {
    const value = event.target.value;
    setPage(parseInt(value));
  }

  const handleDeleteJob = (id: string) => {
    console.log(id);
    const isConfirm = confirm("Bạn có chắn chắn muốn xóa công việc này không");
    
    if(!isConfirm) return;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/delete/${id}`, {
      method: "DELETE",
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if(data.code === "error") {
          toast.error(data.message);
        }

        if(data.code === "success") {
          toast.success(data.message);
          setCount(count + 1);
        }
      })
  }
  return (
    <>
      <Toaster position="top-right" expand={true} richColors closeButton />
      <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">

        {jobList.map((item) => {
          const positionLabel = positionList.find((pos) => pos.value === item.position)?.label;
          const workingFormLabel = workingFormList.find((wf) => wf.value === item.workingForm)?.label;
          return (
            <div
              key={item.id}
              className="border border-[#DEDEDE] rounded-[8px] flex flex-col relative truncate"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img
                src="/assets/images/card-bg.svg"
                alt=""
                className="absolute top-[0px] left-[0px] w-[100%] h-auto"
              />
              <div
                className="relative mt-[20px] w-[116px] h-[116px] bg-white mx-auto rounded-[8px] p-[10px]"
                style={{
                  boxShadow: "0px 4px 24px 0px #0000001F"
                }}
              >
                <img
                  src={item.companyLogo}
                  alt={item.companyName}
                  className="w-[100%] h-[100%] object-contain"
                />
              </div>
              <h3 className="mt-[20px] mx-[16px] font-[700] text-[18px] text-[#121212] text-center whitespace-normal line-clamp-2">
                {item.title}
              </h3>
              <div className="mt-[6px] text-center font-[400] text-[14px] text-[#121212]">
                {item.companyName}
              </div>
              <div className="mt-[12px] text-center font-[600] text-[16px] text-[#0088FF]">
                {item.salaryMin.toLocaleString("en-US")}$ - {item.salaryMax.toLocaleString("en-US")}$
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaUserTie className="text-[16px]" /> {positionLabel}
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaBriefcase className="text-[16px]" /> {workingFormLabel}
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaLocationDot className="text-[16px]" /> {item.cityName}
              </div>
              <div className="mt-[12px] mb-[20px] mx-[16px] flex flex-wrap justify-center gap-[8px]">
                {item.technologies.map((tech: string, index: number) => (
                  <div key={index} className="border border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px] font-[400] text-[12px] text-[#414042]">
                    {tech}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-[12px] mb-[20px]">
                <Link href={`/company-manage/job/edit/${item.id}`} className="bg-[#FFB200] rounded-[4px] font-[400] text-[14px] text-black inline-block py-[8px] px-[20px]">
                  Sửa
                </Link>
                <button 
                  className="bg-[#FF0000] rounded-[4px] font-[400] text-[14px] text-white inline-block py-[8px] px-[20px]"
                  onClick={() => handleDeleteJob(item.id)}
                >
                  Xóa
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-[30px]">
        <select 
          className="border border-[#DEDEDE] rounded-[8px] py-[12px] px-[18px] font-[400] text-[16px] text-[#414042]"
          onChange={handlePagination}
        >
          {Array(totalPage).fill("").map((_, index) => (
            <option key={index} value={index+ 1}>Trang {index + 1}</option>
          ))}
        </select>

      </div>
    </>
  )
}