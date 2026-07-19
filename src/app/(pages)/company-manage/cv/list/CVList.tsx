
"use client"
import { positionList, statusList, workingFormList } from "@/config/variable"
import Link from "next/link"
import { useEffect, useState } from "react"
import { FaBriefcase, FaCircleCheck, FaEnvelope, FaEye, FaPhone, FaUserTie } from "react-icons/fa6"
import { toast, Toaster } from "sonner"

export const CVList = () => {
  const [cvList, setCVList] = useState<any[]>([]);
  const [page, setPage] = useState(1); // số trang hiện tại
  const [totalPage, setTotalPage] = useState(1); // tổng số trang
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/list?page=${page}`, {
      method: 'GET',
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        setCVList(data.cvList);
        setTotalPage(data.totalPage);
    })
  }, [page, count])

  const handlePagination = (event: any) => {
    const value = event.target.value;
    setPage(parseInt(value));
  }

  const handleChangeStatus = (id: string, status: string) => {
    const dataFinal = {
      status: status
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/change-status/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dataFinal),
      credentials: "include",
    })
      .then(data => data.json())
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

  const handleDelete = (id: string) => {
    const isConfirm = confirm("Bạn có chắc muốn xóa CV này?");
    if(!isConfirm) return;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/delete/${id}`, {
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
        {cvList.map((item: any) => {
          const positionLabel = positionList.find((pos) => pos.value === item.jobPosition)?.label;
          const workingFormLabel = workingFormList.find((wf) => wf.value === item.jobWorkingForm)?.label;
          const status = statusList.find((s) => s.value === item.status);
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
              <h3 className="mt-[20px] mx-[16px] font-[700] text-[18px] text-[#121212] text-center flex-1 whitespace-normal line-clamp-2">
                {item.jobName}
              </h3>
              <div className="mt-[12px] text-center font-[400] text-[14px] text-black">
                Ứng viên: <span className="font-[700]">{item.fullName}</span>
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaEnvelope className="" /> {item.email}
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaPhone className="" /> {item.phone}
              </div>
              <div className="mt-[12px] text-center font-[600] text-[16px] text-[#0088FF]">
                {item.jobSalaryMin.toLocaleString("en-US")}$ - {item.jobSalaryMax.toLocaleString("en-US")}$
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaUserTie className="text-[16px]" /> {positionLabel}
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaBriefcase className="text-[16px]" /> {workingFormLabel}
              </div>
              <div 
                className={
                  "mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] "
                  + (item.viewed ? "text-[#121212]" : "text-[#ff0000]")
                }
                >
                <FaEye className="text-[16px]" /> {item.viewed ? "Đã xem" : "Chưa xem"}
              </div>
              <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                <FaCircleCheck className="text-[16px]" /> {status?.label}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-[8px] mt-[12px] mb-[20px] mx-[10px]">
                <Link href={`/company-manage/cv/detail/${item.id}`} className="bg-[#0088FF] rounded-[4px] font-[400] text-[14px] text-white inline-block py-[8px] px-[20px]">
                  Xem
                </Link>
                {item.status !== "approved" && (
                  <button 
                    onClick={() => handleChangeStatus(item.id, "approved")} 
                    className="bg-[#9FDB7C] rounded-[4px] font-[400] text-[14px] text-black inline-block py-[8px] px-[20px]">
                    Duyệt
                  </button>
                )}
                {item.status !== "rejected" && (
                  <button 
                    onClick={() => handleChangeStatus(item.id, "rejected")}
                    className="bg-[#FF5100] rounded-[4px] font-[400] text-[14px] text-white inline-block py-[8px] px-[20px]"
                  >
                    Từ chối
                  </button>
                )}
                <button onClick={() => handleDelete(item.id)} className="bg-[#FF0000] rounded-[4px] font-[400] text-[14px] text-white inline-block py-[8px] px-[20px]">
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
            <option key={index} value={index+1}>Trang {index+1}</option>
          ))}
        </select>
      </div>
    </>

  )
}