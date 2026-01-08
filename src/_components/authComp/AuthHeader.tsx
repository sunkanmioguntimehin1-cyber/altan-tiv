import Image from "next/image";
import logo3 from "@/assets/images/logo3.png";

const AuthHeader = () => {
  return (
    <header className="border-b border-gray-200 px-6 py-2">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10  rounded-full flex items-center justify-center">
          <Image
            src={logo3}
            alt="logo3"
            width={100}
            height={100}
            className="object-cover h-full w-full rounded-full "
          />
        </div>
        <span className="text-2xl font-bold text-gray-900">ALTANATIV</span>
      </div>
    </header>
  );
};
export default AuthHeader;

