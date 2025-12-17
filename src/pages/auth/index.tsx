import { Route, Routes } from "react-router";

import { RedirectToSignInPage } from "../../utils/helper/Helper.tsx";
import { AuthPagesArray } from "./AuthPageArray.tsx";

function AuthPages() {
  return (
    <Routes>
      {AuthPagesArray?.map((item) => (
        <Route key={item?.id} path={item?.path} element={item?.element} />
      ))}
      <Route path="*" element={<RedirectToSignInPage />} />
    </Routes>
  );
}

export default AuthPages;
