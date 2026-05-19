import { info } from "console";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [infoUser, setInfoUser] = useState<any>(null);

  const pathName = usePathname();
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/check`, {
      credentials: "include", // Gửi cookie cùng với yêu cầu
    })
      .then((response) => response.json())
      .then((data) => {
        if(data.code == 'error'){
          setIsLogin(false);
        }
        if(data.code == 'success'){
          setIsLogin(true);
          setInfoUser(data.infoUser);
        }
      });
  }, [pathName]) // useEffect sẽ được chạy mỗi khi pathName thay đổi
  return {
    isLogin: isLogin,
    infoUser: infoUser
  }
}