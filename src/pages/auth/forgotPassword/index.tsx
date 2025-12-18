import { Link, useNavigate } from "react-router";
import AuthBgVector from "../../../assets/images/svg/Shape.svg";
import Button from "../../../components/common/Button";
import Input from "../../../components/common/Input";
import { isValidEmail } from "../../../utils/helper/HelperFunctions";
import React, { useContext, useState } from "react";
import { useDebounce } from "../../../hooks/useDebounce";
import {
    multipleApiCalling,
    type endpointObject,
} from "../../../utils/helper/api/multipleApi";
import {
    NotificationContext,
    type NotificationContextApiProps,
} from "../../../context/notification/NotificationContextApi";
function ForgotPassword() {
    const { handelNotification } = useContext(
        NotificationContext,
    ) as NotificationContextApiProps;

    const navigate = useNavigate();

    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [showError, setShowError] = useState<boolean>(false);

    const handelFormSubmitWithDebounce = useDebounce(async () => {
        const endpointObject: endpointObject[] = [
            {
                endPoint: "app/v1/forgot-password",
                protected: false,
                method: "POST",
                data: { email: email },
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

        if (!isValidEmail(email)) {
            setShowError(true);
            return;
        } else {
            setShowError(false);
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
                <div className="max-w-157.5 bg-(--main-primary-color) p-6 py-10 md:p-10 lg:p-12 xl:p-14 rounded-2xl w-full overflow-hidden">
                    <div className="w-full h-full flex flex-col gap-7 lg:gap-8">
                        <div className="flex w-full flex-col items-center justify-center gap-3">
                            <h1 className="font-nunito-sans font-semibold text-xl md:text-2xl lg:text-3xl text-(--primary-text-color) text-center">
                                Forgot Password
                            </h1>
                            <p className="font-nunito-sans font-medium text-sm md:text-base text-(--primary-text-color) text-center">
                                Please enter registered your email we will send you the email
                                with reset password link
                            </p>
                        </div>
                        <form
                            className="w-full  grow flex flex-col gap-6 lg:gap-8"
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
                                    setValue={setEmail}
                                    value={email}
                                    disabled={loading}
                                    errorMessage={
                                        showError
                                            ? email?.trim() == "" ? 'This is a required field.' : !isValidEmail(email)
                                                ? "pls add an valid email"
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
                                <div className="flex items-center justify-center gap-2 pt-5 lg:pt-10">
                                    <Link
                                        to={"/auth/sign-in"}
                                        className="font-nunito-sans text-(--secondary-text-color) hover:text-blue-600 font-medium hover:underline text-sm lg:text-base"
                                    >
                                        Back To Sign In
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

export default ForgotPassword;
