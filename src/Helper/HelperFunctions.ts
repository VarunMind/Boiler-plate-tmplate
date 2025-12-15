export const getDataFromLocalStorage = (
  key: string,
):null | string | object| object[] |string[]=> {
  try {
    const localStorageData = localStorage.getItem(key);
    if (!localStorageData) return null;
    return JSON.parse(localStorageData);
  } catch (error) {
    console.error(`Error reading from localStorage (key: ${key}):`, error);
    return null;
  }
};

export const getDataFromSessionStorage = (
  key: string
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