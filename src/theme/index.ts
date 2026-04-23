import { extendTheme } from "@chakra-ui/react"

import { components } from "./components"
import { getTheme } from "./getTheme"
import { styles } from "./global"

const customTheme = getTheme("default")

const theme = extendTheme({
  ...customTheme,
  styles,
  components,
  colors: { ...customTheme.colors }
})

export { theme }
