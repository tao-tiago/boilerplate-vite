import { Navigate, Outlet } from "react-router-dom"

type RouterProps = {
  isAuth: boolean
  redirectPath?: string
}

export const ProtectedRoute = ({
  isAuth,
  redirectPath = "/login"
}: RouterProps) => (!isAuth ? <Navigate to={redirectPath} /> : <Outlet />)
