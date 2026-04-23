import { Link } from "react-router-dom"

import Action from "@/components/Action"
import { CenterView } from "@/layouts/center/center.view"

import { useHome } from "./home.hook"

export const HomeView = () => {
  const { isLoading, refetch } = useHome()

  return (
    <>
      {isLoading && "...Loading"}

      {!isLoading && (
        <CenterView>
          <Link to="/">
            <Action>go to home</Action>
          </Link>

          <Action onClick={() => refetch()}>refresh data</Action>
        </CenterView>
      )}
    </>
  )
}
