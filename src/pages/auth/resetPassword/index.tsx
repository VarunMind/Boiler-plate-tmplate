import { useNavigate, useSearchParams } from "react-router";
import AuthBgVector from "../../../assets/images/svg/Shape.svg";
import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";
import React, { useContext, useEffect, useState } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import {
  multipleApiCalling,
  type endpointObject,
} from "../../../utils/helper/api/multipleApi";
import {
  NotificationContext,
  type NotificationContextApiProps,
} from "../../../context/notification/NotificationContextApi";
import { isValidEmail } from "../../../utils/helper/HelperFunctions";
function ResetPassword() {
  const { handelNotification } = useContext(
    NotificationContext,
  ) as NotificationContextApiProps;

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const [password, setPassword] = useState<string>("");
  const [reEnterPassword, setReEnterPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showError, setShowError] = useState<boolean>(false);

  const handelFormSubmitWithDebounce = useDebounce(async () => {
    const token = searchParams.get("token");
    const email = searchParams.get("email");
    const endpointObject: endpointObject[] = [
      {
        endPoint: `app/v1/reset-password?token=${token}&email=${email}`,
        protected: false,
        method: "POST",
        data: { password: password },
      },
    ];

    const response = await multipleApiCalling(endpointObject);
    const res = response[0];
    setLoading(false);
    handelNotification(res, "top-right");
    if (res?.success) {
      navigate(res?.data?.redirectUrl);
    }
  }, 200);

  const handelFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      password?.trim() == "" ||
      reEnterPassword?.trim() == "" ||
      password?.trim() !== reEnterPassword?.trim()
    ) {
      setShowError(true);
      return;
    } else {
      setShowError(false);
      handelFormSubmitWithDebounce();
    }
  };

  useEffect(() => {
    const token = searchParams.get("token");
    const email = searchParams.get("email");

    if (!email) {
      navigate("/auth/sign-in");
    } else {
      if (token?.trim() == "" || !isValidEmail(email)) {
        navigate("/auth/sign-in");
      }
    }
  }, [navigate, searchParams]);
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
        <div className="max-w-157.5 bg-(--main-primary-color) p-6 py-10 md:p-10 lg:p-12 xl:p-14 rounded-2xl w-full overflow-hidden">
          <div className="w-full flex flex-col gap-6 lg:gap-8">
            <div className="flex w-full flex-col items-center justify-center gap-3">
              <h1 className="font-nunito-sans font-semibold text-xl md:text-2xl lg:text-3xl text-(--primary-text-color) text-center">
                Reset Password
              </h1>
              <p className="font-nunito-sans font-medium text-sm md:text-base text-(--primary-text-color) text-center">
                Please Enter A New Strong Password That Is Different From The
                Previous One
              </p>
            </div>
            <form
              className="w-full  grow flex flex-col gap-6 lg:gap-8"
              onSubmit={handelFormSubmit}
            >
              <div className="w-full">
                <Input
                  name="password"
                  className=""
                  type="password"
                  label="Enter Password"
                  placeHolder="Enter Your Password"
                  viewPasswordBtn
                  showError={showError}
                  setValue={setPassword}
                  value={password}
                  disabled={loading}
                  errorMessage={
                    showError
                      ? password?.trim() == ""
                        ? "This is a required field."
                        : ""
                      : ""
                  }
                />
              </div>
              <div className="w-full">
                <Input
                  name="re-enter-password"
                  className=""
                  type="password"
                  label="Re Enter Password"
                  placeHolder="Re Enter Password"
                  viewPasswordBtn
                  showError={showError}
                  setValue={setReEnterPassword}
                  value={reEnterPassword}
                  disabled={loading}
                  errorMessage={
                    showError
                      ? reEnterPassword?.trim() == ""
                        ? "This is a required field."
                        : reEnterPassword?.trim() !== password?.trim()
                          ? "the password is not matching"
                          : ""
                      : ""
                  }
                />
              </div>

              <div className="w-full max-w-105 mx-auto pt-2 md:pt-4 lg:pt-6">
                <Button
                  type="submit"
                  className="w-full bg-(--auth-pages-bg) rounded-lg text-white px-5 py-2.5 font-bold cursor-pointer text-sm md:text-base xl:text-xl"
                  disabled={loading}
                >
                  {loading ? "Continue...." : "Continue"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
