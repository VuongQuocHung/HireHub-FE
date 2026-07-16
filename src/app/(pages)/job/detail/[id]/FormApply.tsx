/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import JustValidate from "just-validate";
import { useEffect } from "react";
import { Toaster, toast } from 'sonner';


export const FormApplyPage = (props: any) => {
  const {id} = props;

  useEffect(() => {
    const validation = new JustValidate('#applyForm');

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
      .addField('#phoneNumber', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập số điện thoại của bạn!',
        },
        {
          rule: 'customRegexp',
          value: /(84|0[3|5|7|8|9])+([0-9]{8})\b/g,
          errorMessage: 'Số điện thoại không đúng định dạng!'
        },
      ])
      .addField('#fileCV', [
        {
          rule: 'minFilesCount',
          value: 1,
          errorMessage: 'Vui lòng chọn file!',
        },
        {
          rule: 'files',
          value: {
            files: {
              maxSize: 5 * 1024 * 1024, // 5MB
            },
          },
          errorMessage: 'File phải nhỏ hơn 5MB!',
        },
      ])
      .onSuccess((event: any) => {
        const fullName = event.target.fullName.value;
        const email = event.target.email.value;
        const phoneNumber = event.target.phoneNumber.value;
        const fileCV = event.target.fileCV.files[0];

        const formData = new FormData();
        formData.append('jobId', id);
        formData.append('fullName', fullName);
        formData.append('email', email);
        formData.append('phoneNumber', phoneNumber);
        formData.append('fileCV', fileCV);

        fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/apply`, {
          method: 'POST',
          body: formData
        })
        .then(res => res.json())
        .then(data => {
          if(data.code == 'success') {
            toast.success(data.message);
            event.target.reset(); // reset form
          } else {
            toast.error(data.message);
          }
        })
        .catch(error => {
          console.error('Error:', error);
        });
      })
  }, [])
  return (
    <>
    <form action="">
      <div className="mb-[15px]">
        <label htmlFor="fullName" className="block font-[500] text-[14px] text-black mb-[5px]">
          Họ tên *
        </label>
        <input type="text" name="fullName" id="fullName" className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-20px] font-[500] text-[14px] text-black" />
      </div>

      <div className="mb-[15px]">
        <label htmlFor="email" className=" block font-[500] text-[14px] text-black mb-[5px]">
          Email *
        </label>
        <input type="email" name="email" id="email" className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-20px] font-[500] text-[14px] text-black" />
      </div>

      <div className="mb-[15px]">
        <label htmlFor="phoneNumber" className=" block font-[500] text-[14px] text-black mb-[5px]">
          Số điện thoại *
        </label>
        <input type="text" name="phoneNumber" id="phoneNumber" className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-20px] font-[500] text-[14px] text-black" />
      </div>

      <div className="mb-[15px]">
        <label htmlFor="fileCV" className="block font-[500] text-[14px] text-black mb-[5px]">
          File CV dạng PDF *
        </label>
        <input type="file" name="fileCV" id="fileCV" accept="application/pdf" className="" />
      </div>
      <button className="w-[100%] h-[48px] rounded-[4px] bg-[#0088FF] font-[700] text-[16px] text-white">
        Gửi CV ứng tuyển
      </button>
    </form>
    </>
  )
}