import { Route, Routes } from "react-router-dom"

import { HomeView } from "@/pages/Home"
import { LoginView } from "@/pages/Login"

import { ProtectedRoute } from "./RoutesProtected"

const roles = {
  admin: false
}

const AppRoutes = () => (
  <Routes>
    {/* Rotas para todos os perfis autenticados */}
    <Route element={<ProtectedRoute isAuth={false} />}>
      <Route path="/" element={<HomeView />} />

      <Route element={<ProtectedRoute isAuth={roles.admin} />}>
        <Route path="/" element={<HomeView />} />
      </Route>

      <Route path="*" element={"not-found"} />
    </Route>

    {/* Rotas públicas */}
    <Route path="/login" element={<LoginView />} />
  </Routes>
)

export default AppRoutes
