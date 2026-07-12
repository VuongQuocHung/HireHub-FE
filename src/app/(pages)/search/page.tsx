import { Section1 } from "@/app/components/section/Section1";
import { Suspense } from "react";
import { SearchResult } from "./SearchResult";

export default function Page(){
  return (
    <>
      {/* Section 1 */}
      <Suspense fallback={null}>
        <Section1 />
      </Suspense>
      {/* End Section 1  */}

      {/* Trang kết quả tìm kiếm */}
      <Suspense fallback={null}>
        <SearchResult />
      </Suspense>
    </>
  )
}
