import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import Link from "next/link"
import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6";
export const HeaderMenu = (props: {
  show_menu: boolean
}) => {
  const { show_menu } = props;
  const { isLogin } = useAuth();
  // Tên công ty lấy từ API để link luôn khớp với tên đã lưu trong database (backend lọc theo tên công ty).
  const [topCompanyNameList, setTopCompanyNameList] = useState<string[]>([]);
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/list?limitItems=5&page=1`)
      .then((response) => response.json())
      .then((data) => {
        if(data.code == 'success') {
          setTopCompanyNameList(data.companyList.map((company: { companyName: string }) => company.companyName));
        }
      })
      .catch(() => setTopCompanyNameList([]));
  }, []);
  const menuList: any = [
    {
      name: "Việc làm IT",
      link: "/search",
      childrens: [
        {
          name: "Việc làm IT theo công nghệ",
          link: "/search",
          childrens: [
            {
              name: "HTML5",
              link: "/search?technology=HTML5"
            },
            {
              name: "CSS3",
              link: "/search?technology=CSS3"
            },
            {
              name: "Javascript",
              link: "/search?technology=Javascript"
            },
            {
              name: "Reactjs",
              link: "/search?technology=ReactJS",
              childrens: []
            },
            {
              name: "Nodejs",
              link: "/search?technology=NodeJS",
              childrens: []
            },
            {
              name: "Javascrpit",
              link: "/search?technology=javascript",
              childrens: []
            },
            {
              name: "HTML",
              link: "/search?technology=html",
              childrens: []
            },
            {
              name: "CSS",
              link: "/search?technology=css",
              childrens: []
            },
          ]
        },
        {
          name: "Việc làm IT theo thành phố",
          link: "/search",
          childrens: [
            {
              name: "Hà Nội",
              link: "/search?city=Hà Nội",
              childrens: []
            },
            {
              name: "Hồ Chí Minh",
              link: "/search?city=Hồ Chí Minh",
              childrens: []
            },
          ]
        },
      ]
    },
    {
      name: "Top Công Ty IT",
      link: "/company/list",
      childrens: topCompanyNameList.map((companyName) => ({
        name: companyName,
        link: `/search?company=${encodeURIComponent(companyName)}`,
        childrens: []
      }))
    },
    {
      name: "Nhà Tuyển Dụng",
      link: "/company/login",
      isLogin: false,
      childrens: [
        {
          name: "Đăng nhập",
          link: "/company/login",
          childrens: []
        },
        {
          name: "Đăng ký",
          link: "/company/register",
          childrens: []
        },
      ]
    },
  ]
  return (
    <>
      <nav className={"lg:block " + (show_menu ? "fixed top-0 left-0 w-[320px] h-full bg-[#000065] z-999" : "hidden")}>

        {/* Thẻ Menu cấp 1 */}
        <ul className="flex gap-x-[30px] lg:flex-row flex-col lg:p-0 p-[10px]">
          {menuList.map((menu1: any, index1: number) => (
            // Thẻ li cấp 1
            <li
              key={index1}
              className={
                "lg:w-auto w-full lg:justify-start justify-between p-[10px]  items-center gap-x-[8px] relative group/sub-1 flex-wrap " +
                (menu1.isLogin === undefined || menu1.isLogin === isLogin ? "inline-flex" : "hidden")
              }
            >
              <Link href={menu1.link} className="font-[600] text-[16px] text-white">
                {menu1.name}
              </Link>
              {/* Thẻ li này có position là relative nên sẽ là mốc tọa độ tham chiếu cho thẻ có position absolute dưới đây */}
              {menu1.childrens.length > 0 && <>
                <FaAngleDown className="text-[16px] text-white" />
                {/* Thẻ ul cấp 2 */}
                <ul className="bg-[#000065] lg:absolute relative lg:top-full top-0 left-0 w-[280px] hidden group-hover/sub-1:block">
                  {/* Với màn lg (992px) thẻ ul cấp 2 absolute này sẽ tìm cha gần nhất có relative là thẻ li cấp 1 ở trên => ul nằm ngay dưới li với top-full và left-0 */}

                  {menu1.childrens.map((menu2: any, index2: number) => (
                    // Thẻ li cấp 2
                    <li key={index2} className="hover:bg-[#000096] lg:relative px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
                      <Link href={menu2.link} className="font-[600] text-[16px] text-white">
                        {menu2.name}
                      </Link>

                      {menu2.childrens.length > 0 && <>
                        <FaAngleRight className="text-[16px] text-white" />
                        {/* Thẻ ul cấp 3 */}
                        <ul className="bg-red-700 lg:absolute relative top-0 lg:left-full left-0 lg:w-[280px] w-full hidden group-hover/sub-2:block">
                          {menu2.childrens.map((menu3: any, index3: number) => (
                            // Thẻ li cấp 3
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
