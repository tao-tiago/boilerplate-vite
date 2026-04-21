import { useQuery } from "react-query"

// Types
import { IData, IHomePage } from "../models/home.model"
// Keys
import { queryKeys } from "../services/queryClient"

const getHome = async (): Promise<IData[]> => {
  const { data } = await new Promise<{ data: IData[] }>((resolve) => {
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

export function useHome(): IHomePage {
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
