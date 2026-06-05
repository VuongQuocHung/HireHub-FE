import { useAuth } from "@/hooks/useAuth";
import Link from "next/link"
import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6";
export const HeaderMenu = (props: {
  show_menu: boolean
}) => {
  const { show_menu } = props;
  const { isLogin } = useAuth();
  const menuList = [
    {
      name: "Việc làm IT",
      link: "/search",
      childrens: [
        {
          name: "Việc làm IT theo kỹ năng",
          link: "/search",
          childrens: [
            {
              name: "Reactjs",
              link: "/search?skill=reactjs",
              childrens: []
            },
            {
              name: "Nodejs",
              link: "/search?skill=nodejs",
              childrens: []
            },
            {
              name: "Javascrpit",
              link: "/search?skill=javascript",
              childrens: []
            },
            {
              name: "HTML",
              link: "/search?skill=html",
              childrens: []
            },
            {
              name: "CSS",
              link: "/search?skill=css",
              childrens: []
            },
          ]
        },
        {
          name: "Việc làm IT theo công ty",
          link: "/company/list",
          childrens: [
            {
              name: "Viettel",
              link: "/company/list?name=Viettel",
              childrens: []
            },
            {
              name: "VNPT",
              link: "/company/list?name=VNPT",
              childrens: []
            },
          ]
        },
        {
          name: "Việc làm IT theo thành phố",
          link: "/search",
          childrens: [
            {
              name: "Hanoi",
              link: "/search?city=Hanoi",
              childrens: []
            },
            {
              name: "Ho Chi Minh",
              link: "/search?city=Ho%20Chi%20Minh",
              childrens: []
            },
          ]
        },
      ]
    },
    {
      name: "Top Công Ty IT",
      link: "/company/list",
      childrens: [
        {
          name: "FPT Software",
          link: "/company/list?name=FPT%20Software",
          childrens: []
        },
        {
          name: "Techcombank",
          link: "/company/list?name=Techcombank",
          childrens: []
        },
        {
          name: "MB Bank",
          link: "/company/list?name=MB%20Bank",
          childrens: []
        },
      ]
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
          {menuList.map((menu1, index1) => (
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
                <FaAngleDown className="text-[16px] text-white"/>
                {/* Thẻ ul cấp 2 */}
                <ul className="bg-[#000065] lg:absolute relative lg:top-full top-0 left-0 w-[280px] hidden group-hover/sub-1:block">
                {/* Với màn lg (992px) thẻ ul cấp 2 absolute này sẽ tìm cha gần nhất có relative là thẻ li cấp 1 ở trên => ul nằm ngay dưới li với top-full và left-0 */}

                  {menu1.childrens.map((menu2, index2) => (
                    // Thẻ li cấp 2
                    <li key={index2} className="hover:bg-[#000096] lg:relative px-[16px] py-[12px] flex flex-wrap items-center justify-between group/sub-2">
                      <Link href={menu2.link} className="font-[600] text-[16px] text-white">
                        {menu2.name}
                      </Link>

                      {menu2.childrens.length > 0 && <>
                        <FaAngleRight className="text-[16px] text-white"/>
                        {/* Thẻ ul cấp 3 */}
                        <ul className="bg-red-700 lg:absolute relative top-0 lg:left-full left-0 lg:w-[280px] w-full hidden group-hover/sub-2:block">
                          {menu2.childrens.map((menu3, index3) => (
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

// Dùng onClick thay vì hover
// "use client"; 
// import Link from "next/link";
// import { useState } from "react";
// import { FaAngleDown, FaAngleRight, FaBars } from "react-icons/fa6";
// export const HeaderMenu = (props: { show_menu: boolean }) => {
//   const { show_menu } = props;
  
//   // State để lưu trữ index của menu cấp 1 và cấp 2 đang được mở
//   const [activeMenu1, setActiveMenu1] = useState<number | null>(null);
//   const [activeMenu2, setActiveMenu2] = useState<number | null>(null);

//   const menuList = [
//     {
//       name: "Việc làm IT",
//       link: "#",
//       childrens: [
//         {
//           name: "Việc làm IT theo kỹ năng",
//           link: "#",
//           childrens: [
//             { name: "Reactjs", link: "#", childrens: [] },
//             { name: "Nodejs", link: "#", childrens: [] },
//             { name: "Javascrpit", link: "#", childrens: [] },
//             { name: "HTML", link: "#", childrens: [] },
//             { name: "CSS", link: "#", childrens: [] },
//           ]
//         },
//         {
//           name: "Việc làm IT theo công ty",
//           link: "#",
//           childrens: [
//             { name: "Viettel", link: "#", childrens: [] },
//             { name: "VNPT", link: "#", childrens: [] },
//           ]
//         },
//         {
//           name: "Việc làm IT theo thành phố",
//           link: "#",
//           childrens: [
//             { name: "Hanoi", link: "#", childrens: [] },
//             { name: "Ho Chi Minh", link: "#", childrens: [] },
//           ]
//         },
//       ]
//     },
//     {
//       name: "Top Công Ty IT",
//       link: "#",
//       childrens: [
//         { name: "FPT Software", link: "#", childrens: [] },
//         { name: "Techcombank", link: "#", childrens: [] },
//         { name: "MB Bank", link: "#", childrens: [] },
//       ]
//     },
//     {
//       name: "Nhà Tuyển Dụng",
//       link: "#",
//       childrens: [
//         { name: "Đăng nhập", link: "#", childrens: [] },
//         { name: "Đăng ký", link: "#", childrens: [] },
//       ]
//     },
//   ];

//   // Hàm xử lý click cho Menu cấp 1
//   const toggleMenu1 = (index: number, hasChildren: boolean, e: React.MouseEvent) => {
//     if (hasChildren) {
//       e.preventDefault(); // Ngăn link chuyển hướng nếu có menu con
//       // Nếu click lại vào menu đang mở thì đóng nó, nếu không thì mở menu mới
//       setActiveMenu1(activeMenu1 === index ? null : index);
//       // Đóng luôn các menu cấp 2 nếu có
//       setActiveMenu2(null);
//     }
//   };

//   // Hàm xử lý click cho Menu cấp 2
//   const toggleMenu2 = (index: number, hasChildren: boolean, e: React.MouseEvent) => {
//     if (hasChildren) {
//       e.preventDefault();
//       setActiveMenu2(activeMenu2 === index ? null : index);
//     }
//   };

//   return (
//     <>
//       <nav className={"lg:block " + (show_menu ? "fixed top-0 left-0 w-[320px] h-full bg-[#000065] z-[999]" : "hidden")}>
//         <ul className="flex gap-x-[30px] lg:flex-row flex-col lg:p-0 p-[10px]">
//           {menuList.map((menu1, index1) => (
//             // Thẻ li cấp 1: Bỏ group/sub-1
//             <li key={index1} className="flex flex-wrap lg:justify-start justify-between items-center gap-x-[8px] relative lg:p-0 p-[10px]">
              
//               <Link 
//                 href={menu1.link} 
//                 className="font-[600] text-[16px] text-white flex-1 flex items-center justify-between"
//                 onClick={(e) => toggleMenu1(index1, menu1.childrens.length > 0, e)}
//               >
//                 {menu1.name}
//                 {menu1.childrens.length > 0 && (
//                   <FaAngleDown className="text-[16px] text-white ml-2"/>
//                 )}
//               </Link>

//               {menu1.childrens.length > 0 && (
//                 // Thẻ ul cấp 2: Dùng activeMenu1 để quyết định block/hidden thay vì group-hover
//                 <ul className={`bg-[#000065] lg:absolute relative lg:top-full top-0 left-0 w-[280px] ${activeMenu1 === index1 ? "block" : "hidden"}`}>
                  
//                   {menu1.childrens.map((menu2, index2) => (
//                     // Thẻ li cấp 2: Bỏ group/sub-2
//                     <li key={index2} className="relative hover:bg-[#000096] px-[16px] py-[12px] flex flex-wrap items-center justify-between">
                      
//                       <Link 
//                         href={menu2.link} 
//                         className="font-[600] text-[16px] text-white flex-1 flex items-center justify-between"
//                         onClick={(e) => toggleMenu2(index2, menu2.childrens.length > 0, e)}
//                       >
//                         {menu2.name}
//                         {menu2.childrens.length > 0 && (
//                           <FaAngleRight className="text-[16px] text-white ml-2"/>
//                         )}
//                       </Link>

//                       {menu2.childrens.length > 0 && (
//                         // Thẻ ul cấp 3: Dùng activeMenu2 để quyết định block/hidden
//                         <ul className={`bg-[#000065] lg:absolute relative top-0 lg:left-full left-0 lg:w-[280px] w-full ${activeMenu2 === index2 ? "block" : "hidden"}`}>
//                           {menu2.childrens.map((menu3, index3) => (
//                             <li key={index3} className="hover:bg-[#000096] px-[16px] py-[12px] flex items-center justify-between bg-red-700">
//                               <Link href={menu3.link} className="font-[600] text-[16px] text-white w-full block">
//                                 {menu3.name}
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li> 
//           ))}
//         </ul>
//       </nav>
//     </>
//   );
// };
