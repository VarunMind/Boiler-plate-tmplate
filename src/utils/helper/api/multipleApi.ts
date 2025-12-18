/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosError } from "axios";
import {
  clearLocalSessionStorage,
  getDataFromLocalStorage,
  getDataFromSessionStorage,
} from "../HelperFunctions";
import { unauthorizedStatusCodes } from "../../constant/constants";
import { EnvConfig } from "../../../config/EnvConfig";

export interface endpointObject {
  endPoint: string;
  protected: boolean;
  method: "GET" | "POST" | "PUT" | "DELETE";
  data?: object;
  header?: object;
}

export interface ApiReturnInterface {
  message: string;
  success: boolean;
  data?: any;
  metadata?: any;
}
const VITE_ENVIRONMENT = "DEVELOPMENT";

export const ErrorHandler = (error: Error | AxiosError) => {
  console.log(error);
  if (error instanceof AxiosError) {
    const errorData = {
      success: error?.response?.data?.success ?? false,
      message: error?.response?.data?.message ?? "something went wrong",
      data: error?.response?.data?.data ?? null,
    };
    return errorData;
  } else {
    const errorData = {
      success: false,
      message: "An unknown error occurred",
      data: null,
    };
    return errorData;
  }
};

const multipleFetchApiErrorHandler = (error: any) => {
  if (VITE_ENVIRONMENT == "DEVELOPMENT") {
    return ErrorHandler(error);
  } else {
    if (unauthorizedStatusCodes.includes(error?.status)) {
      const status = error?.response?.status || error?.status;

      if (unauthorizedStatusCodes.includes(status)) {
        window.location.href = "/auth/sign-in";
        return;
      }
    } else if (!status && error?.message?.includes("Network")) {
      clearLocalSessionStorage();
      window.location.href = "/auth/sign-in";
      return;
    } else {
      return ErrorHandler(error);
    }
  }
};
export const multipleApiCalling = async (
  endpointObject: endpointObject[],
): Promise<ApiReturnInterface[]> => {
  const promises = endpointObject.map(async (endPoint) => {
    if (endPoint.protected) {
      const _localToken = getDataFromLocalStorage("AuthToken");
      const _sessionToken = getDataFromSessionStorage("AuthToken");
      const authToken = `Bearer ${_localToken || _sessionToken}`;

      const headers: Record<string, string> = endPoint?.header
        ? (endPoint.header as Record<string, string>)
        : {
            "Content-Type": "application/json",
            Authorization: authToken,
            body: "",
          };
      if (!headers?.Authorization) {
        headers.Authorization = authToken;
      }

      const url = `${EnvConfig.BACKEND_BASE_URL}${endPoint.endPoint}`;

      const config: any = {
        method: endPoint.method,
        url,
        headers: headers,
      };

      if (endPoint.data) {
        config.data = endPoint.data;
      }

      try {
        const response = await axios(config);
        return response?.data;
      } catch (error) {
        return multipleFetchApiErrorHandler(error);
      }
    } else {
      const url = `${EnvConfig.BACKEND_BASE_URL}${endPoint.endPoint}`;
      const config: any = {
        method: endPoint.method,
        url,
      };
      if (endPoint.data) {
        config.data = endPoint.data;
      }
      try {
        const res = await axios(config);
        return res?.data;
      } catch (error: any) {
        return multipleFetchApiErrorHandler(error);
      }
    }
  });
  return await Promise.all(promises);
};
