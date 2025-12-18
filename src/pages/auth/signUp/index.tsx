import React, { useContext, useEffect, useRef, useState } from "react";
import AuthBgVector from "../../../assets/images/svg/Shape.svg";
import Input from "../../../components/common/Input";
import {
  getDataFromLocalStorage,
  getDataFromSessionStorage,
  isValidEmail,
  storeDataInLocalStorage,
} from "../../../utils/helper/HelperFunctions";
import {
  multipleApiCalling,
  type endpointObject,
} from "../../../utils/helper/api/multipleApi";
import { Link, useNavigate } from "react-router";
import { useDebounce } from "../../../hooks/useDebounce";
import Button from "../../../components/common/Button";
import {
  NotificationContext,
  type NotificationContextApiProps,
} from "../../../context/notification/NotificationContextApi";
import { FaCheck } from "react-icons/fa";
function SignUp() {
  /*
We will have the contextApi that we will use for sending the notification when there is an success or the error
*/

  const { handelNotification } = useContext(
    NotificationContext,
  ) as NotificationContextApiProps;

  const useEffectRef = useRef(false);

  const navigate = useNavigate();
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false)
  const [formData, setFormData] = useState<{
    name: string;
    email: string;

    password: string;
  }>({ name: "", email: "", password: "" });

  const handelOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handelFormSubmitWithDebounce = useDebounce(async () => {
    const endpointObject: endpointObject[] = [
      {
        endPoint: "app/v1/register",
        protected: false,
        method: "POST",
        data: formData,
      },
    ];

    const response = await multipleApiCalling(endpointObject);
    const res = response[0];

    setLoading(false);
    handelNotification(res, "top-right");
    if (res?.success) {
      storeDataInLocalStorage("AuthToken", res?.data?.authToken);
      setTimeout(() => {
        setLoading(false);
        navigate("/");
      }, 500);
    }
  }, 200);

  const handelFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !isValidEmail(formData.email) ||

      formData?.password?.trim() == ""
    ) {
      setShowError(true);
      return;
    } else {
      setLoading(true);
      handelFormSubmitWithDebounce();
    }
  };


  /* We Are Verifying The User And If The User Is Verified Successfully Then We Will Redirect The User Back To The Dashboard */
  const verifyUser = useDebounce(async () => {
    const isAuthenticated =
      getDataFromLocalStorage("AuthToken") ||
      getDataFromSessionStorage("AuthToken");

    if (isAuthenticated) {

      navigate("/");
    }
  }, 50);

  /* this is an useEffect that is running the verify user endpoint and to run this function for only one time we are using the userEffectRef so that it run for the one time coz the useEffect fun for the twice in the development */
  useEffect(() => {
    if (useEffectRef.current) return;
    useEffectRef.current = true;

    verifyUser();
  }, [verifyUser]);
  return (
    <div className="bg-(--auth-pages-bg) w-screen h-screen top-0 left-0 relative">
      <div className="absolute w-full h-full top-0 left-0 z-10">
        <img
          src={AuthBgVector}
          alt="Auth Bg Vector"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full h-full absolute z-50 flex flex-col items-center justify-center top-0 left-0 p-4">
        <div className="max-w-157.5 bg-(--main-primary-color) p-6 py-10 md:p-8 lg:p-10 px-14 rounded-2xl w-full overflow-auto hide-scrollbar">
          <div className="w-full h-full flex flex-col gap-7 lg:gap-7">
            <div className="flex w-full flex-col items-center justify-center gap-3">
              <h1 className="font-nunito-sans font-bold text-xl md:text-2xl lg:text-[32px] text-(--primary-text-color) text-center">
                Create an Account
              </h1>
              <p className="font-nunito-sans font-medium text-sm md:text-base text-(--primary-text-color) text-center">
                Create a account to continue
              </p>
            </div>
            <form
              className="w-full  grow flex flex-col gap-6 lg:gap-7"
              onSubmit={handelFormSubmit}
            >
             
              <div className="w-full">
                <Input
                  name="email"
                  className=""
                  type="text"
                  label="Email address"
                  placeHolder="example@gmail.com"
                  showError={showError}
                  onChange={handelOnChange}
                  value={formData.email}
                  disabled={loading}
                  errorMessage={
                    showError
                      ? formData.email?.trim() == "" ? 'This is a required field.' : !isValidEmail(formData.email)
                        ? "pls add an valid email"
                        : ""
                      : ""
                  }
                />
              </div>
              <div className="w-full">
                <Input
                  name="name"
                  className=""
                  type="text"
                  label="Username"
                  placeHolder="Username"
                  showError={showError}
                  onChange={handelOnChange}
                  value={formData.name}
                  disabled={loading}
                  errorMessage={
                    showError
                      ? formData.name.trim() == ""
                        ? "This is a required field."
                        : ""
                      : ""
                  } 
                />
              </div>
              <div className="w-full">
                <div className="w-full">
                  <Input
                    name="password"
                    className=""
                    type="password"
                    viewPasswordBtn
                    label="Password"
                    placeHolder="Enter Your Password"
                    showError={showError}
                    onChange={handelOnChange}
                    disabled={loading}
                    value={formData.password}
                    errorMessage={
                      showError
                        ? formData.password == ""
                          ? "This is a required field."
                          : ""
                        : ""
                    }
                  />
                </div>
                <div className="pt-5 w-full flex items-center justify-between">
                  <Button type="button" className="text-(--secondary-text-color)" onClick={() => setRememberMe(!rememberMe)}>
                    <span className="flex w-fit items-center justify-start gap-3">
                      <span className="w-5 h-5 block border border-[#A3A3A3] rounded-md relative">
                        {rememberMe && <FaCheck className="text-(--secondary-text-color) absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5" />}

                      </span>
                      <span className="font-nunito-sans text-(--secondary-text-color)text-sm lg:text-base">I accept terms and conditions</span>
                    </span>
                  </Button>

                </div>
              </div>

              <div className="w-full max-w-105 mx-auto pt-2 md:pt-4 lg:pt-6 pb-5">
                <Button
                  type="submit"
                  className="w-full bg-(--auth-pages-bg) rounded-lg text-white px-5 py-2.5 font-bold cursor-pointer text-sm md:text-base xl:text-xl"
                  disabled={loading}
                >
                  {loading ? "Signing Up...." : "Sign Up"}
                </Button>
                <div className="flex items-center justify-center gap-2 pt-6">
                  <span className="font-nunito-sans text-sm lg:text-base text-(--secondary-text-color) font-semibold">
                    Already have an account?   
                  </span>
                  <Link
                    to={"/auth/sign-in"}
                    className="font-nunito-sans text-sm lg:text-base text-blue-500 font-bold underline hover:text-blue-700"
                  >
                    Login
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
