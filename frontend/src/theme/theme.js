import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main:"#b21e35",
      light:"#fbe8eb",
      dark:"#7f1428",
      contrastText:"#ffffff",
      customBlack:"#003049"
    },
    secondary:{
      main:"#003049",
      light:"#eaf1f4",
      dark:"#102431"
    },
    error:{
      main:"#b42336"
    },
    background:{
      default:"#faf8f7",
      paper:"#ffffff"
    },
    divider:"#eee5e6",
    text:{
      primary:"#003049",
      secondary:"#003049"
    },
  },

  components:{
    MuiButton:{
      styleOverrides:{
        root:{
          borderRadius:10,
          textTransform:"none",
          fontWeight:700,
          fontFamily:"inherit"
        }
      }
    },
    MuiCard:{
      styleOverrides:{
        root:{
          backgroundColor:"#ffffff",
          borderColor:"#eee5e6"
        }
      }
    },
    MuiChip:{
      styleOverrides:{
        root:{
          fontWeight:600
        }
      }
    },
    MuiInputLabel:{
      styleOverrides:{
        root:{
          color:"#003049"
        }
      }
    },
    MuiLink:{
      styleOverrides:{
        root:{
          color:"#003049",
          textDecorationColor:"rgba(0,48,73,.4)"
        }
      }
    },
    MuiOutlinedInput:{
      styleOverrides:{
        notchedOutline:{
          borderColor:"#e9dfe1"
        },
        root:{
          "&:hover .MuiOutlinedInput-notchedOutline":{
            borderColor:"#b21e35"
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline":{
            borderColor:"#b21e35"
          }
        }
      }
    },
    MuiTableCell:{
      styleOverrides:{
        root:{
          borderColor:"#eee5e6"
        },
        head:{
          color:"#003049",
          fontWeight:700
        }
      }
    },
    MuiCssBaseline:{
      styleOverrides:{
        body:{
          minWidth:320,
          color:"#003049",
          backgroundColor:"#faf8f7",
          fontFamily:'"Inter", "Cairo", Arial, sans-serif',
          WebkitFontSmoothing:"antialiased",
          MozOsxFontSmoothing:"grayscale"
        },
        "a":{
          color:"#003049"
        },
        "::selection":{
          backgroundColor:"#f4d8de",
          color:"#003049"
        },
        "::-webkit-scrollbar":{
          width:8,
          height:8
        },
        "::-webkit-scrollbar-track":{
          backgroundColor:"#f5f0f0"
        },
        "::-webkit-scrollbar-thumb":{
          backgroundColor:"#d6c3c6",
          borderRadius:8
        }
      }
    }
  },

  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  typography: {
    fontFamily:'"Inter", "Cairo", Arial, sans-serif',
    button:{
      fontWeight:700,
      textTransform:"none"
    },
    h1: {
      fontSize: "6rem",
      "@media (max-width:960px)": {
        fontSize: "5rem",
      },
      "@media (max-width:600px)": {
        fontSize: "4rem",
      },
      "@media (max-width:414px)": {
        fontSize: "2.5rem",
      },
    },
    h2: {
      fontSize: "3.75rem",
      "@media (max-width:960px)": {
        fontSize: "3rem",
      },
      "@media (max-width:662px)": {
        fontSize: "2.3rem",
      },
      "@media (max-width:414px)": {
        fontSize: "2.2rem",
      },
    },
    h3: {
      fontSize: "3rem",
      "@media (max-width:960px)": {
        fontSize: "2.4rem",
      },
      "@media (max-width:662px)": {
        fontSize: "2rem",
      },
      "@media (max-width:414px)": {
        fontSize: "1.7rem",
      },
    },
    h4: {
      fontSize: "2.125rem",
      "@media (max-width:960px)": {
        fontSize: "1.5rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1.25rem",
      },
    },
    h5: {
      fontSize: "1.5rem",
      "@media (max-width:960px)": {
        fontSize: "1.25rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1.1rem",
      },
    },
    h6: {
      fontSize: "1.25rem",
      "@media (max-width:960px)": {
        fontSize: "1.1rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1rem",
      },
    },
    body1: {
      fontSize: "1rem",
      "@media (max-width:960px)": {
        fontSize: "1rem",
      },
      "@media (max-width:600px)": {
        fontSize: ".9rem",
      },
    },
    body2: {
      fontSize: "1rem",
      "@media (max-width:960px)": {
        fontSize: "1rem",
      },
      "@media (max-width:600px)": {
        fontSize: "1rem",
      },
      "@media (max-width:480px)": {
        fontSize: ".97rem",
      },
    },
  },
});

export default theme;
