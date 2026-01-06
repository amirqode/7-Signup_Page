import { MdCheck } from "react-icons/md";

const SignupInputs = () => {
  const inputsData = [
    {
      id: "email",
      label: "ایمیل",
      type: "text",
      placeholder: "example@email.com",
    },
    {
      id: "password",
      label: "رمز عبور",
      type: "password",
      placeholder: "رمز عبور خود را وارد کنید",
    },
    {
      id: "repeat-password",
      label: "تکرار رمز عبور",
      type: "password",
      placeholder: "رمز عبور را دوباره وارد کنید",
    },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      
      {/* Inputs */}
      {inputsData.map((input) => (
        <div key={input.id} className="flex flex-col gap-1">
          <label htmlFor={input.id} className="text-lg font-bold">
            {input.label}
          </label>
          <input
            type={input.type}
            id={input.id}
            placeholder={input.placeholder}
            className="w-full py-3 px-4 border-2 border-black/10 outline-0 rounded-2xl focus:border-black/80 focus:ring-1 focus:ring-black/20 transition-all duration-300"
          />
        </div>
      ))}

      {/* Terms & conditions */}
      <label className="flex cursor-pointer gap-2 select-none mt-2">
        <div className="relative">
          <input
            type="checkbox"
            className="peer w-5 h-5 appearance-none border-2 border-black/30 rounded-md checked:bg-black transition-colors duration-200"
          />
          <MdCheck
            className="absolute top-0 left-0 w-5 h-5 p-0.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
          />
        </div>

        <span className="text-sm text-black/80">
          من{" "}
          <span className="font-bold underline cursor-pointer">
            قوانین و شرایط مبلینو
          </span>{" "}
          را خوانده‌ام و با آن موافقم
        </span>
      </label>
    </div>
  );
};

export default SignupInputs;
