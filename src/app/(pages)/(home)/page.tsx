import Link from "next/link";
import { FaUserTie } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Section1 } from "@/app/components/section/Section1";
import { Pagination } from "@/app/components/pagination/Pagination";

export default function Home() {
  return (
    <>
      {/* Section 1 */}
      <Section1 />
      {/* End Section 1 */}

      {/* Section 2 */}
      <div className="py-[60px]">
        <div className="container">
          <h2 className="font-[700] sm:text-[28px] text-[24px]  text-[#121212] text-center mb-[30px]">
            Nhà tuyển dụng hàng đầu
          </h2>
          {/* List */}
          <div className="grid lg:grid-cols-3 grid-cols-2 sm:gap-x-[20px] gap-x-[10px] sm:gap-y-[20px] gap-y-[10px]">
            {/* Item */}
            <div 
              className="border border-[#DEDEDE] rounded-[8px] relative"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img 
                src="/assets/images/card-bg.svg" 
                alt="" 
                className="absolute top-0 left-0 w-full" 
              />
              <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
                <div 
                  className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="/company/detail/1">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
                  <Link href="/company/detail/1">
                    LG Electronics Development Vietnam (LGEDV)
                  </Link>
                </h3>
              </div>  
              <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
                <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                  Ho Chi Minh
                </div>
                <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                  <FaUserTie className="text-[16px] text-[#000096]" /> 5 Việc làm
                </div>
              </div>
            </div>

            {/* Item */}
            <div 
              className="border border-[#DEDEDE] rounded-[8px] relative"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img 
                src="/assets/images/card-bg.svg" 
                alt="" 
                className="absolute top-0 left-0 w-full" 
              />
              <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
                <div 
                  className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="/company/detail/1">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
                  <Link href="/company/detail/1">
                    LG Electronics Development Vietnam (LGEDV)
                  </Link>
                </h3>
              </div>  
              <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
                <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                  Ho Chi Minh
                </div>
                <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                  <FaUserTie className="text-[16px] text-[#000096]" /> 5 Việc làm
                </div>
              </div>
            </div>

            {/* Item */}
            <div 
              className="border border-[#DEDEDE] rounded-[8px] relative"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img 
                src="/assets/images/card-bg.svg" 
                alt="" 
                className="absolute top-0 left-0 w-full" 
              />
              <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
                <div 
                  className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="/company/detail/1">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
                  <Link href="/company/detail/1">
                    LG Electronics Development Vietnam (LGEDV)
                  </Link>
                </h3>
              </div>  
              <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
                <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                  Ho Chi Minh
                </div>
                <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                  <FaUserTie className="text-[16px] text-[#000096]" /> 5 Việc làm
                </div>
              </div>
            </div>

            {/* Item */}
            <div 
              className="border border-[#DEDEDE] rounded-[8px] relative"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img 
                src="/assets/images/card-bg.svg" 
                alt="" 
                className="absolute top-0 left-0 w-full" 
              />
              <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
                <div 
                  className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="/company/detail/1">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
                  <Link href="/company/detail/1">
                    LG Electronics Development Vietnam (LGEDV)
                  </Link>
                </h3>
              </div>  
              <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
                <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                  Ho Chi Minh
                </div>
                <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                  <FaUserTie className="text-[16px] text-[#000096]" /> 5 Việc làm
                </div>
              </div>
            </div>
            
            {/* Item */}
            <div 
              className="border border-[#DEDEDE] rounded-[8px] relative"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img 
                src="/assets/images/card-bg.svg" 
                alt="" 
                className="absolute top-0 left-0 w-full" 
              />
              <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
                <div 
                  className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="/company/detail/1">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
                  <Link href="/company/detail/1">
                    LG Electronics Development Vietnam (LGEDV)
                  </Link>
                </h3>
              </div>  
              <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
                <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                  Ho Chi Minh
                </div>
                <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                  <FaUserTie className="text-[16px] text-[#000096]" /> 5 Việc làm
                </div>
              </div>
            </div>

            {/* Item */}
            <div 
              className="border border-[#DEDEDE] rounded-[8px] relative"
              style={{
                background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
              }}
            >
              <img 
                src="/assets/images/card-bg.svg" 
                alt="" 
                className="absolute top-0 left-0 w-full" 
              />
              <div className="sm:pt-[32px] pt-[20px] sm:pb-[24px] pb-[20px] px-[16px] relative text-center">
                <div 
                  className="sm:w-[160px] w-[125x] aspect-square rounded-[8px] bg-white mx-auto sm:mb-[24px] mb-[16px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="/company/detail/1">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] sm:text-[18px] text-[14px] text-[#121212] line-clamp-2">
                  <Link href="/company/detail/1">
                    LG Electronics Development Vietnam (LGEDV)
                  </Link>
                </h3>
              </div>  
              <div className="bg-[#F7F7F7] gap-[12px] flex sm:flex-nowrap flex-wrap items-center sm:justify-between justify-center py-[12px] px-[16px] rounded-b-[8px]">
                <div className="font-[400] sm:text-[14px] text-[12px] text-[#414042]">
                  Ho Chi Minh
                </div>
                <div className="inline-flex items-center gap-x-[6px] font-[400] sm:text-[14px] text-[12px] text-[#121212]">
                  <FaUserTie className="text-[16px] text-[#000096]" /> 5 Việc làm
                </div>
              </div>
            </div>

          </div>
          <Pagination />
        </div>
      </div>
      {/* End Section 2 */}

    </>
  );
}
