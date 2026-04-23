export const components = {
  Button: {
    baseStyle: {
      borderRadius: "4px"
    },
    defaultProps: {
      colorScheme: "brand"
    },
    variants: {
      outline: () => ({
        borderColor: "brand.500",
        color: "brand.500"
      })
    }
  },
  Input: {
    defaultProps: {
      focusBorderColor: "#9db4ce"
    }
  }
}
