// "use client";
// import React from "react";
// import altlogo from "@/assets/images/altlogo.png";
// import Image from "next/image";

// type LogoProps = {
//   height?: number;
// };

// /**
//  * Small reusable logo component. Expects the logo image to be placed at
//  * public/favkar-logo.png. If the file is missing, alt text will be shown.
//  */
// export default function Logo({ height = 28 }: LogoProps) {
//   return (
//     <div className=" w-[199] h-10">
//       <Image
//         src={altlogo}
//         alt="image"
//         width={100}
//         height={100}
//         className="object-cover h-full w-full "
//       />
//     </div>
//   );
// }


"use client";
import React from "react";
import altlogo from "@/assets/images/altlogo.png";
import Image from "next/image";

type LogoProps = {
  height?: number; // sent from the header, e.g. 30
};

export default function Logo({ height = 28 }: LogoProps) {
  return (
    <div className={`flex items-center`}>
      <Image
        src={altlogo}
        alt="Logo"
        height={height}
        width={height * 4} // auto width based on height for good ratio
        className="object-contain w-auto h-auto max-h-12 sm:max-h-10"
      />
    </div>
  );
}
