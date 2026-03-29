import { Metadata } from "next";
import Link from "next/link";
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";

export const metadata : Metadata = {
  title: "Chi tiết công việc",
  description: "Mô tả trang chi tiết công việc...",
}

export default function JobDetailPage(){
  return (
    <>
      <div className="pt-[30px] pb-[60px]">
        <div className="container">
          {/* Wrap */}
          <div className="grid grid-cols-[770fr_395fr] gap-x-[20px]">
            {/* Khối bên trái */}
            <div className="">
              {/* Thông tin công việc */}
              <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
                <h3 className="font-[700] text-[28px] text-[#121212] line-clamp-2 mb-[10px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[16px] text-[#121212] mb-[10px]">LG CNS Việt Nam</div>
                <div className="font-[700] text-[20px] text-[#0088FF] mb-[20px]">1.000$ - 1.500$</div>
                <Link href='#'  className="bg-[#0088FF] rounded-[4px] text-white font-[700] text-[16px] flex items-center justify-center h-[48px] mb-[20px]">
                  Ứng tuyển
                </Link>

                <div className="grid grid-cols-3 gap-x-[16px]">
                  <img src="/assets/images/demo-banner-1.jpg" alt="#" className="aspect-[232/145] object-cover rounded-[4px]"/>
                  <img src="/assets/images/demo-banner-1.jpg" alt="#" className="aspect-[232/145] object-cover rounded-[4px]"/>
                  <img src="/assets/images/demo-banner-1.jpg" alt="#" className="aspect-[232/145] object-cover rounded-[4px]"/>
                </div>

                <div className="flex justify-start items-center gap-x-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-start items-center gap-x-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-start items-center gap-x-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Tầng 15, tòa Keangnam Landmark 72, Mễ Trì, Nam Tu Liem, Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-start">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[12px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[12px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[12px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
                </div>
              </div>
              {/* Hết thông tin công việc */}

            </div>

            {/* Khối bên phải */}
            <div className="">
              Thông tin công ty
            </div>
          </div>
        </div>
      </div>
    </>
  )
}