/**
 * Theme colors and variables
 */
export const color = {
  primary100: "#F5FFFF",
  primary200: "#F0FEFF",
  primary300: "#EBFEFF",
  primary400: "#91DBDF",
  primary500: "#17C4CE",
  primary600: "#43BAC0",
  accent100: "#E9F4FF",
  accent200: "#E2ECF3",
  accent300: "#96A5B8",
  accent400: "#7996BC",
  accent500: "#428DD2",
  accent600: "#3880C2",
  grey50: "#FAFAFA",
  grey100: "#FBFBFB",
  grey200: "#F8F8F8",
  grey300: "#E8E8E8",
  grey400: "#D1D1D1",
  grey500: "#C4C4C4",
  grey600: "#AAAAAA",
  grey700: "#555555",
  red500: "#B83838",
  green500: "#43BE48",
  white: "#FFFFFF",
  red: "#BF0303",
  blue: "#89CFEF",
};

export const theme = {
  color,
  background: "#ffccff",
  font: {
    size: {
      xxl: "100px",
      xl: "64px",
      lg: "24px",
      default: "16px",
      sm: "14px",
      xs: "12px",
    },
    family: "Roboto, Arial",
    color: color.grey700,
  },
  spacing: {
    xl: "100px",
    lg: "50px",
    default: "24px",
    sm: "14px",
    xs: "10px",
  },
  borderRadius: {
    xl: "32px",
    lg: "24px",
    default: "12px",
    sm: "6px",
    xs: "4px",
  },
  boxShadow: {
    default: "1px 1px 4px rgba(51,51,51,0.15)",
    inset: "inset 1px 1px 3px rgba(51,51,51,0.15)",
  },
  width: {
    limit: {
      default: "1280px",
    },
  },
};
