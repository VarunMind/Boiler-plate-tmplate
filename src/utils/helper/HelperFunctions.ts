/* eslint-disable @typescript-eslint/no-explicit-any */
import validator from "validator";

export const storeDataInLocalStorage = (key: string, data: any) => {
  const storeData = typeof data == "string" ? data : JSON.stringify(data);

  localStorage.setItem(key, storeData);
};

export const getDataFromLocalStorage = (
  key: string,
): null | string | object | object[] | string[] => {
  try {
    const localStorageData = localStorage.getItem(key);
    if (key == "AuthToken") {
      return localStorageData;
    }

    if (!localStorageData) return null;
    return JSON.parse(localStorageData);
  } catch (error) {
    console.error(`Error reading from localStorage (key: ${key}):`, error);
    return null;
  }
};

export const getDataFromSessionStorage = (
  key: string,
): null | string | object | object[] | string[] => {
  try {
    const sessionStorageData = sessionStorage.getItem(key);
    if (!sessionStorageData) return null;
    return JSON.parse(sessionStorageData);
  } catch (error) {
    console.error(`Error reading from localStorage (key: ${key}):`, error);
    return null;
  }
};
export const clearLocalSessionStorage = () => {
  localStorage.clear();
  sessionStorage.clear();
};

export const unauthorizedStatusCodes = [404, 401, 403, 407];

export const isValidEmail = (email: string): boolean => {
  const isValid = validator.isEmail(email);
  return isValid;
};

export const classNames = (
  defaultClass: string,
  conditionBasedClass: { [keys: string]: boolean },
) => {
  return `${defaultClass} ${Object.keys(conditionBasedClass)
    .filter((key) => conditionBasedClass[key])
    .join(" ")}`;
};
