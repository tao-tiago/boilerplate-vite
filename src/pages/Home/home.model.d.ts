export type DataProps = {
  id: string
  name: string
}

export type HomePageProps = {
  data: IData[]
  isLoading: boolean
  refetch: () => void
}
