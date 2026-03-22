import Link from "next/link"
import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6";
export const HeaderMenu = () => {
  const menuList = [
    {
      name: "Việc làm IT",
      link: "#",
      childrens: [
        {
          name: "Việc làm IT theo kỹ năng",
          link: "#",
          childrens: [
            {
              name: "Reactjs",
              link: "#",
              childrens: []
            },
            {
              name: "Nodejs",
              link: "#",
              childrens: []
            },
            {
              name: "Javascrpit",
              link: "#",
              childrens: []
            },
            {
              name: "HTML",
              link: "#",
              childrens: []
            },
            {
              name: "CSS",
              link: "#",
              childrens: []
            },
          ]
        },
        {
          name: "Việc làm IT theo công ty",
          link: "#",
          childrens: [
          ]
        },
        {
          name: "Việc làm IT theo thành phố",
          link: "#",
          childrens: []
        },
      ]
    },
    {
      name: "Top Công Ty IT",
      link: "#",
      childrens: [
        {
          name: "FPT Software",
          link: "#",
          childrens: []
        },
        {
          name: "Techcombank",
          link: "#",
          childrens: []
        },
        {
          name: "MB Bank",
          link: "#",
          childrens: []
        },
      ]
    },
    {
      name: "Nhà Tuyển Dụng",
      link: "#",
      childrens: [
        {
          name: "Đăng nhập",
          link: "#",
          childrens: []
        },
        {
          name: "Đăng ký",
          link: "#",
          childrens: []
        },
      ]
    },
  ]
  return (
    <>
      <nav className="lg:block hidden">
        <ul className="flex gap-x-[30px]">
          {menuList.map((menu1, index1) => (
            <li key={index1} className="inline-flex items-center gap-x-[8px] relative group/sub-1">
              <Link href={menu1.link} className="font-[600] text-[16px] text-white">
               {menu1.name}
              </Link>

              {menu1.childrens.length > 0 && <>
                <FaAngleDown className="text-[16px] text-white"/>
                <ul className="bg-[#000065] absolute top-full left-0 w-[280px] hidden group-hover/sub-1:block">
                  {menu1.childrens.map((menu2, index2) => (
                    <li key={index2} className="hover:bg-[#000096] px-[16px] py-[12px] flex items-center justify-between group/sub-2">
                      <Link href={menu2.link} className="font-[600] text-[16px] text-white">
                        {menu2.name}
                      </Link>

                      {menu2.childrens.length > 0 && <>
                        <FaAngleRight className="text-[16px] text-white"/>
                        <ul className="bg-[#000065] absolute top-0 left-full w-[280px] hidden group-hover/sub-2:block">
                          {menu2.childrens.map((menu3, index3) => (
                            <li key={index3} className="hover:bg-[#000096] px-[16px] py-[12px] flex items-center justify-between">
                              <Link href={menu3.link} className="font-[600] text-[16px] text-white">
                                {menu3.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>}

                    </li>
                  ))}
                </ul>
              </>}

            </li> 
          ))}
        </ul>
      </nav>

    </>
  )
}