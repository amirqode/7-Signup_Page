import { MdChair } from "react-icons/md";

import googleSvg from "./assets/google.svg";
import img from "./assets/img.jpg";
import SignupInputs from "./SignupInputs";

const LoginPage = () => {
  return (
    <main className="size-full grid grid-cols-1 font-primaryFont lg:grid-cols-2 min-h-dvh lg:min-h-screen lg:max-w-400 lg:mx-auto">
      
      {/* Inputs column */}
      <form className="size-full order-2 flex justify-center items-center lg:order-2 lg:px-24">
        <div className="w-[80%] mx-auto flex flex-col justify-center gap-6 md:w-[70%] lg:w-full">
          
          {/* Logo */}
          <div className="flex justify-center items-center gap-1 font-bold lg:justify-end">
            <h1 className="text-3xl">مبلــینو</h1>
            <MdChair size={36} />
          </div>

          {/* Form content */}
          <div className="flex flex-col items-center gap-6 dir-r">
            <div className="flex flex-col items-center gap-3 text-center">
              <h2 className="text-2xl font-bold">
                حساب کاربری خود را ایجاد کنید
              </h2>
              <p>
                همین حالا عضو شو و اولین خریدت رو با ۳۰٪ تخفیف تجربه کن.
              </p>
            </div>

            {/* Google login */}
            <button
              type="button"
              className="w-full py-2 flex justify-center items-center gap-1 border-2 border-black/10 rounded-4xl font-bold cursor-pointer"
            >
              <img src={googleSvg} alt="google svg" className="size-8" />
              <span>ورود با گوگل</span>
            </button>

            <div className="w-full border-t-2 border-black/10 border-dashed" />

            {/* Inputs */}
            <SignupInputs />

            {/* Submit */}
            <div className="w-full flex flex-col">
              <button
                type="submit"
                className="bg-black text-white text-lg py-3 rounded-4xl font-bold cursor-pointer hover:scale-105 transition-transform duration-300"
              >
                ایجاد حساب
              </button>

              <p className="text-sm text-black/80 mt-4 text-center">
                قبلاً حساب کاربری ساخته‌اید؟
                <a
                  href="#"
                  className="font-bold underline mr-1 cursor-pointer"
                >
                  وارد شوید
                </a>
              </p>
            </div>
          </div>
        </div>
      </form>

      {/* Image column */}
      <div className="relative hidden order-1 lg:h-screen lg:block p-4">
        
        {/* SVG clip-path definition */}
        <svg width="0" height="0" className="absolute">
          <defs>
            <clipPath id="myClip" clipPathUnits="objectBoundingBox">
              <path
                d={`
                  M0 0
                  H0.95
                  Q1 0 1 0
                  L0.90 0.94
                  Q0.88 1.05, 0.55 1
                  H0.0
                  Q0 1 0 0.95
                  V0.05
                  Q0 0 0 0
                  Z
                `}
              />
            </clipPath>
          </defs>
        </svg>

        {/* Image */}
        <div
          className="size-full overflow-hidden rounded-[3rem]"
          style={{ clipPath: "url(#myClip)" }}
        >
          <img src={img} className="w-full h-full object-cover" />
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
