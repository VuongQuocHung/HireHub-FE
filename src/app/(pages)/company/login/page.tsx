import { Metadata } from "next"
import { FormLogin } from "./FormLogin"
export const metadata: Metadata = {
  title: "Đăng nhập (Nhà tuyển dụng)",
  description: "Đăng nhập tài khoản nhà tuyển dụng ITJobs.",
  robots: { index: false, follow: false },
}

export default function CompanyLoginPage() {
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <div className="border border-[#DEDEDE] rounded-[8px] py-[50px] px-[20px] max-w-[602px] mx-auto">
            <h1 className="font-[700] text-[20px] text-black text-center mb-[20px]">
              Đăng nhập (Nhà tuyển dụng)
            </h1>
            <FormLogin />
          </div>
        </div>
      </div>
    </>
  )
}
