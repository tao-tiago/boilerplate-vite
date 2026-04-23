import { Link } from "react-router-dom"

import { CenterView } from "@/layouts/center/center.view"

import Action from "../../components/Action"
import { useHome } from "../../hooks/useHomePage"

const Home = () => {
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

export default Home
