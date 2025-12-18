/* eslint-disable @typescript-eslint/no-explicit-any */
import validator from "validator";

// this is the the global function that store the data inside the local storage
export const storeDataInLocalStorage = (key: string, data: any) => {
  const storeData = typeof data == "string" ? data : JSON.stringify(data);

  localStorage.setItem(key, storeData);
};

export const storeDataInSessionStorage = (key: string, data: any) => {
  const storeData = typeof data == "string" ? data : JSON.stringify(data);

  sessionStorage.setItem(key, storeData);
};
// this is the the global function that get the data from the local storage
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
// this is the the global function that get the data from the Session storage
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
//  this will clear the local and the session storage
export const clearLocalSessionStorage = () => {
  localStorage.clear();
  sessionStorage.clear();
};

// this is the function that allow to validate your mail
export const isValidEmail = (email: string): boolean => {
  const isValid = validator.isEmail(email);
  return isValid;
};

// this is the utility function for the classname
export const classNames = (
  defaultClass: string,
  conditionBasedClass: { [keys: string]: boolean },
) => {
  return `${defaultClass} ${Object.keys(conditionBasedClass)
    .filter((key) => conditionBasedClass[key])
    .join(" ")}`;
};
