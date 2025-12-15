import { getDataFromLocalStorage, getDataFromSessionStorage } from "../Helper/HelperFunctions"

function ProtectedRoute({element}:{element:React.ReactElement}) {
    const isAuthenticated = getDataFromLocalStorage('authenticationToken') || getDataFromSessionStorage('authenticationToken')
    return typeof isAuthenticated === "string" && isAuthenticated?.trim() !=='' ? element: (
    <div>ProtectedRoute</div>
  )
}

export default ProtectedRoute