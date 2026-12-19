
"use client"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation";
import { FaMagnifyingGlass } from "react-icons/fa6";

export const Section1 = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const city = searchParams.get('city') || '';
  const keyword = searchParams.get('keyword') || '';

  const handleSearch = (event: any) => {
    event.preventDefault();
    const city = event.target.city.value;
    const keyword = event.target.keyword.value;
    // URLSearchParams encodes the values, so a keyword containing & # % does not break the query string.
    const query = new URLSearchParams({ city, keyword });
    router.push(`/search?${query.toString()}`);
  }
  return (
    <>
      <div className="bg-[#000065] py-[60px]">
        <div className="container">
          <h1 className="font-[700] text-[28px] text-white mb-[30px] text-center">
            887 Việc làm IT cho Developer &quot;Chất&quot;</h1>

          <form onSubmit={handleSearch} className="flex md:flex-nowrap flex-wrap gap-x-[15px] gap-y-[12px] mb-[30px]">
            <select 
              name="city" 
              className="bg-white md:w-[240px] w-[100%] h-[56px] rounded-[4px] px-[20px] font-[500] text-[16px] text-[#121212]" 
              defaultValue={city}
            >

              <option value="">Tất cả thành phố</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Hồ Chí Minh">Hồ Chí Minh</option>
            </select>
            <input 
              type="text" 
              name="keyword" 
              placeholder="Nhập từ khoá..." 
              className="md:flex-1 flex-none w-[100%] bg-white h-[56px] rounded-[4px] px-[20px] font-[500] text-[16px]" 
              defaultValue={keyword} 
            />

            <button className="bg-[#0088FF] md:w-[240px] w-full rounded-[5px] font-[500] text-[16px] text-white h-[56px] flex items-center justify-center gap-x-[5px]">
              <FaMagnifyingGlass className="text-[20px] mr-[10px]" /> Tìm Kiếm
            </button>
          </form>
          
          <div className="flex flex-wrap items-center gap-x-[12px]">
            <div className="font-[500] text-[16px] text-[#DEDEDE]">
              Mọi người đang tìm kiếm:
            </div>
            <div  className="flex flex-wrap items-center gap-[10px]">
              <Link href="/search?technology=ReactJS" className="border border-[#414042] bg-[#121212] hover:bg-[#414042] rounded-[20px] inline-block text-[#DEDEDE] hover:text-white font-[500] text-[16px] py-[8px] px-[22px]">
                ReactJS
              </Link>
              <Link href="/search?technology=Javascript" className="border border-[#414042] bg-[#121212] hover:bg-[#414042] rounded-[20px] inline-block text-[#DEDEDE] hover:text-white font-[500] text-[16px] py-[8px] px-[22px]">
                Javascript
              </Link>
              <Link href="/search?technology=NodeJS" className="border border-[#414042] bg-[#121212] hover:bg-[#414042] rounded-[20px] inline-block text-[#DEDEDE] hover:text-white font-[500] text-[16px] py-[8px] px-[22px]">
                NodeJS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
