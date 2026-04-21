export type IData = {
  id: string
  name: string
}

export type IHomePage = {
  data: IData[]
  isLoading: boolean
  refetch: () => void
}
