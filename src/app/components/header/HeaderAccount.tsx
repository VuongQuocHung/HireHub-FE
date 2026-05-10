import Link from "next/link"

export const HeaderAccount = () => {
  return (
    <>
      <div className="font-[600] sm:text-[16px] text-[12px] text-white inline-flex gap-x-[5px] relative group/sub-1">
        {/* Chưa đăng nhập */}
        <Link href="/user/login" className="">
          Đăng Nhập
        </Link>
        <span className="">
          /
        </span>
        <Link href="/user/register" className="">
          Đăng Ký
        </Link>

        {/* Đã đăng nhập */}
        {/* <Link href="/company-manage/profile" className="">
          LG Elect...
        </Link>
        <ul className="bg-[#000065] absolute top-full right-0 w-[200px] hidden group-hover/sub-1:block">
          <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
            <Link href="/company-manage/profile" className="font-[600] text-[16px] text-white">
              Thông tin công ty
            </Link>
          </li>
          <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
            <Link href="/company-manage/job/list" className="font-[600] text-[16px] text-white">
              Quản lý công việc
            </Link>
          </li>
          <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
            <Link href="/company-manage/cv/list" className="font-[600] text-[16px] text-white">
              Quản lý CV
            </Link>
          </li>
          <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
            <Link href="/" className="font-[600] text-[16px] text-white">
              Đăng xuất
            </Link>
          </li>
        </ul> */}
      </div>
    </>
  )
}
