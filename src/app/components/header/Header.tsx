"use client"
import Link from "next/link"
import { FaBars } from "react-icons/fa6";
import { HeaderMenu } from "./HeaderMenu";
import { useState } from "react";
import { HeaderAccount } from "./HeaderAccount";
export const Header = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <>
      <header className="bg-[#000071] py-[15px] relative z-[999]">
        <div className="container">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="font-extrabold sm:text-[28px] text-[20px] text-white lg:flex-none flex-1">
              ITJobs
            </Link>

            {/* Menu */}
            <HeaderMenu show_menu={showMenu}/>
            {/* End Menu */}

            {/* Account */}
            <HeaderAccount />
            {/* End Account */}

            {/* Button Menu của dàn mobile */}
            <button className="text-white text-[22px] lg:hidden ml-[22px] cursor-pointer" onClick={() => setShowMenu(true)}>
              <FaBars />
            </button>
            {/* Overlay */}
            {showMenu && (
              <div 
                className="fixed top-0 left-0 w-full h-full bg-[#00000092] cursor-pointer"
                onClick={() => setShowMenu(false)}
              ></div>
            )}

          </div>
        </div>
      </header>
    </>
  )
}