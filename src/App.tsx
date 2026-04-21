import { QueryClientProvider } from "react-query"
import { ReactQueryDevtools } from "react-query/devtools"
import { ChakraProvider } from "@chakra-ui/react"

import Fetching from "./components/Fetching"
import { queryClient } from "./services/queryClient"
import Routes from "./routes"
import { theme } from "./theme"

import "./global/styles.css"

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
