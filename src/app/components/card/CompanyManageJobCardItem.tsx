import Link from "next/link"
import { FaBriefcase, FaUserTie } from "react-icons/fa6"
type Props = {
  id?: string
  title?: string
  salary?: string
  level?: string
  workingForm?: string
  tags?: string[]
  image?: string
}

export const CompanyManageJobCardItem = (props: Props) => {
  const {
    id = "1",
    title = "Frontend Engineer (ReactJS)",
    salary = "1.000$ - 1.500$",
    level = "Fresher",
    workingForm = "Tại văn phòng",
    tags = ["ReactJS", "NextJS", "Javascript"],
    image = "/assets/images/card-bg.svg",
  } = props

  return (
    <>
      {/* Item */}
      <div 
        className="border border-[#DEDEDE] rounded-[8px] flex flex-col relative truncate"
        style={{
          background: "linear-gradient(180deg, #F6F6F6 2.38%, #FFFFFF 70.43%)"
        }}
      >
        <img 
          src={image} 
          alt="" 
          className="absolute top-[0px] left-[0px] w-[100%] h-auto" 
        />
        <h3 className="mt-[20px] mx-[16px] font-[700] text-[18px] text-[#121212] text-center flex-1 whitespace-normal line-clamp-2">
          {title}
        </h3>
        <div className="mt-[12px] text-center font-[600] text-[16px] text-[#0088FF]">
          {salary}
        </div>
        <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
          <FaUserTie className="text-[16px]" /> {level}
        </div>
        <div className="mt-[6px] flex justify-center items-center gap-[8px] font-[400] text-[14px] text-[#121212]">
          <FaBriefcase className="text-[16px]" /> {workingForm}
        </div>
        <div className="mt-[12px] mb-[20px] mx-[16px] flex flex-wrap justify-center gap-[8px]">
          {tags.map((t) => (
            <div key={t} className="border border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px] font-[400] text-[12px] text-[#414042]">
              {t}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-[12px] mb-[20px]">
          <Link href={`/company-manage/job/create?id=${id}`} className="bg-[#FFB200] rounded-[4px] font-[400] text-[14px] text-black inline-block py-[8px] px-[20px]">
            Sửa
          </Link>
          <Link href="/company-manage/job/list" className="bg-[#FF0000] rounded-[4px] font-[400] text-[14px] text-white inline-block py-[8px] px-[20px]">
            Xóa
          </Link>
        </div>
      </div>
    </>
  )
}