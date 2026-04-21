import { extendTheme } from "@chakra-ui/react"

const theme = extendTheme({
  breakpoints: {
    base: "0px",
    sm: "320px",
    md: "810px",
    lg: "960px",
    xl: "1200px",
    "2xl": "1536px"
  }
})

export { theme }
