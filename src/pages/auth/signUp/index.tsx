import React, { useContext, useState } from "react";
import AuthBgVector from "../../../assets/images/svg/Shape.svg";
import Input from "../../../components/common/Input";
import {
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
function SignUp() {
  /*
We will have the contextApi that we will use for sending the notification when there is an success or the error
*/

  const { handelNotification } = useContext(
    NotificationContext,
  ) as NotificationContextApiProps;

  const navigate = useNavigate();
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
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
      formData.employeeCode.trim() == "" ||
      formData?.password?.trim() == ""
    ) {
      setShowError(true);
      return;
    } else {
      setLoading(true);
      handelFormSubmitWithDebounce();
    }
  };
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
          <div className="w-full h-full flex flex-col gap-5 lg:gap-8">
            <div className="flex w-full flex-col items-center justify-center gap-3">
              <h1 className="font-poppins font-semibold text-xl md:text-2xl lg:text-3xl text-(--primary-text-color) text-center">
                Create an Account
              </h1>
              <p className="font-poppins font-medium text-sm md:text-base text-(--secondary-text-color) text-center">
                Create a account to continue
              </p>
            </div>
            <form
              className="w-full grow flex flex-col gap-5 lg:gap-8"
              onSubmit={handelFormSubmit}
            >

              <div className="w-full">
                <Input
                  name="name"
                  className="border border-(--primary-text-color) rounded-lg"
                  type="text"
                  label="Full Name"
                  placeHolder="Enter Your Name"
                  showError={showError}
                  onChange={handelOnChange}
                  value={formData.name}
                  disabled={loading}
                  errorMessage={
                    showError
                      ? formData.name.trim() == ""
                        ? "pls add an valid email"
                        : ""
                      : ""
                  }
                />
              </div>
              <div className="w-full">
                <Input
                  name="email"
                  className="border border-(--primary-text-color) rounded-lg"
                  type="text"
                  label="Email address:"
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
                <Input
                  name="employeeCode"
                  className="border border-(--primary-text-color) rounded-lg"
                  type="text"
                  label="Employee Code"
                  placeHolder="Emp-Code"
                  showError={showError}
                  onChange={handelOnChange}
                  disabled={loading}
                  value={formData.employeeCode}
                  errorMessage={
                    showError
                      ? formData.employeeCode == ""
                        ? "this field is required"
                        : ""
                      : ""
                  }
                />
              </div>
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

              <div className="w-full">
                <Button
                  type="submit"
                  className="w-full bg-(--auth-pages-bg) rounded-lg text-white px-5 py-2.5 font-bold cursor-pointer text-sm md:text-base xl:text-xl"
                  disabled={loading}
                >
                  {loading ? "Signing Up...." : "Sign Up"}
                </Button>
                <div className="flex items-center justify-center gap-2 pt-5 lg:pt-10">
                  <span className="font-poppins text-sm lg:text-base text-(--secondary-text-color) font-medium">
                    Already Have Account
                  </span>
                  <Link
                    to={"/auth/sign-in"}
                    className="font-poppins text-sm lg:text-base text-(--auth-pages-bg) font-medium hover:underline"
                  >
                    Sign In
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
