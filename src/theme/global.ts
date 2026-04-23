export const styles = {
  global: {
    "*, *::before, *::after": {
      margin: 0,
      padding: 0,
      boxSizing: "border-box"
    },

    "::-webkit-scrollbar": {
      width: "16px",
      background: "#f4f4f4"
    },

    "::-webkit-scrollbar-track": {
      backgroundColor: "#f4f4f4"
    },

    "::-webkit-scrollbar-thumb": {
      background: "#dad7d7",
      border: "unset !important",
      borderRadius: "unset !important",
      backgroundColor: "rgba(0, 0, 0, 0.2) !important"
    },

    "html, body, #root": {
      height: "100%",
      backgroundColor: "#FFF"
    },

    "body, input, textarea, select, button, table, tr, th": {
      fontFamily: "sans-serif",
      fontSize: "1rem",
      fontWeight: 400,
      color: "text.second",
      scrollbarColor: "unset !important",
      scrollBehavior: "smooth",
      textRendering: "optimizeSpeed"
    },

    button: {
      cursor: "pointer"
    },

    a: {
      color: "inherit",
      textDecoration: "none"
    },

    th: {
      textTransform: "unset !important"
    },

    input: {
      _disabled: {
        bg: "hsl(0, 0%, 95%)",
        color: "hsl(0, 0%, 60%)",
        opacity: "1 !important"
      },

      _focusVisible: {
        outline: "none!important",
        boxShadow: "none!important"
      }
    }
  }
}
