import { createTheme } from "@mui/material/styles";
import { IrisTheme } from "@joveo/react-iris";

const SAN_FRANCISCO_FONT = "'San Francisco', sans-serif";

/**
 * App theme based on IrisTheme with San Francisco as the primary font
 * so MUI components match GlobalStyles (body font-family).
 * Merges typography so IrisTheme variants are preserved; forces font on
 * CssBaseline so body and MUI defaults use San Francisco.
 */
export const appTheme = createTheme(IrisTheme, {
  typography: {
    ...IrisTheme.typography,
    fontFamily: SAN_FRANCISCO_FONT,
  },
  components: {
    ...IrisTheme.components,
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: SAN_FRANCISCO_FONT,
        },
      },
    },
    MuiTypography: {
      ...IrisTheme.components?.MuiTypography,
      styleOverrides: {
        ...IrisTheme.components?.MuiTypography?.styleOverrides,
        root: {
          fontFamily: SAN_FRANCISCO_FONT,
        },
      },
    },
  },
});
