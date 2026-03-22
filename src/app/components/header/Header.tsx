"use client"
import Link from "next/link"
import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6";
import { HeaderMenu } from "./HeaderMenu";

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
            <HeaderMenu />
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