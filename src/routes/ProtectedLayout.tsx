import { useEffect, useRef, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { multipleApiCalling } from "../utils/helper/api/multipleApi";
import { useDebounce } from "../hooks/useDebounce";
import { clearLocalSessionStorage } from "../utils/helper/HelperFunctions";
/*
this is the file that will wrap all the file that can't be accessed with out thee propr authentication it will the backend api like "/verify" for only one time and once the backend approve it then and only the the user can access the routes wrapped inside this 
*/

function ProtectedLayout({ path }: { path: string }) {
  const useEffectRef = useRef(false);
  const [isVerified, setIsVerified] = useState<null | boolean>(null);

  const verifyUser = useDebounce(async () => {
    try {
      const response = await multipleApiCalling([
        {
          endPoint: "app/v1/verify",
          method: "GET",
          protected: true,
        },
      ]);

      if (response[0]?.success) {
        setIsVerified(true);
      } else {
        clearLocalSessionStorage();
        setIsVerified(false);
      }
    } catch {
      clearLocalSessionStorage();
      setIsVerified(false);
    }
  }, 200);

  useEffect(() => {
    if (useEffectRef.current) return;
    useEffectRef.current = true;
    verifyUser();
  }, [verifyUser]);

  //  A Basic Loader You can Customize it
  if (isVerified === null) {
    return (
      <div className="w-screen h-screen fixed top-0 left-0 z-100 bg-white">
        <div className="w-full h-full flex flex-col items-center justify-center">
          <div className="flex items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!isVerified) {
    return <Navigate to={path} replace />;
  }

  return <Outlet />;
}

export default ProtectedLayout;
