import Link from "next/link";
import { FaUserTie } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Suspense } from "react";
import { Section1 } from "@/app/components/section/Section1";
import { Pagination } from "@/app/components/pagination/Pagination";
import { Section2 } from "./Section2";
export default function Home() {
  return (
    <>
      {/* Section 1 */}
      <Suspense fallback={null}>
        <Section1 />
      </Suspense>
      {/* End Section 1 */}

      {/* Section 2 */}
      <Section2 />
      {/* End Section 2 */}

    </>
  );
}
