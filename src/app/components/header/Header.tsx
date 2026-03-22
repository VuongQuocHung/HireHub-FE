"use client"
import Link from "next/link"
import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6";


export const Header = () => {
  return (
    <>
      <header className="bg-[#000071] py-[15px]">
        <div className="container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="#" className="font-extrabold sm:text-[28px] text-[20px] text-white lg:flex-none flex-1">
              28.ITJobs
            </Link>

            {/* Menu */}
            <nav className="lg:block hidden">
              <ul className="flex gap-x-[30px]">
                <li className="inline-flex items-center gap-x-[8px] relative group/sub-1">
                  <Link href='#' className="font-[600] text-[16px] text-white">
                    Việc Làm IT
                  </Link>
                  <FaAngleDown className="text-[16px] text-white"/>

                  <ul className="bg-[#000065] absolute top-full left-0 w-[260px] hidden group-hover/sub-1:block">
                    <li className="hover:bg-[#000096] px-[16px] py-[12px] flex items-center justify-around group/sub-2">
                      <Link href='#' className="font-[600] text-[16px] text-white">
                        Việc làm IT theo kỹ năng
                      </Link>
                      <FaAngleRight className="text-[16px] text-white"/>
                      <ul className="bg-[#000065] absolute top-0 left-full w-[260px] hidden group-hover/sub-2:block">
                        <li className="hover:bg-[#000096] px-[16px] py-[12px] flex items-center justify-around ">
                          <Link href='#' className="font-[600] text-[16px] text-white">
                            Reactjs
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>

                </li>
              </ul>
            </nav>
            {/* End Menu */}

            {/* Account */}
            <div className="text-white font-[600] sm:text-[16px] text-[12px] inline-flex gap-[5px]">
              <Link href='#' className="">Đăng nhập</Link>
              <span className="">/</span>
              <Link href='#' className="">Đăng ký</Link>
            </div>
            {/* End Account */}

            {/* Button Menu của dàn mobile */}
            <button className="">
              <FaBars className="text-white text-[22px] lg:hidden ml-[22px] cursor-pointer"/>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}