import { useQuery } from "react-query"

// Keys
import { queryKeys } from "@/libs/queryClient"

import { DataProps, HomePageProps } from "./home.model"

const getHome = async (): Promise<DataProps[]> => {
  const { data } = await new Promise<{ data: DataProps[] }>((resolve) => {
    setTimeout(() => {
      resolve({
        data: [
          { id: "1", name: "Item 1" },
          { id: "2", name: "Item 2" },
          { id: "3", name: "Item 3" }
        ]
      })
    }, 2000)
  })

  return data
}

export function useHome(): HomePageProps {
  const { data, isLoading, refetch } = useQuery(queryKeys.home, getHome, {
    staleTime: 10000, // 10 seconds
    refetchOnMount: true,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false
  })

  return {
    data: data || [],
    isLoading,
    refetch
  }
}
