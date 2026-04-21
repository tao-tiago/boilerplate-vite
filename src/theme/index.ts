import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    breakpoints: {
      base: "0px",
      sm: "320px",
      md: "810px",
      lg: "960px",
      xl: "1200px",
      "2xl": "1536px"
    }
  }
})

const theme = createSystem(defaultConfig, config)

export { theme }
