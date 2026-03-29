import { Section1 } from "@/app/components/section/Section1";
import Link from "next/link";
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";

export default function Page(){
  return (
    <>
      {/* Section 1 */}
      <Section1 />
      {/* End Section 1  */}

      {/* Trang kết quả tìm kiếm */}
      <div className="">
        <div className="container">
          <h2 className="font-[700] text-[28px] text-[#121212] mb-[30px]">
            76 việc làm <span className="text-[#0088FF]">ReactJS</span>
          </h2>
          <div 
            className="bg-white rounded-[8px] py-[10px] px-[20px] mb-[30px] flex gap-[12px] flex-wrap"
            style={{
              boxShadow: "0px 4px 20px 0px #0000000F"
            }}
          >
            <select className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
              <option value="">Cấp bậc</option>
              <option value="">Intern</option>
              <option value="">Fresher</option>
            </select>
            <select className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
              <option value="">Hình thức làm việc</option>
              <option value="">Online</option>
              <option value="">Offine</option>
            </select>
          </div>

          {/* List */}
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[20px] ">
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
              <div className="p-[20px] relative text-center">
                <div 
                  className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="#">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">LG CNS Việt Nam</div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">1.000$ - 1.500$</div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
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
              <div className="p-[20px] relative text-center">
                <div 
                  className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="#">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">LG CNS Việt Nam</div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">1.000$ - 1.500$</div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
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
              <div className="p-[20px] relative text-center">
                <div 
                  className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="#">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">LG CNS Việt Nam</div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">1.000$ - 1.500$</div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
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
              <div className="p-[20px] relative text-center">
                <div 
                  className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="#">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">LG CNS Việt Nam</div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">1.000$ - 1.500$</div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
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
              <div className="p-[20px] relative text-center">
                <div 
                  className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="#">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">LG CNS Việt Nam</div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">1.000$ - 1.500$</div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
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
              <div className="p-[20px] relative text-center">
                <div 
                  className="w-[117px] aspect-square rounded-[8px] bg-white mx-auto mb-[20px]"
                  style={{
                    boxShadow: "0px 4px 24px 0px #0000001F"
                  }}
                >
                  <Link href="#">
                    <img 
                      src="/assets/images/demo-cong-ty-1.png" 
                      alt="" 
                      className="w-full h-full object-contain p-[10px]" 
                    />
                  </Link>
                </div>
                <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[6px]">
                  <Link href="#">
                    Frontend Engineer (ReactJS)
                  </Link>
                </h3>
                <div className="font-[400] text-[14px] text-[#121212] mb-[12px]">LG CNS Việt Nam</div>
                <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">1.000$ - 1.500$</div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]"/>Fresher
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" />Tại văn phòng
                </div>
                <div className="flex justify-center items-center gap-x-[8px] font-[400] text-[18px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> Ha Noi
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-center">
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    ReactJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    NextJS
                  </div>
                  <div className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[16px] font-[400] text-[#414042] gap-[12px]">
                    Javascript
                  </div>
                </div>
              </div>  
            </div>
          </div>

          <div className="mt-[30px] mb-[60px]">
            <select className="border border-[#DEDEDE] rounded-[8px] py-[12px] px-[18px] font-[400] text-[16px] text-[#414042]">
              <option value="">Trang 1</option>
              <option value="">Trang 2</option>
              <option value="">Trang 3</option>
            </select>
          </div>

        </div>
      </div>
    </>
  )
}