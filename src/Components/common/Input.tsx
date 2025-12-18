import clsx from "clsx";
import React, { useState, type SetStateAction } from "react";
import { FaEye, FaEyeSlash, FaStarOfLife } from "react-icons/fa";
import { twMerge } from "tailwind-merge";
import DropDown from "./DropDown";
import type { countryObject } from "../../interface/interface";

function Input({
  name,
  label,
  placeHolder,
  isRequiredField,
  type,
  className,
  value,
  onChange,
  setValue,
  showError,
  errorMessage,
  countryDropDownPosition,
  disabled,
  countryOptionsData,
  dropDownSelectedValue,
  setDropDownSelectedValue,
  countryDropDownMaxHeight,
  viewPasswordBtn = false,
}: {
  name: string;
  label?: string;
  placeHolder?: string;
  isRequiredField?: boolean;
  type: "text" | "email" | "password" | "number";
  className?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setValue?: (value: string) => void;
  showError?: boolean;
  errorMessage?: string;
  countryDropDownPosition?: "top" | "bottom";
  disabled?: boolean;
  countryOptionsData?: Array<countryObject>;
  dropDownSelectedValue?: string | number;
  setDropDownSelectedValue?: React.Dispatch<SetStateAction<string | number>>;
  countryDropDownMaxHeight?: number;
  viewPasswordBtn?: boolean,
}) {
  const [isToggled, setIsToggled] = useState<boolean>(false);
  const updateValue = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const basicRegex = /^[^|+=:;?]*$/;

    if (!setValue) return;
    switch (type) {
      case "email":
      case "password":
        setValue(val);
        break;

      default:
        if (basicRegex.test(val)) {
          setValue(val);
        }
        break;
    }
  };
  return (
    <div className="w-full h-fit">
      {label && (
        <label
          htmlFor=""
          className="pb-3.5 inline-block text-sm  text-(--primary-text-color) font-normal font-nunito-sans lg:text-base xl:text-lg"
        >
          <span className="flex gap-1">
            <span>{label}</span>
            {isRequiredField && <FaStarOfLife className="w-1.5 text-red-700" />}
          </span>
        </label>
      )}

      <div className="flex w-full items-stretch justify-start">
        {type == "number" && countryOptionsData && (
          <DropDown
            dropdownMenuArray={countryOptionsData}
            dropDownSelectedValue={dropDownSelectedValue}
            setDropDownSelectedValue={setDropDownSelectedValue}
            styleDropdownButton="h-full bg-slate-100/[50] rounded-l-lg rounded-r-none border border-black/30  border-r-0 bg-[#F1F4F9]"
            dropdownPosition={countryDropDownPosition}
            maxHeight={countryDropDownMaxHeight || 200}
            minWidth={300}
            disabled={disabled}
          />
        )}
        <div
          className={clsx(
            "bg-(--input-bg)!  w-full relative focus-within:border-black/80 font-nunito-sans overflow-hidden text-(--primary-text-color)! border border-(--input-border) rounded-lg",
            className,
          )}
          style={{
            border:
              showError && errorMessage
                ? "1px solid red"
                : disabled
                  ? "1px solid #99a1af"
                  : "",
          }}
        >
          <input
            name={name}
            type={isToggled ? 'text' : type == 'number' ? 'text' : type}
            onChange={setValue ? updateValue : onChange}
            placeholder={placeHolder}
            className={twMerge(
              clsx(
                "border-none! w-full px-5 py-3 font-nunito-sans text-base font-semibold disabled:bg-gray-200 focus:border-0 focus:ring-0 focus:outline-0",
                className,
              ),
            )}
            value={typeof value == 'string' ? value : ''}
            style={{
              border: 0,
              color: "black",
            }}
            disabled={disabled}
          />
          {type === 'password' && viewPasswordBtn ? (
            <span
              className='cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 inline-block text-lg z-10 text-black'
              onClick={() => setIsToggled(!isToggled)}
            >
              {isToggled ? (
                <FaEye className='transition-all' />
              ) : (
                <FaEyeSlash className='transition-all' />
              )}
            </span>
          ) : null}
        </div>
      </div>
      {showError && errorMessage && (
        <span className="text-rose-600  text-xs  mt-1 block px-1.5 font-nunito-sans">
          {errorMessage}
        </span>
      )}
    </div>
  );
}

export default Input;
