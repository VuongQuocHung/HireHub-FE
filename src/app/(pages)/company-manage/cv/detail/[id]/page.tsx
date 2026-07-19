import { Metadata } from "next"
import { CVDetail } from "./CVDetail"

export const metadata: Metadata = {
  title: "Chi tiết CV",
  description: "Mô tả trang chi tiết CV...",
}

export default async function Page({ params }: any) {
  const { id } = await params;
  return (
    <>
      <div className="py-[60px]">
        <div className="container">
          <CVDetail id={id} />
        </div>
      </div>
    </>
  )
}
