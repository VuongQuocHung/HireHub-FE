"use client";
import { useAuth } from "@/hooks/useAuth";
import JustValidate from "just-validate";
import { useEffect, useEffectEvent, useState } from "react";
import { Toaster, toast } from 'sonner';
import { FilePond, registerPlugin } from 'react-filepond';
import { useRef } from "react";
import { EditorMCE } from "@/app/components/editor/EditorMCE";
import 'filepond/dist/filepond.min.css';

import FilePondPluginImagePreview from 'filepond-plugin-image-preview';

// Import the plugin styles
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';

// Register the plugin
registerPlugin(FilePondPluginImagePreview);

export const FormProfile = () => {
  const [logos, setLogos] = useState<any>([]);
  const { infoCompany } = useAuth();
  const [isValid, setIsValid] = useState<boolean>(false); // kiểm tra 2 trường kia đã hợp lệ chưa
  const [cityList, setCityList] = useState<any[]>([]);
  const editorRef = useRef(null);
  useEffect(() => {
    if (infoCompany) {
      if (infoCompany.logo) {
        setLogos([
          {
            source: infoCompany.logo
          }
        ]);
      }
      const validation = new JustValidate('#profileForm');
      validation
        .addField('#companyName', [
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
        .onFail(() => {
          setIsValid(false);
        })
        .onSuccess((event: any) => {
          setIsValid(true);
        });
    }
  }, [infoCompany]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/city/list`)
      .then(res => res.json())
      .then(data => {
        if (data.code == "success") {
          setCityList(data.cityList);
        }
      })
  }, []);

  const handleSubmit = ((event: any) => {
    event.preventDefault(); // tránh bị load lại trang

    if (!isValid) {
      return;
    }
    const companyName = event.target.companyName.value;
    const logo = logos.length > 0 ? logos[0]?.file : null;
    const city = event.target.city.value;
    const address = event.target.address.value;
    const companyModel = event.target.companyModel.value;
    const companyEmployees = event.target.companyEmployees.value;
    const workingTime = event.target.workingTime.value;
    const workOvertime = event.target.workOvertime.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;
    let description = "";
    if (editorRef.current) {
      description = (editorRef.current as any).getContent();
    }

    const formData = new FormData();
    formData.append('companyName', companyName);
    formData.append('logo', logo);
    formData.append('city', city);
    formData.append('address', address);
    formData.append('companyModel', companyModel);
    formData.append('companyEmployees', companyEmployees);
    formData.append('workingTime', workingTime);
    formData.append('workOvertime', workOvertime);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('description', description);

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/profile`, {
      method: "PATCH",
      body: formData,
      credentials: "include", // Gửi cookie cùng với yêu cầu
    })
      .then(res => res.json())
      .then(data => {
        if (data.code == "error") {
          toast.error(data.message);
        }

        if (data.code == "success") {
          toast.success(data.message);
        }
      })
  })

  return (
    <>
      <Toaster position="top-right" expand={true} richColors closeButton />
      {
        infoCompany && (
          <>
            <form onSubmit={handleSubmit} id="profileForm" className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]">
              <div className="sm:col-span-2">
                <label htmlFor="companyName" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Tên công ty *
                </label>
                <input
                  type="text"
                  name="companyName"
                  id="companyName"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany?.companyName}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="logo" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Logo
                </label>
                <FilePond
                  name="logo"
                  allowMultiple={false}
                  allowRemove={true}
                  labelIdle="+"
                  onupdatefiles={setLogos}
                  files={logos}
                />
              </div>
              <div className="">
                <label htmlFor="city" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Thành phố
                </label>
                <select
                  name="city"
                  id="city"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.city}
                >
                  <option value="">--Chọn tỉnh/thành--</option>
                  {cityList.map((city) => (
                    <option key={city._id} value={city._id}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="">
                <label htmlFor="address" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Địa chỉ
                </label>
                <input
                  type="text"
                  name="address"
                  id="address"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.address}
                />
              </div>
              <div className="">
                <label htmlFor="companyModel" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Mô hình công ty
                </label>
                <input
                  type="text"
                  name="companyModel"
                  id="companyModel"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.companyModel}
                />
              </div>
              <div className="">
                <label htmlFor="companyEmployees" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Quy mô công ty
                </label>
                <input
                  type="text"
                  name="companyEmployees"
                  id="companyEmployees"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.companyEmployees}
                />
              </div>
              <div className="">
                <label htmlFor="workingTime" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Thời gian làm việc
                </label>
                <input
                  type="text"
                  name="workingTime"
                  id="workingTime"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.workingTime}
                />
              </div>
              <div className="">
                <label htmlFor="workOvertime" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Làm việc ngoài giờ
                </label>
                <input
                  type="text"
                  name="workOvertime"
                  id="workOvertime"
                  className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.workOvertime}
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
                  defaultValue={infoCompany.email}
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
                  defaultValue={infoCompany.phone}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="description" className="block font-[500] text-[14px] text-black mb-[5px]">
                  Mô tả chi tiết
                </label>
                {/* <textarea
                  name="description"
                  id="description"
                  className="w-[100%] h-[350px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
                  defaultValue={infoCompany.description}
                ></textarea> */}
                <EditorMCE
                  editorRef={editorRef}
                  value={infoCompany.description}
                />
              </div>
              <div className="sm:col-span-2">
                <button className="bg-[#0088FF] rounded-[4px] h-[48px] px-[20px] font-[700] text-[16px] text-white">
                  Cập nhật
                </button>
              </div>
            </form>
          </>
        )
      }
    </>
  )
}
