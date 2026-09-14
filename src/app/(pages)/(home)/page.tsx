import type { Metadata } from "next";
import { Suspense } from "react";
import { Section1 } from "@/app/components/section/Section1";
import { Section2 } from "./Section2";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Việc làm IT dành cho Developer",
  description:
    "Tìm việc làm IT mới nhất, khám phá các nhà tuyển dụng công nghệ và ứng tuyển trực tuyến tại ITJobs.",
  alternates: {
    canonical: "/",
  },
};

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
