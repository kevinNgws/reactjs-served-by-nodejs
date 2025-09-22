import React from "react";
import { ThemeProvider } from "react-jss";
import { theme } from "./theme";

/**
 * For states
 */
import { StateProvider } from "./state";
import reducers, { INITIAL_STATE } from "./state/reducers";
import Routes from "./routes/routes";

const Root = (props) => {
  return (
    <ThemeProvider theme={theme}>
      <StateProvider initialState={INITIAL_STATE} reducer={reducers}>
        <Routes />
      </StateProvider>
    </ThemeProvider>
  );
};

export default Root;
