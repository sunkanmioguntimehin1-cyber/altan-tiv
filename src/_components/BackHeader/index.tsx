"use client"
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const BackHeader = ({ title = "Back" }) => {
  const router = useRouter();
  return (
    <div className="bg-white border-b border-gray-200 py-2.5 px-4 sm:px-6 lg:px-8 relative">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <button
          onClick={()=>router.back()}
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">{title}</span>
        </button>
      </div>
    </div>
  );
};

export default BackHeader;
