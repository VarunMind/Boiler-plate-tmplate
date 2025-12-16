import { useEffect } from "react"
import { multipleApiCalling, type endpointObject } from "./Helper/api/multipleApi"
import { useDebounce } from "./Hooks/useDebounce"
import { useNavigate } from "react-router"

function App() {
  const navigate = useNavigate()
  const verifyUser = useDebounce(async () => {
    const endpointObject: endpointObject[] = [{
      endPoint: 'app/v1/verify',
      protected: true,
      method: 'GET',

    }]

    const response = await multipleApiCalling(endpointObject)
    const res = response[0]

    if (!res?.success) {
      navigate('/auth/sign-in')
    }
  }, 200)

  useEffect(() => { verifyUser() })
  return (
    <div>App</div>
  )
}

export default App