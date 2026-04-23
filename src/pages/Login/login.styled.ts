import { chakra } from "@chakra-ui/react"

export const Form = chakra("form", {
  baseStyle: {
    width: "100%",
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "#FFFFFF",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "32px",
    gap: "20px",

    button: {
      fontWeight: 500,
      padding: "0 60px"
    },

    ".field": {
      width: "100%"
    }
  }
})
