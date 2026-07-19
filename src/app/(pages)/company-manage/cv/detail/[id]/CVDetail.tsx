"use client"
import { positionList, workingFormList } from "@/config/variable";
import Link from "next/link"
import { useEffect, useState } from "react";

export const CVDetail = (props: {
  id: string
}) => {
  const { id } = props;
  const [cvDetail, setCVDetail] = useState<any>(null);
  
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/detail/${id}`, {
      credentials: 'include'
    })
    .then(res => res.json())
    .then(data => {
      setCVDetail(data.cvDetail);
    })
  }, [cvDetail])

  let positionLabel = null;
  let workingFormLabel = null;

  if(cvDetail) {
    positionLabel = positionList.find((pos) => pos.value === cvDetail.jobPosition)?.label;
    workingFormLabel = workingFormList.find((wf) => wf.value === cvDetail.jobWorkingForm)?.label;
  }


  return (
    <>
    {cvDetail && <>
      {/* Thông tin CV */}
        <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
          <div className="flex flex-wrap gap-[20px] items-center justify-between mb-[20px]">
            <h2 className="sm:w-auto w-[100%] font-[700] text-[20px] text-black">
              Thông tin CV
            </h2>
            <Link 
              href="/company-manage/cv/list"
              className="font-[400] text-[14px] text-[#0088FF] underline"
            >
              Quay lại danh sách
            </Link>
          </div>
          
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Họ tên:
            <span className="font-[700]">
              {cvDetail.fullName}
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Email:
            <span className="font-[700]">
              {cvDetail.email}
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Số điện thoại:
            <span className="font-[700]">
              {cvDetail.phone}
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            File CV:
          </div>
          <div className="bg-[#D9D9D9] h-[736px]">
            {/* Preview File CV dạng PDF tại đây */}
            <iframe src={cvDetail.fileCV} width="100%" height="100%"></iframe>
          </div>
        </div>
        {/* Hết Thông tin CV */}
        
        {/* Thông tin công việc */}
        <div className="border border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
          <h2 className="sm:w-auto w-[100%] font-[700] text-[20px] text-black mb-[20px]">
            Thông tin công việc
          </h2>

          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Tên công việc:
            <span className="font-[700]">
              {cvDetail.jobName}
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Mức lương:
            <span className="font-[700]">
              {cvDetail.jobSalaryMin.toLocaleString("en-US")}$ - {cvDetail.jobSalaryMax.toLocaleString("en-US")}$
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Cấp bậc:
            <span className="font-[700]">
              {positionLabel}
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Hình thức làm việc:
            <span className="font-[700]">
              {workingFormLabel}
            </span>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Công nghệ:
            <span className="font-[700]">
              {cvDetail.technologies.join(", ")}
            </span>
          </div>
          <Link 
            target="_blank"
            href={`/company-manage/job/edit/${cvDetail.jobId}`} 
            className="font-[400] text-[14px] text-[#0088FF] underline"
          >
            Xem chi tiết công việc
          </Link>
        </div>
      {/* Hết Thông tin công việc */}
    </>}
    </>
  )
}