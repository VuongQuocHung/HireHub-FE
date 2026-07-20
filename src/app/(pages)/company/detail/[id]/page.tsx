import { Metadata } from "next";
import { JobCardItem } from "@/app/components/card/JobCardItem";
import { FaLocationDot } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Chi tiết công ty",
  description: "Mô tả trang chi tiết công ty...",
}


export default async function CompanyDetailPage({ params }: {
  params: { id: string }
}) {
  const { id } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/company/detail/${id}`
  );

  const data = await res.json();
  let companyDetail: any = null;
  let jobs: any = null;
  if(data.code == "success") {
    companyDetail = data.companyDetail;
    jobs = data.jobs;
  }

  return (
    <>
      <div className="pt-[30px] pb-[60px]">
        <div className="container">
          {/* Thông tin công ty */}
          <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex gap-[12px] mb-[20px]">
              <div className="w-[100px]">
                <img 
                  src={companyDetail.logo}
                  alt={companyDetail.companyName}
                  className="aspect-square object-cover rounded-[4px]"
                />
              </div>
              <div className="flex-1">
                <div className="font-[700] text-[28px] mb-[10px]">{companyDetail.companyName}
                </div>
                <div className="flex items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
                  <FaLocationDot className="text-[16px] "/>
                  <span className="flex-1">{companyDetail.address}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[10px]">
              <div className="flex flex-col gap-[10px]">
                <div className="font-[400] text-[16px] text-[#A6A6A6]">
                  Mô hình công ty:
                  <span className="text-[#121212] ml-[5px]">{companyDetail.companyModel}</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-[10px]">
                <div className="font-[400] text-[16px] text-[#A6A6A6]">Quy mô công ty:
                <span className="text-[#121212] ml-[5px]">{companyDetail.companyEmployees}</span>
                </div>
              </div>

              <div className="flex flex-col gap-[10px]">
                <div className="font-[400] text-[16px] text-[#A6A6A6]">Thời gian làm việc:
                  <span className="text-[#121212] ml-[5px]">{companyDetail.workingTime}</span>
                </div>
              </div>

              <div className="flex flex-col gap-[10px]">
                <div className="font-[400] text-[16px] text-[#A6A6A6]">Làm việc ngoài giờ:
                <span className="text-[#121212] ml-[5px]">{companyDetail.workOvertime}</span>
                </div>
              </div>
            </div>
          </div>
          {/* Hết Thông tin công ty */}

          {/* Mô tả chi tiết */}
          <div className="border border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
            <div dangerouslySetInnerHTML={{ __html: companyDetail.description }} />
          </div>
          {/* Hết Mô tả chi tiết */}


          {/* Việc làm */}
          <div className="mt-[30px]">
            <h2 className="font-[700] text-[28px] text-[#121212] mb-[20px]">
              Công ty có {jobs.length} việc làm
            </h2>
            {/* List */}
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
              {jobs.map((item: any) => (
                <JobCardItem key={item.id} item={item} />
              ))}
            </div>

          </div>
          {/* Hết Việc làm */}
        </div>
      </div>
    </>
  )
}

