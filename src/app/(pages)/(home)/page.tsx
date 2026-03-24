import Link from "next/link";
import { IoSearch } from "react-icons/io5";

export default function Home() {
  return (
    <>
      {/* Section 1 */}
      <div className="bg-[#000065] py-[60px]">
        <div className="container">
          <h1 className="font-[700] text-[28px] text-white mb-[30px] text-center">887 Việc làm IT cho Developer &quot;Chất&quot;</h1>
          <form action="" className="flex md:flex-nowrap flex-wrap gap-x-[15px] gap-y-[12px] mb-[30px]">
            <select className="bg-white md:w-[240px] w-full h-[56px] font-[500] text-[16px] text-[#121212] rounded-[5px] pl-[20px] ">
              <option value="">Hà Nội</option>
              <option value="">Hồ Chí Minh</option>
              <option value="">Đà Nẵng</option>
            </select>
            <input type="text" className="bg-white flex-1 pl-[20px] h-[56px] rounded-[5px] font-500] text-[16px] text-[#121212]" placeholder="Nhập từ khóa..."/>
            <button className="bg-[#0088FF] md:w-[240px] w-full rounded-[5px] font-[500] text-[16px] text-white h-[56px] flex items-center justify-center gap-x-[5px]"><IoSearch className="text-[24px]" />Tìm Kiếm</button>
          </form>
          <div className="flex flex-wrap items-center gap-x-[12px]">
            <div className="font-[500] text-[16px] text-[#DEDEDE]">Mọi người đang tìm kiếm:</div>
            <div  className="flex flex-wrap items-center gap-[10px]">
              <Link href='#' className="bg-[#121212] hover:bg-[#414042] border border-[#414042] font-[500] text-[16px] text-[#DEDEDE] hover:text-white py-[8px] px-[22px] rounded-[20px]">Reactjs</Link>
            </div>
          </div>
        </div>
      </div>
      {/* End Section 1 */}
    </>
  );
}
