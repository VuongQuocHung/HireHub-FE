import { positionList, workingFormList } from "@/config/variable";
import { Metadata } from "next";
import Link from "next/link";
import { FaArrowRightLong, FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";
import { FormApplyPage } from "./FormApply";
import { notFound, permanentRedirect } from "next/navigation";
import { getJobDetail } from "@/lib/public-api";
import {
  createEntitySlug,
  createMetaDescription,
  extractEntityId,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id: segment } = await params;
  const jobDetail = await getJobDetail(segment);

  if (!jobDetail) {
    return {
      title: "Không tìm thấy công việc",
      robots: { index: false, follow: false },
    };
  }

  const canonicalSlug = createEntitySlug(jobDetail.title, jobDetail.id);
  const description = createMetaDescription(
    jobDetail.description,
    `Ứng tuyển vị trí ${jobDetail.title} tại ${jobDetail.companyName}.`,
  );

  return {
    title: `${jobDetail.title} tại ${jobDetail.companyName}`,
    description,
    alternates: {
      canonical: `/job/detail/${canonicalSlug}`,
    },
    openGraph: {
      type: "article",
      title: `${jobDetail.title} tại ${jobDetail.companyName}`,
      description,
      url: `/job/detail/${canonicalSlug}`,
      images: jobDetail.images?.filter(Boolean) ?? [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${jobDetail.title} tại ${jobDetail.companyName}`,
      description,
      images: jobDetail.images?.filter(Boolean) ?? [],
    },
  };
}

export default async function JobDetailPage({ params }: PageProps) {
  const { id: segment } = await params;
  const jobDetail = await getJobDetail(segment);

  if (!jobDetail) {
    notFound();
  }

  const id = extractEntityId(segment);
  const canonicalSlug = createEntitySlug(jobDetail.title, jobDetail.id);

  if (segment !== canonicalSlug) {
    permanentRedirect(`/job/detail/${canonicalSlug}`);
  }

  const positionLabel = positionList.find((item) => item.value === jobDetail.position)?.label;
  const workingFormLabel = workingFormList.find((item) => item.value === jobDetail.workingForm)?.label;

  return (
    <>
      <div className="pt-[30px] pb-[60px]">
        <div className="container">
          {/* Wrap */}
          <div className="grid lg:grid-cols-[770fr_395fr] grid-cols-1 gap-[20px]">
            {/* Khối bên trái */}
            <div className="">
              {/* Thông tin công việc */}
              <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
                <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] line-clamp-2 mb-[10px]">
                  {jobDetail.title}
                </h1>
                <div className="font-[400] text-[16px] text-[#121212] mb-[10px]">
                  {jobDetail.companyName}
                </div>
                <div className="font-[700] text-[20px] text-[#0088FF] sm:mb-[20px] mb-[10px]">
                  {jobDetail.salaryMin.toLocaleString("en-US")}$ - {jobDetail.salaryMax.toLocaleString("en-US")}$
                </div>
                <Link href='#applyForm' className="bg-[#0088FF] rounded-[4px] text-white font-[700] text-[16px] flex items-center justify-center h-[48px] mb-[20px]">
                  Ứng tuyển
                </Link>

                <div className="grid grid-cols-3 sm:gap-x-[16px] gap-x-[8px] mb-[20px]">
                  {jobDetail.images.map((image: string, index: number) => (
                    <img key={index}
                      src={image}
                      alt={jobDetail.title}
                      className="aspect-[232/145] object-contain rounded-[4px] border border-[#DEDEDE]"
                    />
                  ))}
                </div>

                <div className="flex justify-start items-center gap-x-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaUserTie className="text-[16px]" /> {positionLabel}
                </div>
                <div className="flex justify-start items-center gap-x-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaBriefcase className="text-[16px]" /> {workingFormLabel}
                </div>
                <div className="flex justify-start items-center gap-x-[8px] font-[400] text-[14px] text-[#121212] mb-[6px]">
                  <FaLocationDot className="text-[16px]" /> {jobDetail.companyAddress}
                </div>

                <div className="bg-white rounded-[8px] mt-[20px] mb-[20px] flex flex-wrap gap-[8px] justify-start">
                  {jobDetail.technologies.map((tech: string, index: number) => (
                    <div key={index} className="rounded-[20px] border border-[#DEDEDE] py-[8px] px-[18px] text-[12px] font-[400] text-[#414042] gap-[12px]">
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
              {/* Hết thông tin công việc */}

              {/* Mô tả chi tiết */}
              <div className="border border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
                <div dangerouslySetInnerHTML={{ __html: jobDetail.description }} />
              </div>
              {/* Hết Mô tả chi tiết */}

              {/* Form ứng tuyển */}
              <div id="applyForm" className="mt-[20px] border border-[#DEDEDE] rounded-[8px] p-[20px]">
                <h2 className="font-[700] text-[20px] text-[#000000] mb-[20px]">
                  Ứng tuyển ngay
                  </h2>
                {/* Form */}
                <FormApplyPage id={id ?? jobDetail.id}/>
              </div>
              {/* Hết Form ứng tuyển */}
            </div>

            {/* Khối bên phải */}
            <div className="">
              {/* Thông tin công ty */}
              <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
                <div className="flex gap-[12px] mb-[20px]">
                  <div className="w-[100px]">
                    <img
                      src={jobDetail.companyLogo}
                      alt={jobDetail.companyName}
                      className="aspect-square object-cover rounded-[4px]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-[700] text-[18px] text-[#121212] mb-[10px]">
                      {jobDetail.companyName}
                    </div>
                    <Link href={`/company/detail/${createEntitySlug(jobDetail.companyName, jobDetail.companyId)}`} className="flex items-center gap-[10px] font-[400] text-[16px] text-[#0088FF]">
                      Xem công ty <FaArrowRightLong className="" />
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col gap-[10px]">
                  <div className="flex flex-wrap justify-between font-[400] text-[16px]">
                    <div className="text-[#A6A6A6]">Mô hình công ty</div>
                    <div className="text-[#121212]">{jobDetail.companyModel}</div>
                  </div>

                  <div className="flex flex-wrap justify-between font-[400] text-[16px]">
                    <div className="text-[#A6A6A6]">Quy mô làm việc</div>
                    <div className="text-[#121212]">{jobDetail.companyEmployees}</div>
                  </div>

                  <div className="flex flex-wrap justify-between font-[400] text-[16px]">
                    <div className="text-[#A6A6A6]">Thời gian làm việc</div>
                    <div className="text-[#121212]">{jobDetail.companyWorkingTime}</div>
                  </div>

                  <div className="flex flex-wrap justify-between font-[400] text-[16px]">
                    <div className="text-[#A6A6A6]">Làm việc ngoài giờ</div>
                    <div className="text-[#121212]">{jobDetail.companyWorkOvertime}</div>
                  </div>
                </div>
              </div>
              {/* Hết Thông tin công ty */}

            </div>
          </div>
        </div>
      </div>
    </>
  )
}
