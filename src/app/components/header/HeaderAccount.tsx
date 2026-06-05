import { useAuth } from "@/hooks/useAuth";
import Link from "next/link"
import { useRouter } from "next/navigation";

export const HeaderAccount = () => {
  const { isLogin, infoUser, infoCompany} = useAuth();
  const router = useRouter();
  const handleLogout = (urlRedirect: string) => {{
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
      credentials: "include", // Gửi cookie cùng với yêu cầu
    })
      .then((response) => response.json())
      .then((data) => {
        if(data.code == 'success'){
          router.push(urlRedirect);
        }
      })
  }}
  return (
    <>
      <div className="font-[600] sm:text-[16px] text-[12px] text-white inline-flex gap-x-[5px] relative group/sub-1">
        {isLogin ? ( 
          <>
            {/* Đã đăng nhập */}
            {/* Công ty đăng nhập */}
            {infoCompany && (
              <>
                <Link href="#" className="">
                  {infoCompany.companyName}
                </Link>
                <ul className="bg-[#000065] absolute top-full right-0 w-[200px] hidden group-hover/sub-1:block z-[50]">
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
                    <button onClick={() => handleLogout('/company/login')} className="font-[600] text-[16px] text-white">
                      Đăng xuất
                    </button>
                  </li>
                </ul>
              </>
            )}
            {/*  */}

            {/* Ứng viên đăng nhập */}
            {infoUser  && (
              <>
                <Link href="#" className="">
                  {infoUser.fullName}
                </Link>
                <ul className="bg-[#000065] absolute top-full right-0 w-[200px] hidden group-hover/sub-1:block z-[50]">
                  <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
                    <Link href="/user-manage/profile" className="font-[600] text-[16px] text-white">
                      Thông tin cá nhân
                    </Link>
                  </li>
                  <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
                    <Link href="/user-manage/cv/list" className="font-[600] text-[16px] text-white">
                      Quản lý CV đã gửi
                    </Link>
                  </li>
                  <li className="hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
                    <button onClick={() => handleLogout('/user/login')} className="font-[600] text-[16px] text-white">
                      Đăng xuất
                    </button>
                  </li>
                </ul>
              </>
            )}
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </>
  )
}
