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
function SignIn() {
  const { handelNotification } = useContext(
    NotificationContext,
  ) as NotificationContextApiProps;

  const useEffectRef = useRef(false);

  const navigate = useNavigate();
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(true);
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    employeeCode: string;
    password: string;
  }>({ name: "", email: "", employeeCode: "", password: "" });

  const handelOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };



  /* It Is An Debounce function that will call the api to the "/login" endpoint */
  const handelFormSubmitWithDebounce = useDebounce(async () => {
    const endpointObject: endpointObject[] = [
      {
        endPoint: "app/v1/login",
        protected: false,
        method: "POST",
        data: formData,
      },
    ];

    const response = await multipleApiCalling(endpointObject);
    const res = response[0];
    setLoading(false);
    if (res?.success) {
      storeDataInLocalStorage("AuthToken", res?.data?.authToken);
      handelNotification(res, "top-right");
      setTimeout(() => {
        handelNotification(
          { message: "Redirecting To Dashboard", success: true },
          "top-right",
        );
      }, 500);
      setTimeout(() => {
        navigate("/");
      }, 1100);
    }
  }, 200);
  

  /* It Is An Function That Will Handel The Form Submit But Before That We Will Check That email and the password is verified successfully */
  const handelFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(formData.email) || formData?.password?.trim() == "") {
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
      const response = await multipleApiCalling([
        {
          endPoint: "app/v1/verify",
          method: "GET",
          protected: true,
        },
      ]);
      setIsVerifying(false);
      if (response[0]?.success) {
        navigate("/");
      }
    } else {
      setIsVerifying(false);
      return;
    }
  }, 200);



  /* this is an useEffect that is running the verify user endpoint and to run this function for only one time we are using the userEffectRef so that it run for the one time coz the useEffect fun for the twice in the development */
  useEffect(() => {
    if (useEffectRef.current) return;
    useEffectRef.current = true;

    verifyUser();
  }, [verifyUser]);

  if (isVerifying) {
    return (
      <div className="w-screen h-screen fixed top-0 left-0 z-100 bg-white">
        <div className="w-full h-full flex flex-col items-center justify-center">
          <div className="flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
          </div>
        </div>
      </div>
    );
  } else {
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
          <div className="max-w-lg bg-(--main-primary-color) p-5 md:p-10 rounded-2xl w-full overflow-hidden">
            <div className="w-full h-full flex flex-col gap-7 lg:gap-8">
              <div className="flex w-full flex-col items-center justify-center gap-3">
                <h1 className="font-poppins font-semibold text-xl md:text-2xl lg:text-3xl text-(--primary-text-color) text-center">
                  Login to Account
                </h1>
                <p className="font-poppins font-medium text-sm md:text-base text-(--secondary-text-color) text-center">
                  Please enter your email and password to continue
                </p>
              </div>
              <form
                className="w-full  grow flex flex-col gap-6 lg:gap-8"
                onSubmit={handelFormSubmit}
              >


                <div className="w-full">
                  <Input
                    name="email"
                    className="border border-(--primary-text-color) rounded-lg"
                    type="text"
                    label="Email address"
                    placeHolder="example@gmail.com"
                    showError={showError}
                    onChange={handelOnChange}
                    value={formData.email}
                    disabled={loading}
                    errorMessage={
                      showError
                        ? !isValidEmail(formData.email)
                          ? "pls add an valid email"
                          : ""
                        : ""
                    }
                  />
                </div>

                <div className="w-full">
                  <div className="w-full">
                    <Input
                      name="password"
                      className="border border-(--primary-text-color) rounded-lg"
                      type="text"
                      label="Password"
                      placeHolder="Enter Your Password"
                      showError={showError}
                      onChange={handelOnChange}
                      disabled={loading}
                      value={formData.password}
                      errorMessage={
                        showError
                          ? formData.password == ""
                            ? "this field is required"
                            : ""
                          : ""
                      }
                    />
                  </div>
                  <Link
                    to={"/auth/forgot-password"}
                    className="font-poppins text-black text-xs md:text-sm w-full text-end block pt-2 hover:text-(--auth-pages-bg) hover:underline transition-all"
                  >
                    Forgot Password
                  </Link>
                </div>

                <div className="w-full">
                  <Button
                    type="submit"
                    className="w-full bg-(--auth-pages-bg) rounded-lg text-white px-5 py-2.5 font-bold cursor-pointer text-sm md:text-base xl:text-xl"
                    disabled={loading}
                  >
                    {loading ? "Signing In...." : "Sign In"}
                  </Button>
                  <div className="flex items-center justify-center gap-2 pt-5 lg:pt-10">
                    <span className="font-poppins text-sm lg:text-base text-(--secondary-text-color) font-medium">
                      Don't Have Account
                    </span>
                    <Link
                      to={"/auth/sign-up"}
                      className="font-poppins text-sm lg:text-base text-(--auth-pages-bg) font-medium hover:underline"
                    >
                      Sign Up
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
}

export default SignIn;
