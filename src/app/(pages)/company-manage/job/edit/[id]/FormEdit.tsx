"use client";

import { EditorMCE } from "@/app/components/editor/EditorMCE";
import JustValidate from "just-validate";
import { useEffect, useRef, useState } from "react";
import { FilePond, registerPlugin } from 'react-filepond';
import 'filepond/dist/filepond.min.css';
import FilePondPluginImagePreview from 'filepond-plugin-image-preview';
import 'filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css';
registerPlugin(FilePondPluginImagePreview);
import { Toaster, toast } from 'sonner';
import { positionList } from "@/config/variable";

export const FormEdit = (props: {
  id: string
}) => {
  const {id} = props;
  const editorRef = useRef(null);
  const [isValid, setIsValid] = useState<boolean>(true);
  const [images, setImages] = useState<any>([]);
  const [jobDetail, setJobDetail] = useState<any>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/edit/${id}`, {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        const detail = Array.isArray(data.jobDetail) ? data.jobDetail[0] : data.jobDetail;
        setJobDetail(detail)
      })
  }, [id]);

  useEffect(() => {
    if(!jobDetail) return;

    const validation = new JustValidate('#editForm');

    // Hiển thị ảnh mặc định
    if(jobDetail.images && jobDetail.images.length > 0) {
      const listImage = jobDetail.images.map((image: string) => {
        return {
          source: image
        }
      });
      setImages(listImage);
    }


    validation
      .addField('#title', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập tên công việc!'
        },
      ])
      .addField('#salaryMin', [
        {
          rule: 'minNumber',
          value: 0,
          errorMessage: 'Mức lương tối thiểu phải >= 0!',
        },
      ])
      .addField('#salaryMax', [
        {
          rule: 'minNumber',
          value: 0,
          errorMessage: 'Mức lương tối thị phải >= 0!',
        },
      ])
      .onFail(() => {
        setIsValid(false);
      })
      .onSuccess(() => {
        setIsValid(true);
      });
    return () => {
      validation.destroy();
    }
    }, [jobDetail]);


  const handleSubmit = ((event: any) => {
    event.preventDefault(); // tránh bị load lại trang

    if(!isValid) return;

    const title = event.target.title.value;
    const salaryMin = event.target.salaryMin.value;
    const salaryMax = event.target.salaryMax.value;
    const position = event.target.position.value;
    const workingForm = event.target.workingForm.value;
    const technologies = event.target.technologies.value;
    let description = "";
    if (editorRef.current) {
      description = (editorRef.current as any).getContent();
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("salaryMin", salaryMin);
    formData.append("salaryMax", salaryMax);
    formData.append("position", position);
    formData.append("workingForm", workingForm);
    formData.append("technologies", technologies);
    formData.append("description", description);

    for (const image of images) {
      formData.append("images", image.file);
    }


    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/edit/${id}`, {
      method: "PATCH",
      body: formData,
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data.code == "error") {
          toast.error(data.message);
        }

        if (data.code == "success") {
          toast.success(data.message);
          event.target.reset();
          setImages([]);
        }
      })
  })

  if(!jobDetail) {
    return null;
  }

  return (
    <>
      <Toaster position="top-right" expand={true} richColors closeButton />
      <form onSubmit={handleSubmit} id="editForm" className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]">
        <div className="sm:col-span-2">
          <label htmlFor="title" className="block font-[500] text-[14px] text-black mb-[5px]">
            Tên công việc *
          </label>
          <input
            type="text"
            name="title"
            id="title"
            className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
            defaultValue={jobDetail.title}
          />
        </div>
        <div className="">
          <label htmlFor="salaryMin" className="block font-[500] text-[14px] text-black mb-[5px]">
            Mức lương tối thiểu ($)
          </label>
          <input
            type="number"
            name="salaryMin"
            id="salaryMin"
            className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
            defaultValue={jobDetail.salaryMin}
          />
        </div>
        <div className="">
          <label htmlFor="salaryMax" className="block font-[500] text-[14px] text-black mb-[5px]">
            Mức lương tối đa ($)
          </label>
          <input
            type="number"
            name="salaryMax"
            id="salaryMax"
            className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
            defaultValue={jobDetail.salaryMax}
          />
        </div>
        <div className="">
          <label htmlFor="position" className="block font-[500] text-[14px] text-black mb-[5px]">
            Cấp bậc *
          </label>
          <select
            name="position"
            id="position"
            className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
            defaultValue={jobDetail.position}
          >
            {positionList.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </div>
        <div className="">
          <label htmlFor="workingForm" className="block font-[500] text-[14px] text-black mb-[5px]">
            Hình thức làm việc
          </label>
          <select
            name="workingForm"
            id="workingForm"
            className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
            defaultValue={jobDetail.workingForm}
          >
            <option value="office">Tại văn phòng</option>
            <option value="remote">Làm từ xa</option>
            <option value="flexible">Linh hoạt</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="technologies" className="block font-[500] text-[14px] text-black mb-[5px]">
            Các công nghệ
          </label>
          <input
            type="text"
            name="technologies"
            id="technologies"
            className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
            defaultValue={jobDetail.technologies?.join(", ")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="images" className="block font-[500] text-[14px] text-black mb-[5px]">
            Danh sách ảnh *
          </label>
          <FilePond
            name="images"
            allowMultiple={true}
            maxFiles={8}
            allowRemove={true}
            labelIdle="+"
            onupdatefiles={setImages}
            files={images}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="description" className="block font-[500] text-[14px] text-black mb-[5px]">
            Mô tả chi tiết
          </label>
          <EditorMCE editorRef={editorRef} value={jobDetail.description || ""} id="description" />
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
