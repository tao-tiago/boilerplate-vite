export const getTheme = (domain: string) => {
  const theme = {
    default: {
      content: {
        project: "Boilerplate Vite"
      },
      colors: {
        brand: {
          "50": "#FFF9E6",
          "100": "#FEEEB9",
          "200": "#FDE28C",
          "300": "#FCD75E",
          "400": "#FCCC31",
          "500": "#FBC105",
          "600": "#C99A03",
          "700": "#977402",
          "800": "#644D02",
          "900": "#322701"
        },
        text: {
          first: "#333333",
          second: "#505050",
          third: "#707070",
          fourth: "#909090"
        },
        contrast: "#1F1F1F"
      }
    }
  }

  const palette = Object.entries(theme).find((theme) => domain.includes(theme[0]))?.[1] || null

  return palette || theme["default"]
}
