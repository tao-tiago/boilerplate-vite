import { Route, Routes } from "react-router-dom"

import Home from "@/pages/Home"
import Login from "@/pages/Login"

import { ProtectedRoute } from "./RoutesProtected"

const roles = {
  admin: false
}

const AppRoutes = () => (
  <Routes>
    {/* Rotas para todos os perfis autenticados */}
    <Route element={<ProtectedRoute isAuth={false} />}>
      <Route path="/" element={<Home />} />

      <Route element={<ProtectedRoute isAuth={roles.admin} />}>
        <Route path="/" element={<Home />} />
      </Route>

      <Route path="*" element={"not-found"} />
    </Route>

    {/* Rotas públicas */}
    <Route path="/login" element={<Login />} />
  </Routes>
)

export default AppRoutes
