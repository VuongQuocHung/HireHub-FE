"use client";
import { useAuth } from "@/hooks/useAuth";
import JustValidate from "just-validate";
import { useEffect } from "react";
import { Toaster, toast } from 'sonner';

export const FormProfile = () => {
  const { infoUser } = useAuth();

  useEffect(() => {
    if(infoUser) {
      const validation = new JustValidate('#profileForm');
      validation
        .addField('#fullName', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập họ tên!'
          },
          {
            rule: 'minLength',
            value: 5,
            errorMessage: 'Họ tên phải có ít nhất 5 ký tự!',
          },
          {
            rule: 'maxLength',
            value: 50,
            errorMessage: 'Họ tên không được vượt quá 50 ký tự!',
          },
        ])
        .addField('#email', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập email của bạn!',
          },
          {
            rule: 'email',
            errorMessage: 'Email không đúng định dạng!',
          },
        ])
        .onSuccess((event: any) => {
          const fullName = event.target.fullName.value;
          const email = event.target.email.value;
          const phone = event.target.phone.value;

          const dataRegister = {
            fullName: fullName,
            email: email,
            phone: phone
          };

          fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/profile`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(dataRegister),
            credentials: "include", // Gửi cookie cùng với yêu cầu
          })
            .then(res => res.json())
            .then(data => {
              if(data.code == "error") {
                toast.error(data.message);
              }

              if(data.code == "success") {
                toast.success(data.message);
              }
            })
        });
    }
  }, [infoUser]);

  return (
    <>
      <Toaster position="top-right" expand={true} richColors closeButton />
      {infoUser && (
        <>
          <form action="" id="profileForm" className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="block font-[500] text-[14px] text-black mb-[5px]">
                Họ tên *
              </label>
              <input 
                type="text" 
                name="fullName" 
                id="fullName" 
                className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                defaultValue={infoUser.fullName}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="avatar" className="block font-[500] text-[14px] text-black mb-[5px]">
                Avatar
              </label>
              <input 
                type="file" 
                name="avatar" 
                id="avatar" 
                accept="image/*" 
                className=""
              />
            </div>
            <div className="">
              <label htmlFor="email" className="block font-[500] text-[14px] text-black mb-[5px]">
                Email *
              </label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                defaultValue={infoUser.email}
              />
            </div>
            <div className="">
              <label htmlFor="phone" className="block font-[500] text-[14px] text-black mb-[5px]">
                Số điện thoại
              </label>
              <input 
                type="text" 
                name="phone" 
                id="phone" 
                className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                defaultValue={infoUser.phone}
              />
            </div>
            <div className="sm:col-span-2">
              <button className="bg-[#0088FF] rounded-[4px] h-[48px] px-[20px] font-[700] text-[16px] text-white">
                Cập nhật
              </button>
            </div>
          </form>
        </>
      )}
    </>
  )
}