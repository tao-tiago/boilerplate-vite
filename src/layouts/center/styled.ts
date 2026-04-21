import { Box, chakra } from "@chakra-ui/react"

export const CenterContainer = chakra(Box, {
  baseStyle: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100vh",
    backgroundColor: "#F9F9F9"
  }
})
