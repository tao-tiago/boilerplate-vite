import "./global/styles.css"

import { ChakraProvider } from "@chakra-ui/react"
import { QueryClientProvider } from "react-query"
import { ReactQueryDevtools } from "react-query/devtools"

import Fetching from "./components/Fetching"
import { queryClient } from "./services/queryClient"
import { Routes } from "./routes"
import { theme } from "./theme"

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ChakraProvider theme={theme}>
      <Fetching />
      <Routes />
    </ChakraProvider>
    <ReactQueryDevtools />
  </QueryClientProvider>
)

export default App
